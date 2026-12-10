import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execLiveWaCommand } from './wa-tester.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SECURITY_LOG_FILE = path.join(__dirname, 'data', 'security-log.json');
const WA_CHANNEL_FILE = path.resolve(__dirname, '..', 'data', 'channel.json');
const DEFAULT_CHANNEL_JID = '120363413472311207@newsletter';
const DEFAULT_WHITELISTED_IPS = ['112.215.65.243', '140.213.35.72'];

const BAN_DURATION_MS = 15 * 60 * 1000; // 15 menit ban otomatis
const STRIKE_WINDOW_MS = 2 * 60 * 1000; // 2 menit window strike
const STRIKE_COOLDOWN_MS = 3000; // jeda minimal antar strike agar fetch paralel tidak langsung 4x strike
const MAX_STRIKES_BEFORE_BAN = 4;
const MAX_EVENTS_LOG = 200;
const ALERT_SUMMARY_INTERVAL_MS = 5 * 60 * 60 * 1000; // 5 jam sekali kirim ringkasan ke channel
const ALERT_SUMMARY_CHECK_MS = 60 * 1000; // cek periode 5 jam tiap 1 menit
const ALERT_MIN_GAP_MS = 1200; // jeda minimal antar pengiriman ke bridge WA

const RATE_TIERS = {
  auth: { limit: 8, windowMs: 15 * 60 * 1000, label: 'Admin Login Brute-Force' },
  ruby_chat: { limit: 20, windowMs: 60 * 1000, label: 'Ruby Chat Flood' },
  admin_poll: { limit: 300, windowMs: 60 * 1000, label: 'Admin Polling Flood' },
  music_search: { limit: 30, windowMs: 60 * 1000, label: 'Music Scraper Flood' },
  stream: { limit: 240, windowMs: 60 * 1000, label: 'Stream Bandwidth Flood' },
  api: { limit: 120, windowMs: 60 * 1000, label: 'API DDoS Flood' },
  static: { limit: 240, windowMs: 60 * 1000, label: 'Static Asset Flood' },
};

const BAD_PATH_PATTERNS = [
  /(?:^|[\\/])\.\.(?:[\\/]|$)/,
  /(?:^|[\\/]|%2f)%2e%2e(?:[\\/]|%2f|$)/i,
  /\0/,
  /\/\.env/i,
  /\/\.git/i,
  /\/\.htaccess/i,
  /\/\.DS_Store/i,
  /\/wp-(?:admin|login|content|includes|json)/i,
  /\/xmlrpc\.php/i,
  /\/phpmyadmin/i,
  /\/pma/i,
  /\/adminer/i,
  /\/cgi-bin/i,
  /\/etc\/passwd/i,
  /\.(?:php|asp|aspx|jsp|cgi|sql|bak|old|swp)$/i,
];

const MALICIOUS_UA_PATTERNS = [
  /sqlmap/i,
  /nikto/i,
  /nmap/i,
  /masscan/i,
  /zgrab/i,
  /gobuster/i,
  /dirbuster/i,
  /nuclei/i,
  /scrapy/i,
  /headlesschrome/i,
  /phantomjs/i,
  /selenium/i,
  /puppeteer/i,
  /playwright/i,
  /acunetix/i,
  /nessus/i,
  /wpscan/i,
];

const rateBuckets = new Map(); // key: `${ip}:${tier}` -> { count, resetAt }
const strikeMap = new Map(); // key: ip -> { count, resetAt }
const bannedIps = new Map(); // key: ip -> { until, reason, bannedAt }
const alertQueue = [];
let alertWorkerRunning = false;
let saveLogTimer = null;
const securityEvents = []; // recent blocked events

const windowSummary = {
  startedAt: Date.now(),
  totalAttacks: 0,
  blocked: 0,
  breached: 0,
  autoBans: 0,
};

