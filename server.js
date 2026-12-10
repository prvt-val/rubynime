import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import {
  getOrCreateUser,
  updateUserProfile,
  awardUserXp,
  getLeaderboard,
  getAnnouncement,
  setAnnouncement,
  isAdminConfigured,
  verifyAdminLogin,
  isValidAdminToken,
  revokeAdminToken,
  getAdminStats,
  adminUpdateUser,
  adminCreateUser,
  adminDeleteUser,
  getAutoWatchState,
  advanceAutoWatchState,
} from './store.js';
import {
  searchSpotify,
  fetchSpotifyTrackMeta,
  resolveSpotifyAudio,
  fetchTrackLyrics,
} from './spotify.js';
import {
  getRubyChatHistory,
  sendRubyChatMessage,
  resetRubyChatHistory,
} from './ruby-chat.js';
import {
  getSecurityHeaders,
  inspectRequestSecurity,
  getSecuritySnapshot,
  unbanIp,
} from './security.js';
import {
  listWaPlugins,
  testWaCommand,
  getLiveWaStatus,
  getLiveWaChats,
  getLiveWaMessages,
  execLiveWaCommand,
} from './wa-tester.js';
import {
  runAdminScrape,
  runAiAdminScrape,
  buildValenPluginCode,
  saveValenPluginFile,
  assertSafePublicUrl,
  DEFAULT_HEADERS,
} from './scraper.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const PORT = Number(process.env.ANIME_WEB_PORT || process.env.PORT || process.env.SERVER_PORT || 3000);
const HOST = process.env.HOST || '0.0.0.0';
const UPSTREAM_BASE = (process.env.OMNIFY_BASE_URL || 'https://anime.omnifylabs.sbs').replace(/\/+$/, '');
const SERVER_API_KEY = (process.env.OMNIFY_API_KEY || '').trim();
const PUBLIC_DIR = path.join(__dirname, 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    ...getSecurityHeaders(false),
    ...extraHeaders,
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

async function readJsonBody(req, maxBytes = 1024 * 64) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > maxBytes) {
      throw new Error('Payload terlalu besar');
    }
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf-8').trim();
  if (!raw) return {};
  return JSON.parse(raw);
}

function extractAdminToken(req) {
  const auth = String(req.headers.authorization || '');
  if (auth.startsWith('Bearer ')) return auth.slice(7).trim();
  return String(req.headers['x-admin-token'] || '').trim();
}

function requireAdmin(req, res) {
  const token = extractAdminToken(req);
  if (!isValidAdminToken(token)) {
    sendJson(res, 401, {
      success: false,
      error: { code: 'UNAUTHORIZED_ADMIN', message: 'Sesi admin tidak valid atau sudah berakhir.' },
    });
    return null;
  }
  return token;
}

async function handleApiProxy(req, res, urlObj) {
  const upstreamPath = urlObj.pathname.replace(/^\/api/, '') || '/';
  const isRoot = upstreamPath === '/';

  // Allow client to pass X-API-Key when server .env doesn't have one configured
  const clientKey = String(req.headers['x-api-key'] || '').trim();
  const apiKey = SERVER_API_KEY || clientKey;

  if (!isRoot && !apiKey) {
    return sendJson(res, 401, {
      success: false,
      error: {
        code: 'MISSING_API_KEY',
        message: 'API key belum diatur. Set OMNIFY_API_KEY di .env atau masukkan API key di menu Pengaturan web.',
      },
    });
  }

  // Only allow /anime/* and /comic/* and / routes
  if (!isRoot && !upstreamPath.startsWith('/anime/') && !upstreamPath.startsWith('/comic/')) {
    return sendJson(res, 403, {
      success: false,
      error: { code: 'FORBIDDEN_ROUTE', message: 'Route tidak diizinkan oleh proxy.' },
    });
  }

  const targetUrl = `${UPSTREAM_BASE}${upstreamPath}${urlObj.search}`;
  const headers = {
    Accept: 'application/json',
    'User-Agent': 'RubyAnimeWeb/1.0',
  };
  if (apiKey) headers['X-API-Key'] = apiKey;

  try {
    const upstreamRes = await fetch(targetUrl, {
      method: 'GET',
      headers,
      signal: AbortSignal.timeout(20000),
    });

    const contentType = upstreamRes.headers.get('content-type') || 'application/json; charset=utf-8';
    const text = await upstreamRes.text();

    res.writeHead(upstreamRes.status, {
      'Content-Type': contentType,
      'Cache-Control': upstreamRes.ok ? 'public, max-age=60' : 'no-store',
    });
    res.end(text);
  } catch (err) {
    const isTimeout = err?.name === 'TimeoutError' || err?.name === 'AbortError';
    sendJson(res, isTimeout ? 504 : 502, {
      success: false,
      error: {
        code: isTimeout ? 'UPSTREAM_TIMEOUT' : 'UPSTREAM_ERROR',
        message: `Gagal menghubungi OmnifyAnime API: ${err?.message || 'Unknown error'}`,
      },
    });
  }
}

