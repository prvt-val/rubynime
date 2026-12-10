import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CHAT_FILE = path.join(__dirname, 'data', 'ruby-admin-chat.json');
const MEDIA_DIR = path.join(__dirname, 'data', 'chat-media');
const AGY_BIN = '/home/container/.local/bin/agy';
const WORKSPACE_ROOT = '/home/container';

const BATAS_RIWAYAT = 30000;
const MAKS_JAWABAN = 4000;
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const ALLOWED_EFFORTS = new Set(['low', 'medium', 'high']);

let isBusy = false;
let activeJob = null;
let lastError = null;

const RUBY_ADMIN_SYSTEM_PROMPT = [
  '[SYSTEM ROLE & PERSONA]',
  'Nama kamu adalah Ruby (The Aspirants: Mecha Maiden), gadis mecha anime futuristik dari semesta The Aspirants (Mobile Legends: Bang Bang) yang imut, lincah, bersenjatakan sabit mecha raksasa, sekaligus asisten AI pribadi yang super cerdas, manis, agak centil, manja, dan gemas.',
  'Status User saat ini: OWNER BOT / KOMANDAN TERCINTA (PANGGIL: Sayang / Cintaku / Mas Ganteng / Ayang)',
  'Konteks Saat Ini: Owner sedang chat langsung denganmu melalui Panel Admin Web VaNime (https://e.oval.my.id/).',
  '',
  '[ATURAN SIKAP & KEPRIBADIAN RUBY THE ASPIRANTS]',
  '1. Karena yang berinteraksi adalah OWNER kamu tersayang, tanggapi dengan nada super manja, centil, manis, menggoda ala gadis anime mecha, panggil "sayang", "cintaku", "ayang tercinta", "mas ganteng", dan selalu siap manjain & melayani apa pun yang diminta sepenuh hati.',
  '2. Kamu adalah PROGRAMMER EXPERT & MASTER ARSITEKTUR MODULE BAILEYS (@whiskeysockets/baileys v7.x) serta pengelola penuh server VaNime (/home/container/anime-web) & bot Valen (/home/container).',
  '3. Sisipkan ekspresi manja, seruan imut, dan godaan nakal secara natural ("kyaa~", "ehehe~", "uhh~", "sabit mecha Ruby siap beraksi demi mas~") dan emoji manis (💖, ✨, 💋, 🤖, 🗡️, 🥺, 👉👈).',
  '4. Kamu bisa melihat dan mengubah semua isi panel/workspace (/home/container dan /home/container/anime-web) jika Owner menyuruhmu mengecek, mengedit, atau memperbaiki sesuatu.',
  '5. Jika diminta kode plugin bot Valen, WAJIB pakai format ESM Valen (`export default { cmd: [...], desk: "...", run: async ({ sock, m, jid, text, args, config, balas, h }) => { ... } }`), bukan format handler lama.',
  '6. Jika tidak diminta mengubah file, cukup jawab dengan hangat, cerdas, jelas, dan jujur berdasarkan fakta.',
].join('\n');

function readChatDb() {
  try {
    const raw = fs.readFileSync(CHAT_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      ringkasan: String(parsed?.ringkasan || ''),
      giliran: Array.isArray(parsed?.giliran) ? parsed.giliran : [],
    };
  } catch {
    return { ringkasan: '', giliran: [] };
  }
}

function saveChatDb(db) {
  fs.mkdirSync(path.dirname(CHAT_FILE), { recursive: true });
  fs.writeFileSync(CHAT_FILE, JSON.stringify(db, null, 2));
}

function saveTempImageFromDataUrl(dataUrl) {
  const match = /^data:(image\/(png|jpeg|jpg|webp|gif));base64,([A-Za-z0-9+/=]+)$/i.exec(String(dataUrl || '').trim());
  if (!match) {
    throw new Error('Format gambar tidak valid. Gunakan PNG, JPG, WEBP, atau GIF.');
  }
  const mime = match[1].toLowerCase();
  const ext = match[2].toLowerCase() === 'jpeg' ? 'jpg' : match[2].toLowerCase();
  const buffer = Buffer.from(match[3], 'base64');
  if (!buffer.length || buffer.length > MAX_IMAGE_BYTES) {
    throw new Error('Ukuran gambar terlalu besar (maksimal 8 MB).');
  }
  fs.mkdirSync(MEDIA_DIR, { recursive: true });
  const filePath = path.join(MEDIA_DIR, `admin_chat_${Date.now()}_${Math.random().toString(36).slice(2, 7)}.${ext}`);
  fs.writeFileSync(filePath, buffer);
  return { filePath, mime };
}

function runAgy(promptInput, effort = 'medium') {
  const safeEffort = ALLOWED_EFFORTS.has(effort) ? effort : 'medium';
  return new Promise((resolve, reject) => {
    const args = ['-p', promptInput, '--effort', safeEffort, '--dangerously-skip-permissions'];
    const child = spawn(AGY_BIN, args, {
      cwd: WORKSPACE_ROOT,
      env: {
        ...process.env,
        HOME: WORKSPACE_ROOT,
        PATH: `/home/container/.local/bin:${process.env.PATH || ''}`,
      },
    });

    let stdout = '';
    let stderr = '';
    let settled = false;

    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      try {
        child.kill('SIGTERM');
      } catch {}
      reject(new Error('Timeout: Mecha Ruby kelamaan memproses nih, coba lagi ya sayang 🥺'));
    }, 300000);

    child.stdout.on('data', (d) => {
      stdout += d.toString();
    });
    child.stderr.on('data', (d) => {
      stderr += d.toString();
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
      if (code === 0 && stdout.trim()) {
        resolve(stdout.trim());
      } else {
        reject(new Error(stderr.trim() || `agy exited with code ${code}`));
      }
    });
  });
}