const stats = {
  totalRequests: 0,
  blockedBots: 0,
  blockedProbes: 0,
  blockedRateLimits: 0,
  blockedBans: 0,
  alertsSent: 0,
  lastAlertAt: null,
  lastAlertError: null,
  startedAt: Date.now(),
};

function resolveSecurityChannelJid() {
  const envJid = String(process.env.WA_SECURITY_CHANNEL_JID || '').trim();
  if (envJid) return envJid;
  try {
    const raw = fs.readFileSync(WA_CHANNEL_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed?.id && /@newsletter$/i.test(String(parsed.id))) {
      return String(parsed.id).trim();
    }
  } catch {}
  return DEFAULT_CHANNEL_JID;
}

function loadSecurityLog() {
  try {
    if (!fs.existsSync(SECURITY_LOG_FILE)) return;
    const raw = fs.readFileSync(SECURITY_LOG_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed?.events)) {
      securityEvents.push(...parsed.events.slice(0, MAX_EVENTS_LOG));
    }
    if (parsed?.stats && typeof parsed.stats === 'object') {
      stats.blockedBots = Number(parsed.stats.blockedBots) || 0;
      stats.blockedProbes = Number(parsed.stats.blockedProbes) || 0;
      stats.blockedRateLimits = Number(parsed.stats.blockedRateLimits) || 0;
      stats.blockedBans = Number(parsed.stats.blockedBans) || 0;
      stats.alertsSent = Number(parsed.stats.alertsSent) || 0;
      stats.lastAlertAt = parsed.stats.lastAlertAt || null;
    }
    if (parsed?.windowSummary && typeof parsed.windowSummary === 'object') {
      const startedAt = Number(parsed.windowSummary.startedAt);
      if (Number.isFinite(startedAt) && startedAt > 0) {
        windowSummary.startedAt = startedAt;
      }
      windowSummary.totalAttacks = Number(parsed.windowSummary.totalAttacks) || 0;
      windowSummary.blocked = Number(parsed.windowSummary.blocked) || 0;
      windowSummary.breached = Number(parsed.windowSummary.breached) || 0;
      windowSummary.autoBans = Number(parsed.windowSummary.autoBans) || 0;
    }
  } catch {}
}

function scheduleSaveSecurityLog() {
  if (saveLogTimer) return;
  saveLogTimer = setTimeout(() => {
    saveLogTimer = null;
    try {
      fs.mkdirSync(path.dirname(SECURITY_LOG_FILE), { recursive: true });
      const payload = {
        updatedAt: new Date().toISOString(),
        stats: {
          blockedBots: stats.blockedBots,
          blockedProbes: stats.blockedProbes,
          blockedRateLimits: stats.blockedRateLimits,
          blockedBans: stats.blockedBans,
          alertsSent: stats.alertsSent,
          lastAlertAt: stats.lastAlertAt,
        },
        windowSummary: {
          startedAt: windowSummary.startedAt,
          totalAttacks: windowSummary.totalAttacks,
          blocked: windowSummary.blocked,
          breached: windowSummary.breached,
          autoBans: windowSummary.autoBans,
        },
        events: securityEvents.slice(0, MAX_EVENTS_LOG),
      };
      fs.writeFileSync(SECURITY_LOG_FILE, JSON.stringify(payload, null, 2), 'utf8');
    } catch {}
  }, 1500);
  if (typeof saveLogTimer.unref === 'function') saveLogTimer.unref();
}

loadSecurityLog();

export function getClientIp(req) {
  const xff = req.headers['x-forwarded-for'];
  let raw = '';
  if (typeof xff === 'string' && xff.trim()) {
    raw = xff.split(',')[0].trim();
  } else if (typeof req.headers['cf-connecting-ip'] === 'string' && req.headers['cf-connecting-ip'].trim()) {
    raw = req.headers['cf-connecting-ip'].trim();
  } else if (typeof req.headers['x-real-ip'] === 'string' && req.headers['x-real-ip'].trim()) {
    raw = req.headers['x-real-ip'].trim();
  } else {
    raw = req.socket?.remoteAddress || '0.0.0.0';
  }
  return raw.replace(/^::ffff:/, '').slice(0, 64);
}

