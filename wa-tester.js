import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const INDEX_FILE = path.join(ROOT_DIR, 'index.js');
const RUNNER_FILE = path.join(__dirname, 'wa-runner.valen');
const SECRET_FILE = path.join(ROOT_DIR, '.wa-bridge-secret');
const BRIDGE_URL = `http://127.0.0.1:${Number(process.env.WA_BRIDGE_PORT || 3099)}`;
const RESULT_MARKER = '__WA_TEST_RESULT__';

let pluginCache = null;
let pluginCacheAt = 0;
const PLUGIN_CACHE_TTL_MS = 15_000;

function runValenRunner(mode, payload = null, timeoutMs = 35_000) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [INDEX_FILE, RUNNER_FILE, mode], {
      cwd: ROOT_DIR,
      stdio: ['pipe', 'pipe', 'pipe'],
      env: { ...process.env },
    });

    let stdout = '';
    let stderr = '';
    let settled = false;

    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      try {
        child.kill('SIGKILL');
      } catch {}
      reject(new Error(`Timeout (${Math.round(timeoutMs / 1000)} detik) saat menjalankan fitur bot WA.`));
    }, timeoutMs);

    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');

    child.stdout.on('data', (chunk) => {
      if (stdout.length < 16 * 1024 * 1024) stdout += chunk;
    });
    child.stderr.on('data', (chunk) => {
      if (stderr.length < 256 * 1024) stderr += chunk;
    });

    child.on('error', (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      reject(err);
    });

    child.on('close', (code) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);

      const idx = stdout.lastIndexOf(RESULT_MARKER);
      if (idx === -1) {
        const msg = (stderr || stdout || `Exit code ${code}`).trim().slice(0, 400);
        reject(new Error(msg || 'Tidak ada output dari runner bot WA.'));
        return;
      }

      const jsonStr = stdout.slice(idx + RESULT_MARKER.length).trim();
      try {
        const parsed = JSON.parse(jsonStr);
        resolve(parsed);
      } catch (err) {
        reject(new Error(`Gagal parse hasil runner: ${err.message}`));
      }
    });

    if (payload !== null) {
      child.stdin.write(JSON.stringify(payload));
    }
    child.stdin.end();
  });
}

export async function listWaPlugins(forceRefresh = false) {
  if (!forceRefresh && pluginCache && Date.now() - pluginCacheAt < PLUGIN_CACHE_TTL_MS) {
    return pluginCache;
  }
  const res = await runValenRunner('list', null, 20_000);
  if (res?.ok) {
    pluginCache = res;
    pluginCacheAt = Date.now();
  }
  return res;
}

export async function testWaCommand({ command, isOwner = true, isGroup = false } = {}) {
  const cleanCmd = String(command || '').trim();
  if (!cleanCmd) {
    throw new Error('Perintah bot WA wajib diisi.');
  }
  if (cleanCmd.length > 1000) {
    throw new Error('Perintah terlalu panjang (maksimal 1000 karakter).');
  }
  return runValenRunner(
    'run',
    {
      command: cleanCmd,
      isOwner: Boolean(isOwner),
      isGroup: Boolean(isGroup),
    },
    35_000
  );
}

function readBridgeSecret() {
  try {
    return fs.readFileSync(SECRET_FILE, 'utf8').trim();
  } catch {
    return '';
  }
}

async function callLiveBridge(endpoint, { method = 'GET', body = null, timeoutMs = 30_000 } = {}) {
  const secret = readBridgeSecret();
  if (!secret) {
    throw new Error('Bridge bot utama belum aktif (file secret belum dibuat).');
  }
  const res = await fetch(`${BRIDGE_URL}${endpoint}`, {
    method,
    headers: {
      'x-bridge-secret': secret,
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(timeoutMs),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.ok) {
    throw new Error(data?.error || `Bridge error HTTP ${res.status}`);
  }
  return data;
}

export async function getLiveWaStatus() {
  try {
    return await callLiveBridge('/status', { timeoutMs: 3_000 });
  } catch (err) {
    return {
      ok: true,
      liveConnected: false,
      bridgeOffline: true,
      connectionState: 'offline',
      reason: err?.message || 'Live bridge belum aktif',
    };
  }
}

export async function getLiveWaChats() {
  return callLiveBridge('/chats', { timeoutMs: 8_000 });
}

export async function getLiveWaMessages(jid = '') {
  const qs = jid ? `?jid=${encodeURIComponent(jid)}` : '';
  return callLiveBridge(`/messages${qs}`, { timeoutMs: 5_000 });
}

export async function execLiveWaCommand({ command, targetJid = '', sendToWa = true, isOwner = true } = {}) {
  const cleanCmd = String(command || '').trim();
  if (!cleanCmd) {
    throw new Error('Pesan atau perintah tidak boleh kosong.');
  }
  if (cleanCmd.length > 2000) {
    throw new Error('Pesan terlalu panjang (maksimal 2000 karakter).');
  }
  return callLiveBridge('/exec', {
    method: 'POST',
    body: {
      command: cleanCmd,
      targetJid: String(targetJid || '').trim(),
      sendToWa: Boolean(sendToWa),
      isOwner: Boolean(isOwner),
    },
    timeoutMs: 35_000,
  });
}
