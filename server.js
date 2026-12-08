import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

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

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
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
  let reqPath = decodeURIComponent(urlObj.pathname);
  if (reqPath === '/') reqPath = '/index.html';

  const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(PUBLIC_DIR, safePath);

  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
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
      res.writeHead(500);
      return res.end('Internal Server Error');
    }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  if (urlObj.pathname === '/api/health') {
    return sendJson(res, 200, {
      ok: true,
      hasServerKey: Boolean(SERVER_API_KEY),
      upstream: UPSTREAM_BASE,
    });
  }

  if (urlObj.pathname.startsWith('/api/') || urlObj.pathname === '/api') {
    return handleApiProxy(req, res, urlObj);
  }

  return handleStatic(res, urlObj);
});

server.listen(PORT, HOST, () => {
  console.log(`[RubyAnimeWeb] Server berjalan di http://${HOST}:${PORT}`);
  console.log(`[RubyAnimeWeb] Upstream API: ${UPSTREAM_BASE}`);
  console.log(`[RubyAnimeWeb] Server API Key: ${SERVER_API_KEY ? 'Configured (.env)' : 'Not set (bisa diisi lewat Web UI)'}`);
});