function isLocalhost(ip) {
  return ip === '127.0.0.1' || ip === '::1' || ip === 'localhost';
}

function getWhitelistedIps() {
  const extra = String(process.env.SECURITY_WHITELIST_IPS || '')
    .split(',')
    .map((s) => s.trim().replace(/^::ffff:/, ''))
    .filter(Boolean);
  return new Set([...DEFAULT_WHITELISTED_IPS, ...extra]);
}

function isWhitelistedIp(ip) {
  if (!ip) return false;
  return getWhitelistedIps().has(ip);
}

const ATTACK_LABELS = {
  PROBE_BLOCKED: 'Probe / Pemburu Celah (File Sensitif)',
  BOT_BLOCKED: 'Bot Scanner / Automated Tool',
  RATE_LIMIT: 'Spam / Flood Rate Limit',
  CROSS_SITE_BLOCKED: 'Serangan Cross-Site (CSRF)',
  AUTO_BAN: 'Auto-Ban Pelanggaran Berulang (15 Menit)',
};

function formatWibTime(date = new Date()) {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(date).replace(/\./g, ':') + ' WIB';
  } catch {
    return date.toISOString();
  }
}

async function processAlertQueue() {
  if (alertWorkerRunning) return;
  alertWorkerRunning = true;
  try {
    while (alertQueue.length > 0) {
      const item = alertQueue.shift();
      const channelJid = resolveSecurityChannelJid();
      try {
        await execLiveWaCommand({
          command: item.message,
          targetJid: channelJid,
          sendToWa: true,
          isOwner: true,
        });
        stats.alertsSent += 1;
        stats.lastAlertAt = new Date().toISOString();
        stats.lastAlertError = null;
        scheduleSaveSecurityLog();
      } catch (err) {
        stats.lastAlertError = err?.message || 'Gagal kirim notif WA';
      }
      if (alertQueue.length > 0) {
        await new Promise((r) => setTimeout(r, ALERT_MIN_GAP_MS));
      }
    }
  } finally {
    alertWorkerRunning = false;
  }
}

function recordWindowAttack({ blocked = true, breached = false, autoBan = false } = {}) {
  if (autoBan) {
    windowSummary.autoBans += 1;
  } else {
    windowSummary.totalAttacks += 1;
    if (breached) {
      windowSummary.breached += 1;
    } else if (blocked) {
      windowSummary.blocked += 1;
    }
  }
  scheduleSaveSecurityLog();
}

export function maybeSendFiveHourSummary(force = false) {
  const now = Date.now();
  if (!force && now - windowSummary.startedAt < ALERT_SUMMARY_INTERVAL_MS) {
    return false;
  }

  const periodStart = windowSummary.startedAt;
  const totalAttacks = windowSummary.totalAttacks;
  const blocked = windowSummary.blocked;
  const breached = windowSummary.breached;
  const autoBans = windowSummary.autoBans;

  // Reset window untuk 5 jam berikutnya
  windowSummary.startedAt = now;
  windowSummary.totalAttacks = 0;
  windowSummary.blocked = 0;
  windowSummary.breached = 0;
  windowSummary.autoBans = 0;
  scheduleSaveSecurityLog();

  // Hanya kirim ke channel jika memang ada serangan dalam 5 jam ini
  if (totalAttacks <= 0) {
    return false;
  }

  const statusText = breached > 0
    ? `⚠️ Ada ${breached}× lolos / jebol, segera cek!`
    : 'Semua serangan berhasil ditahan ✅';

  const lines = [
    '🛡️ *VANIME SECURITY REPORT (5 JAM)*',
    '',
    `• *Total Serangan:* ${totalAttacks}×`,
    `• *Berhasil Diblokir:* ${blocked}×`,
    `• *Jebol / Lolos:* ${breached}×`,
    ...(autoBans > 0 ? [`• *IP Auto-Ban:* ${autoBans} IP`] : []),
    `• *Status:* ${statusText}`,
    `• *Periode:* ${formatWibTime(new Date(periodStart))} s/d ${formatWibTime(new Date(now))}`,
  ];

  if (alertQueue.length < 25) {
    alertQueue.push({ message: lines.join('\n') });
    void processAlertQueue();
  }
  return true;
}