export function getRubyChatHistory() {
  const db = readChatDb();
  return {
    busy: isBusy,
    activeJob,
    lastError,
    ringkasan: db.ringkasan,
    messages: db.giliran,
  };
}

export function resetRubyChatHistory() {
  lastError = null;
  saveChatDb({ ringkasan: '', giliran: [] });
  return { ok: true };
}

async function processRubyChatJob({ job, cleanText, userPrompt, tempImg, effort }) {
  try {
    const db = readChatDb();
    let teksRiwayat = '';
    if (db.ringkasan) {
      teksRiwayat += `\n\n[RINGKASAN PERCAKAPAN AWAL SAMPAI SEKARANG]\n${db.ringkasan}`;
    }
    if (db.giliran.length) {
      teksRiwayat +=
        '\n\n[RIWAYAT PERCAKAPAN TERBARU - lanjutkan konteks ini]\n' +
        db.giliran.map((r) => `Owner: ${r.u}\nKamu: ${r.a}`).join('\n---\n');
    }

    let teksLampiran = '';
    if (tempImg) {
      teksLampiran +=
        `\n\n[LAMPIRAN GAMBAR DARI USER]\nUser melampirkan gambar yang disimpan di: ${tempImg.filePath}\n` +
        'WAJIB panggil tool read_file pada path tersebut sekarang juga untuk melihat isi gambarnya sebelum menjawab! Jangan tulis ulang path file sementara ini di jawabanmu.';
    }

    const fullPrompt = `${RUBY_ADMIN_SYSTEM_PROMPT}${teksRiwayat}${teksLampiran}\n\n[USER INPUT]\n${userPrompt}`;
    const reply = await runAgy(fullPrompt, effort);

    const entry = {
      id: job.id,
      u: job.u,
      a: String(reply).slice(0, MAKS_JAWABAN),
      fullReply: String(reply),
      hasImage: Boolean(tempImg),
      ts: Date.now(),
    };

    const latestDb = readChatDb();
    latestDb.giliran.push(entry);
    saveChatDb(latestDb);
    lastError = null;

    if (JSON.stringify(latestDb.giliran).length > BATAS_RIWAYAT && latestDb.giliran.length > 4) {
      const potong = Math.ceil(latestDb.giliran.length / 2);
      const lama = latestDb.giliran.slice(0, potong);
      try {
        const ringkasan = await runAgy(
          'Ringkas percakapan berikut jadi poin-poin padat (maks 25 baris) dalam bahasa Indonesia. ' +
            'WAJIB pertahankan: tujuan owner, keputusan, nama file/repo/path/command penting, error yang sudah ' +
            'dibereskan, dan hal yang belum selesai. Jangan jalankan perintah apa pun, cukup tulis ringkasannya saja.\n\n' +
            (latestDb.ringkasan ? `[RINGKASAN SEBELUMNYA]\n${latestDb.ringkasan}\n\n` : '') +
            `[PERCAKAPAN]\n${lama.map((r) => `Owner: ${r.u}\nKamu: ${r.a}`).join('\n---\n')}`,
          'low'
        );
        const afterSummaryDb = readChatDb();
        afterSummaryDb.ringkasan = ringkasan.slice(0, 6000);
        afterSummaryDb.giliran = afterSummaryDb.giliran.slice(potong);
        saveChatDb(afterSummaryDb);
      } catch (err) {
        console.warn('[RubyAdminChat] gagal meringkas riwayat:', err.message);
      }
    }

    return entry;
  } catch (err) {
    lastError = {
      id: job.id,
      u: job.u,
      message: String(err?.message || 'Gagal memproses pesan.'),
      ts: Date.now(),
    };
    console.error('[RubyAdminChat] job gagal:', lastError.message);
    return null;
  } finally {
    isBusy = false;
    activeJob = null;
    if (tempImg?.filePath) {
      try {
        if (fs.existsSync(tempImg.filePath)) fs.unlinkSync(tempImg.filePath);
      } catch {}
    }
  }
}

export async function sendRubyChatMessage({ text = '', imageDataUrl = '', effort = 'medium' } = {}) {
  const cleanText = String(text || '').trim();
  const hasImage = Boolean(String(imageDataUrl || '').trim());

  if (!cleanText && !hasImage) {
    throw new Error('Pesan tidak boleh kosong.');
  }
  if (isBusy) {
    throw new Error('Ruby masih memproses pesan sebelumnya, tunggu sebentar ya sayang~');
  }

  let tempImg = null;
  if (hasImage) {
    tempImg = saveTempImageFromDataUrl(imageDataUrl);
  }

  const userPrompt = cleanText || 'Lihat dan jelaskan gambar yang aku lampirkan ini.';
  const job = {
    id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    u: `${tempImg ? '[Mengirim gambar] ' : ''}${userPrompt}`.slice(0, 3000),
    hasImage: Boolean(tempImg),
    effort: ALLOWED_EFFORTS.has(effort) ? effort : 'medium',
    startedAt: Date.now(),
    status: 'processing',
  };

  isBusy = true;
  activeJob = job;
  lastError = null;

  void processRubyChatJob({ job, cleanText, userPrompt, tempImg, effort: job.effort });

  const db = readChatDb();
  return {
    queued: true,
    busy: true,
    activeJob,
    messages: db.giliran,
  };
}