function handleStatic(res, urlObj) {
  let reqPath;
  try {
    reqPath = decodeURIComponent(urlObj.pathname);
  } catch {
    res.writeHead(400, getSecurityHeaders(false));
    return res.end('Bad Request');
  }
  if (reqPath === '/') reqPath = '/index.html';

  const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(PUBLIC_DIR, safePath);

  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, getSecurityHeaders(false));
    return res.end('Forbidden');
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    // SPA fallback to index.html
    filePath = path.join(PUBLIC_DIR, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, getSecurityHeaders(false));
      return res.end('Internal Server Error');
    }
    res.writeHead(200, {
      ...getSecurityHeaders(ext === '.html'),
      'Content-Type': contentType,
    });
    res.end(data);
  });
}

async function handleStreamProxy(req, res, urlObj) {
  const rawUrl = urlObj.searchParams.get('url') || '';
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return sendJson(res, 400, {
      success: false,
      error: { code: 'INVALID_STREAM_URL', message: 'URL stream tidak valid.' },
    });
  }

  if (parsed.origin !== UPSTREAM_BASE) {
    return sendJson(res, 403, {
      success: false,
      error: { code: 'FORBIDDEN_STREAM_ORIGIN', message: 'Origin stream tidak diizinkan oleh proxy.' },
    });
  }

  const controller = new AbortController();
  const onClose = () => {
    if (!res.writableFinished) controller.abort();
  };
  req.on('close', onClose);

  const headers = {
    'User-Agent': 'RubyAnimeWeb/1.0',
  };
  if (req.headers.range) {
    headers.Range = req.headers.range;
  }

  try {
    const upstreamRes = await fetch(parsed.toString(), {
      method: 'GET',
      headers,
      redirect: 'follow',
      signal: controller.signal,
    });

    const outHeaders = {};
    for (const h of ['content-type', 'content-length', 'content-range', 'accept-ranges']) {
      const val = upstreamRes.headers.get(h);
      if (val) outHeaders[h] = val;
    }
    outHeaders['cache-control'] = 'private, no-store';

    res.writeHead(upstreamRes.status, outHeaders);
    if (!upstreamRes.body) {
      return res.end();
    }

    const nodeStream = Readable.fromWeb(upstreamRes.body);
    nodeStream.on('error', () => {
      if (!res.headersSent) res.writeHead(502);
      res.destroy();
    });
    nodeStream.pipe(res);
  } catch (err) {
    if (err?.name === 'AbortError') return;
    if (!res.headersSent) {
      sendJson(res, 502, {
        success: false,
        error: { code: 'STREAM_PROXY_ERROR', message: 'Gagal mem-proxy stream upstream.' },
      });
    } else {
      res.destroy();
    }
  } finally {
    req.off('close', onClose);
  }
}