export function recordPotentialBreach(ip, pathname, detail) {
  if (!ip || isLocalhost(ip) || isWhitelistedIp(ip)) return;
  securityEvents.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type: 'POTENTIAL_BREACH',
    ip,
    path: String(pathname || '/').slice(0, 120),
    detail: String(detail || 'Indikasi lolos/jebol').slice(0, 140),
    at: new Date().toISOString(),
  });
  if (securityEvents.length > MAX_EVENTS_LOG) {
    securityEvents.length = MAX_EVENTS_LOG;
  }
  recordWindowAttack({ blocked: false, breached: true });
}

function recordEvent(type, ip, pathname, detail) {
  securityEvents.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type,
    ip,
    path: String(pathname || '/').slice(0, 120),
    detail: String(detail || '').slice(0, 140),
    at: new Date().toISOString(),
  });
  if (securityEvents.length > MAX_EVENTS_LOG) {
    securityEvents.length = MAX_EVENTS_LOG;
  }
  if (type === 'AUTO_BAN') {
    recordWindowAttack({ autoBan: true });
  } else if (ATTACK_LABELS[type]) {
    recordWindowAttack({ blocked: true });
  } else {
    scheduleSaveSecurityLog();
  }
}

function banIp(ip, reason, durationMs = BAN_DURATION_MS) {
  if (!ip || isLocalhost(ip) || isWhitelistedIp(ip)) return;
  const now = Date.now();
  bannedIps.set(ip, {
    ip,
    reason: String(reason || 'Aktivitas mencurigakan').slice(0, 120),
    bannedAt: now,
    until: now + durationMs,
  });
}

function addStrike(ip, reason, pathname) {
  if (!ip || isLocalhost(ip) || isWhitelistedIp(ip)) return false;
  const now = Date.now();
  let entry = strikeMap.get(ip);
  if (!entry || now > entry.resetAt) {
    entry = { count: 0, resetAt: now + STRIKE_WINDOW_MS, lastStrikeAt: 0 };
  }
  if (now - entry.lastStrikeAt < STRIKE_COOLDOWN_MS) {
    return false;
  }
  entry.count += 1;
  entry.lastStrikeAt = now;
  strikeMap.set(ip, entry);

  if (entry.count >= MAX_STRIKES_BEFORE_BAN) {
    strikeMap.delete(ip);
    banIp(ip, `Auto-ban (${MAX_STRIKES_BEFORE_BAN}x pelanggaran): ${reason}`);
    recordEvent('AUTO_BAN', ip, pathname, reason);
    return true;
  }
  return false;
}

function resolveTier(pathname, method = 'GET') {
  if (pathname === '/api/admin/login') return 'auth';
  if (
    method === 'GET' &&
    (pathname === '/api/admin/ruby-chat' ||
      pathname === '/api/admin/wa-live/messages' ||
      pathname === '/api/admin/wa-live/status')
  ) {
    return 'admin_poll';
  }
  if (pathname === '/api/admin/ruby-chat' && method !== 'GET') return 'ruby_chat';
  if (pathname === '/api/music/search' || pathname === '/api/music/meta') return 'music_search';
  if (pathname === '/api/stream' || pathname === '/api/music/stream') return 'stream';
  if (pathname.startsWith('/api/') || pathname === '/api') return 'api';
  return 'static';
}

export function getSecurityHeaders(isHtml = false) {
  const headers = {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
    'Cross-Origin-Opener-Policy': 'same-origin',
  };

  if (isHtml) {
    headers['Content-Security-Policy'] = [
      "default-src 'self'",
      "script-src 'self' https://cdn.jsdelivr.net",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob: https: http:",
      "media-src 'self' data: blob: https: http:",
      "connect-src 'self' https: http:",
      "object-src 'none'",
      "base-uri 'self'",
      "frame-ancestors 'none'",
    ].join('; ');
  }

  return headers;
}

export function inspectRequestSecurity(req, urlObj) {
  stats.totalRequests += 1;
  const ip = getClientIp(req);
  const pathname = urlObj.pathname || '/';
  const rawUrl = req.url || '/';
  const ua = String(req.headers['user-agent'] || '');
  const now = Date.now();

  // Healthcheck lokal & IP whitelist owner selalu diizinkan tanpa blokir/ban
  if (isWhitelistedIp(ip) || (pathname === '/api/health' && isLocalhost(ip))) {
    bannedIps.delete(ip);
    strikeMap.delete(ip);
    return { allowed: true, ip, whitelisted: isWhitelistedIp(ip) };
  }

  // 1. Cek IP sedang di-ban
  const ban = bannedIps.get(ip);
  if (ban) {
    if (now < ban.until) {
      stats.blockedBans += 1;
      recordWindowAttack({ blocked: true });
      const retryAfter = Math.max(1, Math.ceil((ban.until - now) / 1000));
      return {
        allowed: false,
        status: 403,
        code: 'IP_TEMP_BANNED',
        message: 'Akses diblokir sementara oleh VaNime Security Shield karena aktivitas mencurigakan.',
        retryAfter,
        ip,
      };
    }
    bannedIps.delete(ip);
  }

  // 2. Blokir probe exploit / path traversal / file sensitif (cek pathname saja, bukan query string)
  let decodedPath = pathname;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    decodedPath = pathname;
  }
  const isTraversalOnly =
    /(?:^|[\\/])\.\.(?:[\\/]|$)/.test(pathname) ||
    /(?:^|[\\/])\.\.(?:[\\/]|$)/.test(decodedPath) ||
    /(?:^|[\\/]|%2f)%2e%2e(?:[\\/]|%2f|$)/i.test(pathname);
  const isBadProbe = BAD_PATH_PATTERNS.some((rx) => rx.test(pathname) || rx.test(decodedPath));

  if (isBadProbe) {
    stats.blockedProbes += 1;
    if (isTraversalOnly) {
      // Typo/path traversal ringan: blokir 403 + tambah strike (tidak langsung auto-ban 1x klik)
      addStrike(ip, `Path traversal: ${pathname}`, pathname);
    } else {
      banIp(ip, `Exploit/Scanner probe: ${pathname}`);
    }
    recordEvent('PROBE_BLOCKED', ip, pathname, ua || 'No UA');
    return {
      allowed: false,
      status: 403,
      code: 'FORBIDDEN_PROBE',
      message: 'Permintaan ditolak oleh VaNime Security Shield.',
      retryAfter: isTraversalOnly ? 5 : Math.ceil(BAN_DURATION_MS / 1000),
      ip,
    };
  }

  // 3. Blokir bot scanner / headless automation dari User-Agent
  const isMaliciousUa = MALICIOUS_UA_PATTERNS.some((rx) => rx.test(ua));
  const isEmptyApiUa = !ua.trim() && pathname.startsWith('/api/') && pathname !== '/api/health';
  if (isMaliciousUa || isEmptyApiUa) {
    stats.blockedBots += 1;
    addStrike(ip, isMaliciousUa ? `Bot UA: ${ua.slice(0, 60)}` : 'Empty User-Agent on API', pathname);
    recordEvent('BOT_BLOCKED', ip, pathname, ua || 'Empty User-Agent');
    return {
      allowed: false,
      status: 403,
      code: 'BOT_DETECTED',
      message: 'Akses otomatis/bot tidak diizinkan.',
      ip,
    };
  }

  // 4. Proteksi Cross-Site (CSRF / Fetch Metadata) untuk request mutasi API
  if (pathname.startsWith('/api/') && (req.method === 'POST' || req.method === 'DELETE')) {
    const fetchSite = String(req.headers['sec-fetch-site'] || '').toLowerCase();
    if (fetchSite === 'cross-site') {
      stats.blockedBots += 1;
      recordEvent('CROSS_SITE_BLOCKED', ip, pathname, `Sec-Fetch-Site: ${fetchSite}`);
      return {
        allowed: false,
        status: 403,
        code: 'CROSS_SITE_FORBIDDEN',
        message: 'Permintaan lintas-situs ditolak.',
        ip,
      };
    }
  }

  // 5. Sliding-window Rate Limiting per IP + Tier
  const tierKey = resolveTier(pathname, req.method);
  const tier = RATE_TIERS[tierKey];
  const bucketKey = `${ip}:${tierKey}`;
  let bucket = rateBuckets.get(bucketKey);

  if (!bucket || now > bucket.resetAt) {
    bucket = { count: 0, resetAt: now + tier.windowMs };
  }
  bucket.count += 1;
  rateBuckets.set(bucketKey, bucket);

  if (bucket.count > tier.limit) {
    stats.blockedRateLimits += 1;
    const retryAfter = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
    addStrike(ip, tier.label, pathname);
    recordEvent('RATE_LIMIT', ip, pathname, `${tier.label} (${bucket.count}/${tier.limit})`);
    return {
      allowed: false,
      status: 429,
      code: 'RATE_LIMITED',
      message: `Terlalu banyak permintaan (${tier.label}). Coba lagi dalam ${retryAfter} detik.`,
      retryAfter,
      ip,
    };
  }

  return { allowed: true, ip };
}