const server = http.createServer(async (req, res) => {
  let urlObj;
  try {
    urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  } catch {
    return sendJson(res, 400, { success: false, error: { code: 'BAD_URL', message: 'URL tidak valid.' } });
  }

  const guard = inspectRequestSecurity(req, urlObj);
  if (!guard.allowed) {
    const extraHeaders = guard.retryAfter ? { 'Retry-After': String(guard.retryAfter) } : {};
    return sendJson(
      res,
      guard.status || 403,
      {
        success: false,
        error: { code: guard.code, message: guard.message },
      },
      extraHeaders
    );
  }

  if (urlObj.pathname === '/api/health') {
    return sendJson(res, 200, {
      ok: true,
      hasServerKey: Boolean(SERVER_API_KEY),
      upstream: UPSTREAM_BASE,
    });
  }

  if (urlObj.pathname === '/api/announcement' && req.method === 'GET') {
    return sendJson(res, 200, { success: true, announcement: getAnnouncement() });
  }

  if (urlObj.pathname === '/api/leaderboard' && req.method === 'GET') {
    const limit = Math.min(100, Math.max(1, Number(urlObj.searchParams.get('limit')) || 50));
    return sendJson(res, 200, { success: true, leaderboard: getLeaderboard(limit) });
  }

  if (urlObj.pathname === '/api/profile/init' && req.method === 'POST') {
    try {
      const body = await readJsonBody(req);
      const user = getOrCreateUser(body.userId, body.name);
      return sendJson(res, 200, { success: true, user });
    } catch (err) {
      return sendJson(res, 400, { success: false, error: { message: err.message } });
    }
  }

  if (urlObj.pathname === '/api/profile' && req.method === 'PATCH') {
    try {
      const body = await readJsonBody(req);
      if (!body.userId) {
        return sendJson(res, 400, { success: false, error: { message: 'userId wajib diisi.' } });
      }
      const user = updateUserProfile(body.userId, body);
      if (!user) {
        return sendJson(res, 404, { success: false, error: { message: 'Profil tidak ditemukan.' } });
      }
      return sendJson(res, 200, { success: true, user });
    } catch (err) {
      return sendJson(res, 400, { success: false, error: { message: err.message } });
    }
  }

  if (urlObj.pathname === '/api/profile/xp' && req.method === 'POST') {
    try {
      const body = await readJsonBody(req);
      if (!body.userId) {
        return sendJson(res, 400, { success: false, error: { message: 'userId wajib diisi.' } });
      }
      const result = awardUserXp(body.userId, body.action, { episodeId: body.episodeId });
      if (!result) {
        return sendJson(res, 404, { success: false, error: { message: 'Profil tidak ditemukan.' } });
      }
      return sendJson(res, 200, { success: true, ...result });
    } catch (err) {
      return sendJson(res, 400, { success: false, error: { message: err.message } });
    }
  }

  if (urlObj.pathname === '/api/admin/login' && req.method === 'POST') {
    try {
      if (!isAdminConfigured()) {
        return sendJson(res, 503, {
          success: false,
          error: { message: 'Kredensial admin belum dikonfigurasi di server (.env).' },
        });
      }
      const body = await readJsonBody(req);
      const token = verifyAdminLogin(body.username, body.password);
      if (!token) {
        return sendJson(res, 401, {
          success: false,
          error: { message: 'Username atau password admin salah!' },
        });
      }
      return sendJson(res, 200, {
        success: true,
        token,
        username: String(body.username || '').trim(),
      });
    } catch (err) {
      return sendJson(res, 400, { success: false, error: { message: err.message } });
    }
  }

  if (urlObj.pathname === '/api/admin/logout' && req.method === 'POST') {
    const token = extractAdminToken(req);
    revokeAdminToken(token);
    return sendJson(res, 200, { success: true });
  }

  if (urlObj.pathname === '/api/admin/dashboard' && req.method === 'GET') {
    if (!requireAdmin(req, res)) return;
    return sendJson(res, 200, {
      success: true,
      stats: getAdminStats(),
      server: {
        hasServerKey: Boolean(SERVER_API_KEY),
        upstream: UPSTREAM_BASE,
        uptimeSeconds: Math.floor(process.uptime()),
      },
    });
  }

  if (urlObj.pathname === '/api/admin/announcement' && req.method === 'POST') {
    if (!requireAdmin(req, res)) return;
    try {
      const body = await readJsonBody(req);
      const announcement = setAnnouncement(body.announcement || '');
      return sendJson(res, 200, { success: true, announcement });
    } catch (err) {
      return sendJson(res, 400, { success: false, error: { message: err.message } });
    }
  }

  if (urlObj.pathname === '/api/admin/users' && req.method === 'POST') {
    if (!requireAdmin(req, res)) return;
    try {
      const body = await readJsonBody(req);
      const user = adminCreateUser(body);
      return sendJson(res, 200, { success: true, user });
    } catch (err) {
      return sendJson(res, 400, { success: false, error: { message: err.message } });
    }
  }

  if (urlObj.pathname.startsWith('/api/admin/users/') && req.method === 'PATCH') {
    if (!requireAdmin(req, res)) return;
    const targetId = decodeURIComponent(urlObj.pathname.slice('/api/admin/users/'.length));
    try {
      const body = await readJsonBody(req);
      const user = adminUpdateUser(targetId, body);
      if (!user) {
        return sendJson(res, 404, { success: false, error: { message: 'User tidak ditemukan.' } });
      }
      return sendJson(res, 200, { success: true, user });
    } catch (err) {
      return sendJson(res, 400, { success: false, error: { message: err.message } });
    }
  }

  if (urlObj.pathname.startsWith('/api/admin/users/') && req.method === 'DELETE') {
    if (!requireAdmin(req, res)) return;
    const targetId = decodeURIComponent(urlObj.pathname.slice('/api/admin/users/'.length));
    const ok = adminDeleteUser(targetId);
    if (!ok) {
      return sendJson(res, 404, { success: false, error: { message: 'User tidak ditemukan.' } });
    }
    return sendJson(res, 200, { success: true });
  }

  if (urlObj.pathname === '/api/admin/ruby-chat' && req.method === 'GET') {
    if (!requireAdmin(req, res)) return;
    return sendJson(res, 200, { success: true, ...getRubyChatHistory() });
  }

  if (urlObj.pathname === '/api/admin/ruby-chat' && req.method === 'POST') {
    if (!requireAdmin(req, res)) return;
    try {
      const body = await readJsonBody(req, 12 * 1024 * 1024);
      const result = await sendRubyChatMessage({
        text: body.text || '',
        imageDataUrl: body.imageDataUrl || '',
        effort: body.effort || 'medium',
      });
      return sendJson(res, 200, { success: true, ...result });
    } catch (err) {
      const status = String(err?.message || '').includes('masih memproses') ? 409 : 400;
      return sendJson(res, status, {
        success: false,
        error: { message: err?.message || 'Gagal memproses chat Ruby.' },
      });
    }
  }

  if (urlObj.pathname === '/api/admin/ruby-chat' && req.method === 'DELETE') {
    if (!requireAdmin(req, res)) return;
    resetRubyChatHistory();
    return sendJson(res, 200, { success: true });
  }

  if (urlObj.pathname === '/api/admin/security' && req.method === 'GET') {
    if (!requireAdmin(req, res)) return;
    return sendJson(res, 200, { success: true, security: getSecuritySnapshot() });
  }

  if (urlObj.pathname === '/api/admin/security/unban' && req.method === 'POST') {
    if (!requireAdmin(req, res)) return;
    try {
      const body = await readJsonBody(req);
      const removed = unbanIp(body.ip);
      return sendJson(res, 200, { success: true, removed, security: getSecuritySnapshot() });
    } catch (err) {
      return sendJson(res, 400, { success: false, error: { message: err?.message || 'Gagal membuka blokir IP.' } });
    }
  }

  if (urlObj.pathname === '/api/admin/wa-test/plugins' && req.method === 'GET') {
    if (!requireAdmin(req, res)) return;
    try {
      const force = urlObj.searchParams.get('refresh') === '1';
      const data = await listWaPlugins(force);
      return sendJson(res, 200, { success: true, ...data });
    } catch (err) {
      return sendJson(res, 500, { success: false, error: { message: err?.message || 'Gagal memuat daftar plugin WA.' } });
    }
  }

  if (urlObj.pathname === '/api/admin/wa-test/run' && req.method === 'POST') {
    if (!requireAdmin(req, res)) return;
    try {
      const body = await readJsonBody(req);
      const result = await testWaCommand({
        command: body.command || '',
        isOwner: body.isOwner !== false,
        isGroup: Boolean(body.isGroup),
      });
      return sendJson(res, 200, { success: true, result });
    } catch (err) {
      return sendJson(res, 400, { success: false, error: { message: err?.message || 'Gagal mengetes fitur bot WA.' } });
    }
  }

  if (urlObj.pathname === '/api/admin/wa-live/status' && req.method === 'GET') {
    if (!requireAdmin(req, res)) return;
    try {
      const data = await getLiveWaStatus();
      return sendJson(res, 200, { success: true, ...data });
    } catch (err) {
      return sendJson(res, 500, { success: false, error: { message: err?.message || 'Gagal cek status live bot WA.' } });
    }
  }

  if (urlObj.pathname === '/api/admin/wa-live/chats' && req.method === 'GET') {
    if (!requireAdmin(req, res)) return;
    try {
      const data = await getLiveWaChats();
      return sendJson(res, 200, { success: true, ...data });
    } catch (err) {
      return sendJson(res, 400, { success: false, error: { message: err?.message || 'Gagal memuat daftar chat WA.' } });
    }
  }

  if (urlObj.pathname === '/api/admin/wa-live/messages' && req.method === 'GET') {
    if (!requireAdmin(req, res)) return;
    try {
      const jid = urlObj.searchParams.get('jid') || '';
      const data = await getLiveWaMessages(jid);
      return sendJson(res, 200, { success: true, ...data });
    } catch (err) {
      return sendJson(res, 400, { success: false, error: { message: err?.message || 'Gagal memuat pesan WA.' } });
    }
  }

  if (urlObj.pathname === '/api/admin/wa-live/exec' && req.method === 'POST') {
    if (!requireAdmin(req, res)) return;
    try {
      const body = await readJsonBody(req);
      const data = await execLiveWaCommand({
        command: body.command || '',
        targetJid: body.targetJid || '',
        sendToWa: body.sendToWa !== false,
        isOwner: body.isOwner !== false,
      });
      return sendJson(res, 200, { success: true, ...data });
    } catch (err) {
      return sendJson(res, 400, { success: false, error: { message: err?.message || 'Gagal menjalankan perintah ke bot WA.' } });
    }
  }

  if (urlObj.pathname === '/api/admin/scrape' && req.method === 'POST') {
    if (!requireAdmin(req, res)) return;
    try {
      const body = await readJsonBody(req);
      const result = await runAdminScrape({
        url: body.url || '',
        method: body.method || 'GET',
        selector: body.selector || '',
        attr: body.attr || 'text',
        instruction: body.instruction || '',
        crawlAll: Boolean(body.crawlAll),
        maxPages: body.maxPages || undefined,
        headers: body.headers || undefined,
        body: body.body || undefined,
        timeoutMs: body.timeoutMs || undefined,
      });
      return sendJson(res, 200, { success: true, result });
    } catch (err) {
      return sendJson(res, 400, { success: false, error: { message: err?.message || 'Gagal melakukan scrape website.' } });
    }
  }

  if (urlObj.pathname === '/api/admin/scrape-ai' && req.method === 'POST') {
    if (!requireAdmin(req, res)) return;
    try {
      const body = await readJsonBody(req);
      const result = await runAiAdminScrape({
        url: body.url || '',
        method: body.method || 'GET',
        selector: body.selector || '',
        attr: body.attr || 'text',
        instruction: body.instruction || '',
        crawlAll: Boolean(body.crawlAll),
        maxPages: body.maxPages || undefined,
        headers: body.headers || undefined,
        body: body.body || undefined,
        effort: body.effort || 'medium',
      });
      return sendJson(res, 200, { success: true, result });
    } catch (err) {
      return sendJson(res, 400, { success: false, error: { message: err?.message || 'Gagal menjalankan Ruby AI Scraper.' } });
    }
  }

  if (urlObj.pathname === '/api/admin/scraper-media' && req.method === 'GET') {
    const token = extractAdminToken(req) || String(urlObj.searchParams.get('token') || '').trim();
    if (!isValidAdminToken(token)) {
      return sendJson(res, 401, {
        success: false,
        error: { code: 'UNAUTHORIZED_ADMIN', message: 'Sesi admin tidak valid atau sudah berakhir.' },
      });
    }
    const rawMediaUrl = urlObj.searchParams.get('url') || '';
    const refererUrl = urlObj.searchParams.get('referer') || '';
    const isDownload = urlObj.searchParams.get('download') === '1';
    try {
      const targetParsed = await assertSafePublicUrl(rawMediaUrl);
      const reqHeaders = {
        ...DEFAULT_HEADERS,
        Referer: refererUrl || `${targetParsed.origin}/`,
      };
      if (req.headers.range) {
        reqHeaders.Range = String(req.headers.range);
      }
      const upstream = await fetch(targetParsed.href, {
        headers: reqHeaders,
        redirect: 'follow',
        signal: AbortSignal.timeout(45_000),
      });
      if (!upstream.ok && upstream.status !== 206) {
        return sendJson(res, upstream.status, {
          success: false,
          error: { message: `Upstream media error HTTP ${upstream.status}` },
        });
      }
      const ctype = upstream.headers.get('content-type') || 'application/octet-stream';
      const clen = upstream.headers.get('content-length');
      const crange = upstream.headers.get('content-range');
      const outHeaders = {
        ...getSecurityHeaders(false),
        'Content-Type': ctype,
        'Accept-Ranges': upstream.headers.get('accept-ranges') || 'bytes',
        'Cache-Control': 'private, max-age=300',
      };
      if (clen) outHeaders['Content-Length'] = clen;
      if (crange) outHeaders['Content-Range'] = crange;
      if (isDownload) {
        const rawName = decodeURIComponent(path.basename(targetParsed.pathname || '') || 'media').replace(/[^a-zA-Z0-9._-]/g, '_');
        outHeaders['Content-Disposition'] = `attachment; filename="${rawName || 'media.bin'}"`;
      }
      res.writeHead(upstream.status === 206 ? 206 : 200, outHeaders);
      if (!upstream.body) return res.end();
      const { Readable } = await import('node:stream');
      Readable.fromWeb(upstream.body).pipe(res);
      return;
    } catch (err) {
      return sendJson(res, 400, { success: false, error: { message: err?.message || 'Gagal mengambil media.' } });
    }
  }

  if (urlObj.pathname === '/api/admin/scraper-plugin' && req.method === 'POST') {
    if (!requireAdmin(req, res)) return;
    try {
      const body = await readJsonBody(req);
      const action = String(body.action || 'preview').toLowerCase();
      if (action === 'save') {
        const codeToSave = body.code
          ? String(body.code)
          : buildValenPluginCode(body).code;
        const saved = saveValenPluginFile({
          folder: body.folder || 'tools',
          fileName: body.fileName || '',
          code: codeToSave,
        });
        return sendJson(res, 200, { success: true, saved });
      }
      const generated = buildValenPluginCode(body);
      return sendJson(res, 200, { success: true, plugin: generated });
    } catch (err) {
      return sendJson(res, 400, { success: false, error: { message: err?.message || 'Gagal membuat plugin bot.' } });
    }
  }

  if (urlObj.pathname === '/api/music/search' && req.method === 'GET') {
    const q = urlObj.searchParams.get('q') || '';
    const limit = Math.min(20, Math.max(1, Number(urlObj.searchParams.get('limit')) || 12));
    const result = await searchSpotify(q, limit);
    return sendJson(res, result.ok ? 200 : result.status || 400, {
      success: result.ok,
      ...result,
    });
  }

  if (urlObj.pathname === '/api/music/meta' && req.method === 'GET') {
    const rawUrl = urlObj.searchParams.get('url') || '';
    try {
      const track = await fetchSpotifyTrackMeta(rawUrl);
      return sendJson(res, 200, { success: true, track });
    } catch (err) {
      return sendJson(res, 400, { success: false, error: { message: err?.message || 'Track tidak valid.' } });
    }
  }

  if (urlObj.pathname === '/api/music/lyrics' && req.method === 'GET') {
    const title = (urlObj.searchParams.get('title') || '').trim();
    const artist = (urlObj.searchParams.get('artist') || '').trim();
    const album = (urlObj.searchParams.get('album') || '').trim();
    const durationMs = Number(urlObj.searchParams.get('durationMs') || 0);
    if (!title) {
      return sendJson(res, 400, { success: false, error: { message: 'Parameter title wajib diisi.' } });
    }
    try {
      const lyrics = await fetchTrackLyrics({ title, artist, album, durationMs });
      return sendJson(res, 200, { success: true, ...lyrics });
    } catch (err) {
      return sendJson(res, 502, {
        success: false,
        error: { message: err?.message || 'Gagal mengambil lirik lagu.' },
      });
    }
  }

  if (urlObj.pathname === '/api/music/stream' && req.method === 'GET') {
    const rawUrl = urlObj.searchParams.get('url') || '';
    const title = (urlObj.searchParams.get('title') || '').trim();
    const artist = (urlObj.searchParams.get('artist') || '').trim();
    const isDownload = urlObj.searchParams.get('download') === '1';
    try {
      const metaHint = title ? { title, artistsText: artist || '-' } : null;
      const { buffer, contentType } = await resolveSpotifyAudio(rawUrl, metaHint);
      const total = buffer.length;
      const safeName = `${artist ? `${artist} - ` : ''}${title || 'vanime-track'}`
        .replace(/[\\/:*?"<>|]/g, '_')
        .slice(0, 90);

      const baseHeaders = {
        'Content-Type': contentType || 'audio/mpeg',
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'private, max-age=900',
      };
      if (isDownload) {
        baseHeaders['Content-Disposition'] = `attachment; filename="${safeName}.mp3"`;
      }

      const rangeHeader = req.headers.range;
      if (rangeHeader && !isDownload) {
        const match = /bytes=(\d+)-(\d*)/.exec(rangeHeader);
        if (match) {
          const start = Math.min(total - 1, Math.max(0, Number(match[1])));
          const end = match[2] ? Math.min(total - 1, Number(match[2])) : total - 1;
          if (start <= end) {
            const chunk = buffer.subarray(start, end + 1);
            res.writeHead(206, {
              ...baseHeaders,
              'Content-Range': `bytes ${start}-${end}/${total}`,
              'Content-Length': chunk.length,
            });
            return res.end(chunk);
          }
        }
      }

      res.writeHead(200, {
        ...baseHeaders,
        'Content-Length': total,
      });
      return res.end(buffer);
    } catch (err) {
      return sendJson(res, 502, {
        success: false,
        error: { message: err?.message || 'Gagal memutar audio Spotify.' },
      });
    }
  }

  if (urlObj.pathname === '/api/stream') {
    return handleStreamProxy(req, res, urlObj);
  }

  if (urlObj.pathname.startsWith('/api/') || urlObj.pathname === '/api') {
    return handleApiProxy(req, res, urlObj);
  }

  return handleStatic(res, urlObj);
});

const RUBY_BOT_ID = 'seed-ruby-aspirant';
const RUBY_DAILY_EPISODES = 3; // ~1 jam/hari (3 episode x ~20 menit)
const RUBY_EPISODE_INTERVAL_MS = 20 * 60 * 1000;
const RUBY_CHECK_INTERVAL_MS = 5 * 60 * 1000;
let rubyTickRunning = false;

function getJakartaDateKey(date = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

async function pickRubyEpisodeSlug(watchedSet, fallbackId) {
  if (!SERVER_API_KEY) return fallbackId;
  try {
    const ongoingRes = await fetch(`${UPSTREAM_BASE}/anime/ongoing?page=1`, {
      headers: { Accept: 'application/json', 'X-API-Key': SERVER_API_KEY, 'User-Agent': 'RubyAnimeWeb/1.0' },
      signal: AbortSignal.timeout(10000),
    });
    if (!ongoingRes.ok) return fallbackId;
    const ongoingJson = await ongoingRes.json();
    const list = ongoingJson?.data?.animeList || ongoingJson?.data?.list || ongoingJson?.data || [];
    if (!Array.isArray(list) || list.length === 0) return fallbackId;

    for (const item of list.slice(0, 5)) {
      const slug = item?.animeId || item?.slug || item?.id;
      if (!slug) continue;
      const detailRes = await fetch(`${UPSTREAM_BASE}/anime/detail/${encodeURIComponent(slug)}`, {
        headers: { Accept: 'application/json', 'X-API-Key': SERVER_API_KEY, 'User-Agent': 'RubyAnimeWeb/1.0' },
        signal: AbortSignal.timeout(10000),
      });
      if (!detailRes.ok) continue;
      const detailJson = await detailRes.json();
      const episodes = detailJson?.data?.episodeList || detailJson?.data?.episodes || [];
      if (!Array.isArray(episodes)) continue;
      for (const ep of episodes) {
        const epId = String(ep?.episodeId || ep?.slug || ep?.id || '').trim();
        if (epId && !watchedSet.has(epId)) {
          return epId;
        }
      }
    }
  } catch {
    // Fallback ke ID harian jika upstream sedang lambat/sibuk
  }
  return fallbackId;
}

async function runRubyAutoWatchTick() {
  if (rubyTickRunning) return;
  rubyTickRunning = true;
  try {
    const now = Date.now();
    const dateKey = getJakartaDateKey(new Date(now));
    const state = getAutoWatchState(RUBY_BOT_ID, dateKey);
    if (!state) return;

    if (state.episodesToday >= RUBY_DAILY_EPISODES) return;
    if (state.lastEpisodeAt > 0 && now - state.lastEpisodeAt < RUBY_EPISODE_INTERVAL_MS) return;

    awardUserXp(RUBY_BOT_ID, 'daily');
    const watchedSet = new Set(state.watchedEpisodes);
    const fallbackId = `ruby-daily-${dateKey}-ep${state.episodesToday + 1}`;
    const episodeId = await pickRubyEpisodeSlug(watchedSet, fallbackId);

    const result = awardUserXp(RUBY_BOT_ID, 'watch', { episodeId });
    advanceAutoWatchState(RUBY_BOT_ID, dateKey, now);

    if (result) {
      console.log(
        `[RubyAutoWatch] Ruby Mecha menonton "${episodeId}" (${state.episodesToday + 1}/${RUBY_DAILY_EPISODES} hari ini) | +${result.gained} XP -> Lv.${result.user.level} (${result.user.xp} XP)`
      );
    }
  } catch (err) {
    console.error('[RubyAutoWatch] Gagal menjalankan jadwal nonton:', err?.message || err);
  } finally {
    rubyTickRunning = false;
  }
}

server.headersTimeout = 15000;
server.keepAliveTimeout = 10000;
server.requestTimeout = 120000;
server.maxHeadersCount = 60;
server.maxConnections = 400;

server.listen(PORT, HOST, () => {
  console.log(`[RubyAnimeWeb] Server berjalan di http://${HOST}:${PORT}`);
  console.log(`[RubyAnimeWeb] Upstream API: ${UPSTREAM_BASE}`);
  console.log(`[RubyAnimeWeb] Server API Key: ${SERVER_API_KEY ? 'Configured (.env)' : 'Not set (bisa diisi lewat Web UI)'}`);
  setTimeout(() => {
    runRubyAutoWatchTick();
  }, 3000);
  setInterval(() => {
    runRubyAutoWatchTick();
  }, RUBY_CHECK_INTERVAL_MS);
});