export function getSecuritySnapshot() {
  const now = Date.now();
  const activeBans = [];
  for (const [ip, info] of bannedIps.entries()) {
    if (now < info.until) {
      activeBans.push({
        ip,
        reason: info.reason,
        bannedAt: new Date(info.bannedAt).toISOString(),
        remainingSec: Math.ceil((info.until - now) / 1000),
      });
    } else {
      bannedIps.delete(ip);
    }
  }

  return {
    stats: {
      ...stats,
      uptimeSec: Math.floor((now - stats.startedAt) / 1000),
      activeBansCount: activeBans.length,
      channelJid: resolveSecurityChannelJid(),
      whitelistedIps: [...getWhitelistedIps()],
      summaryWindow: {
        ...windowSummary,
        intervalMs: ALERT_SUMMARY_INTERVAL_MS,
        nextReportAt: new Date(windowSummary.startedAt + ALERT_SUMMARY_INTERVAL_MS).toISOString(),
      },
    },
    activeBans,
    recentEvents: securityEvents.slice(0, 30),
  };
}

export function unbanIp(ip) {
  const clean = String(ip || '').trim();
  if (!clean) return false;
  strikeMap.delete(clean);
  return bannedIps.delete(clean);
}

// Bersihkan map berkala agar memori tetap ringan
const cleanupTimer = setInterval(() => {
  const now = Date.now();
  for (const [key, b] of rateBuckets.entries()) {
    if (now > b.resetAt) rateBuckets.delete(key);
  }
  for (const [ip, s] of strikeMap.entries()) {
    if (now > s.resetAt) strikeMap.delete(ip);
  }
  for (const [ip, ban] of bannedIps.entries()) {
    if (now >= ban.until) bannedIps.delete(ip);
  }
}, 5 * 60 * 1000);
cleanupTimer.unref();

// Cek setiap 1 menit apakah periode 5 jam sudah tercapai
const summaryTimer = setInterval(() => {
  maybeSendFiveHourSummary(false);
}, ALERT_SUMMARY_CHECK_MS);
summaryTimer.unref();
