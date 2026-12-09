import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, 'data');
const STORE_FILE = path.join(DATA_DIR, 'store.json');

const adminSessions = new Map();

function getAdminCredentials() {
  const username = String(process.env.VANIME_ADMIN_USER || '').trim();
  const password = String(process.env.VANIME_ADMIN_PASS || '');
  return { username, password };
}

export function isAdminConfigured() {
  const { username, password } = getAdminCredentials();
  return Boolean(username && password);
}

export const RANKS = [
  { minLevel: 1, title: 'Academy Cadet', badge: 'cadet' },
  { minLevel: 3, title: 'Cyber Genin', badge: 'genin' },
  { minLevel: 5, title: 'Mecha Striker', badge: 'striker' },
  { minLevel: 8, title: 'Crimson Jonin', badge: 'jonin' },
  { minLevel: 12, title: 'Phantom Anbu', badge: 'anbu' },
  { minLevel: 16, title: 'Astral Sannin', badge: 'sannin' },
  { minLevel: 21, title: 'VaNime Kage', badge: 'kage' },
  { minLevel: 30, title: 'Mecha Sovereign', badge: 'sovereign' },
];

export function computeLevelInfo(xp = 0) {
  const safeXp = Math.max(0, Math.floor(Number(xp) || 0));
  // Progressive curve: Level L requires 50 * (L - 1) * L total XP
  // Lv1: 0, Lv2: 100, Lv3: 300, Lv4: 600, Lv5: 1000...
  let level = 1;
  while (50 * level * (level + 1) <= safeXp) {
    level += 1;
  }
  const currentLevelXp = 50 * (level - 1) * level;
  const nextLevelXp = 50 * level * (level + 1);
  const progressXp = safeXp - currentLevelXp;
  const neededXp = nextLevelXp - currentLevelXp;
  const percent = neededXp > 0 ? Math.min(100, Math.round((progressXp / neededXp) * 100)) : 100;

  let rank = RANKS[0];
  for (const r of RANKS) {
    if (level >= r.minLevel) rank = r;
  }

  return {
    xp: safeXp,
    level,
    rank: rank.title,
    rankBadge: rank.badge,
    currentLevelXp,
    nextLevelXp,
    progressXp,
    neededXp,
    percent,
  };
}

function defaultStore() {
  const now = Date.now();
  return {
    announcement: '',
    users: [
      {
        id: 'seed-val-owner',
        name: 'Val Komandan',
        bio: 'Founder & Sovereign of VaNime',
        avatar: 'mecha',
        xp: 2450,
        episodesWatched: 84,
        favoritesCount: 16,
        role: 'admin',
        watchedEpisodes: [],
        lastDailyAt: now,
        createdAt: now - 86400000 * 14,
        updatedAt: now,
      },
      {
        id: 'seed-ruby-aspirant',
        name: 'Ruby Mecha',
        bio: 'The Aspirants: Mecha Maiden siap tebas bug!',
        avatar: 'scythe',
        xp: 1620,
        episodesWatched: 56,
        favoritesCount: 12,
        role: 'vip',
        watchedEpisodes: [],
        lastDailyAt: now,
        createdAt: now - 86400000 * 10,
        updatedAt: now,
      },
      {
        id: 'seed-kitsune',
        name: 'Kitsune Zero',
        bio: 'Maraton anime sub indo tiap malam.',
        avatar: 'kitsune',
        xp: 740,
        episodesWatched: 27,
        favoritesCount: 8,
        role: 'user',
        watchedEpisodes: [],
        lastDailyAt: now,
        createdAt: now - 86400000 * 5,
        updatedAt: now,
      },
    ],
  };
}

function loadStore() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(STORE_FILE)) {
      const initial = defaultStore();
      fs.writeFileSync(STORE_FILE, JSON.stringify(initial, null, 2), 'utf-8');
      return initial;
    }
    const raw = fs.readFileSync(STORE_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.users)) {
      return defaultStore();
    }
    return {
      announcement: String(parsed.announcement || ''),
      users: parsed.users,
    };
  } catch {
    return defaultStore();
  }
}

const store = loadStore();

function saveStore() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_FILE, JSON.stringify(store, null, 2), 'utf-8');
  } catch (err) {
    console.error('[Store] Gagal menyimpan store.json:', err.message);
  }
}

export function sanitizeUser(user) {
  const lvl = computeLevelInfo(user.xp);
  return {
    id: user.id,
    name: user.name,
    bio: user.bio || '',
    avatar: user.avatar || 'bolt',
    role: user.role || 'user',
    episodesWatched: Number(user.episodesWatched || 0),
    favoritesCount: Number(user.favoritesCount || 0),
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
    ...lvl,
  };
}

export function getOrCreateUser(userId, initialName = '') {
  const cleanId = String(userId || '').trim();
  let user = cleanId ? store.users.find((u) => u.id === cleanId) : null;
  if (!user) {
    const newId = cleanId || `u_${crypto.randomBytes(6).toString('hex')}`;
    const now = Date.now();
    user = {
      id: newId,
      name: String(initialName || '').trim().slice(0, 32) || `Nakama-${newId.slice(-4).toUpperCase()}`,
      bio: 'Penikmat anime & donghua di VaNime.',
      avatar: 'bolt',
      xp: 10,
      episodesWatched: 0,
      favoritesCount: 0,
      role: 'user',
      watchedEpisodes: [],
      lastDailyAt: now,
      createdAt: now,
      updatedAt: now,
    };
    store.users.push(user);
    saveStore();
  }
  return sanitizeUser(user);
}

export function updateUserProfile(userId, updates = {}) {
  const user = store.users.find((u) => u.id === userId);
  if (!user) return null;

  if (typeof updates.name === 'string') {
    const cleanName = updates.name.trim().slice(0, 32);
    if (cleanName.length >= 2) user.name = cleanName;
  }
  if (typeof updates.bio === 'string') {
    user.bio = updates.bio.trim().slice(0, 140);
  }
  if (typeof updates.avatar === 'string' && updates.avatar.trim()) {
    user.avatar = updates.avatar.trim().slice(0, 300);
  }
  if (typeof updates.favoritesCount === 'number' && Number.isFinite(updates.favoritesCount)) {
    user.favoritesCount = Math.max(0, Math.floor(updates.favoritesCount));
  }
  user.updatedAt = Date.now();
  saveStore();
  return sanitizeUser(user);
}

export function awardUserXp(userId, action = 'watch', meta = {}) {
  const user = store.users.find((u) => u.id === userId);
  if (!user) return null;

  const before = computeLevelInfo(user.xp);
  let gained = 0;
  let reason = '';

  if (!Array.isArray(user.watchedEpisodes)) {
    user.watchedEpisodes = [];
  }

  if (action === 'watch') {
    const epId = String(meta.episodeId || '').trim();
    const alreadyWatched = epId && user.watchedEpisodes.includes(epId);
    if (!alreadyWatched) {
      gained = 25;
      reason = 'Menonton episode baru (+25 XP)';
      user.episodesWatched = Number(user.episodesWatched || 0) + 1;
      if (epId) {
        user.watchedEpisodes.unshift(epId);
        user.watchedEpisodes = user.watchedEpisodes.slice(0, 200);
      }
    } else {
      gained = 5;
      reason = 'Rewatch episode (+5 XP)';
    }
  } else if (action === 'favorite') {
    gained = 5;
    reason = 'Menambah favorit (+5 XP)';
  } else if (action === 'daily') {
    const now = Date.now();
    const last = Number(user.lastDailyAt || 0);
    if (now - last >= 20 * 3600 * 1000) {
      gained = 15;
      reason = 'Bonus harian (+15 XP)';
      user.lastDailyAt = now;
    }
  }

  if (gained > 0) {
    user.xp = Math.max(0, Number(user.xp || 0) + gained);
    user.updatedAt = Date.now();
    saveStore();
  }

  const after = computeLevelInfo(user.xp);
  return {
    user: sanitizeUser(user),
    gained,
    reason,
    leveledUp: after.level > before.level,
    previousLevel: before.level,
  };
}

export function getLeaderboard(limit = 50) {
  return store.users
    .map(sanitizeUser)
    .sort((a, b) => b.xp - a.xp || b.episodesWatched - a.episodesWatched || a.createdAt - b.createdAt)
    .slice(0, limit)
    .map((u, idx) => ({ ...u, position: idx + 1 }));
}

export function getAnnouncement() {
  return store.announcement || '';
}

export function setAnnouncement(text) {
  store.announcement = String(text || '').trim().slice(0, 240);
  saveStore();
  return store.announcement;
}

export function verifyAdminLogin(username, password) {
  const { username: adminUser, password: adminPass } = getAdminCredentials();
  if (!adminUser || !adminPass) {
    return null;
  }
  const u = String(username || '').trim();
  const p = String(password || '');
  if (u !== adminUser || p !== adminPass) {
    return null;
  }
  const token = crypto.randomBytes(24).toString('hex');
  adminSessions.set(token, {
    username: adminUser,
    createdAt: Date.now(),
  });
  return token;
}

export function isValidAdminToken(token) {
  if (!token) return false;
  const session = adminSessions.get(token);
  if (!session) return false;
  // 24h session TTL
  if (Date.now() - session.createdAt > 24 * 3600 * 1000) {
    adminSessions.delete(token);
    return false;
  }
  return true;
}

export function revokeAdminToken(token) {
  if (token) adminSessions.delete(token);
}

export function getAdminStats() {
  const users = store.users.map(sanitizeUser).sort((a, b) => b.xp - a.xp);
  const totalXp = users.reduce((sum, u) => sum + u.xp, 0);
  const totalEpisodes = users.reduce((sum, u) => sum + u.episodesWatched, 0);
  return {
    totalUsers: users.length,
    totalXp,
    totalEpisodes,
    announcement: store.announcement || '',
    users,
  };
}

export function adminUpdateUser(userId, updates = {}) {
  const user = store.users.find((u) => u.id === userId);
  if (!user) return null;

  if (typeof updates.name === 'string' && updates.name.trim().length >= 2) {
    user.name = updates.name.trim().slice(0, 32);
  }
  if (typeof updates.bio === 'string') {
    user.bio = updates.bio.trim().slice(0, 140);
  }
  if (typeof updates.avatar === 'string' && updates.avatar.trim()) {
    user.avatar = updates.avatar.trim().slice(0, 300);
  }
  if (updates.xp !== undefined && Number.isFinite(Number(updates.xp))) {
    user.xp = Math.max(0, Math.floor(Number(updates.xp)));
  }
  if (updates.episodesWatched !== undefined && Number.isFinite(Number(updates.episodesWatched))) {
    user.episodesWatched = Math.max(0, Math.floor(Number(updates.episodesWatched)));
  }
  if (['user', 'vip', 'admin'].includes(updates.role)) {
    user.role = updates.role;
  }
  user.updatedAt = Date.now();
  saveStore();
  return sanitizeUser(user);
}

export function adminCreateUser(payload = {}) {
  const now = Date.now();
  const id = `u_${crypto.randomBytes(6).toString('hex')}`;
  const user = {
    id,
    name: String(payload.name || '').trim().slice(0, 32) || `Nakama-${id.slice(-4).toUpperCase()}`,
    bio: String(payload.bio || 'Member VaNime').trim().slice(0, 140),
    avatar: String(payload.avatar || 'bolt').trim().slice(0, 300),
    xp: Math.max(0, Math.floor(Number(payload.xp) || 0)),
    episodesWatched: Math.max(0, Math.floor(Number(payload.episodesWatched) || 0)),
    favoritesCount: 0,
    role: ['user', 'vip', 'admin'].includes(payload.role) ? payload.role : 'user',
    watchedEpisodes: [],
    lastDailyAt: now,
    createdAt: now,
    updatedAt: now,
  };
  store.users.push(user);
  saveStore();
  return sanitizeUser(user);
}

export function adminDeleteUser(userId) {
  const idx = store.users.findIndex((u) => u.id === userId);
  if (idx < 0) return false;
  store.users.splice(idx, 1);
  saveStore();
  return true;
}

export function getAutoWatchState(userId, dateKey) {
  const user = store.users.find((u) => u.id === userId);
  if (!user) return null;
  const current = user.autoWatch && user.autoWatch.date === dateKey
    ? user.autoWatch
    : { date: dateKey, episodesToday: 0, lastEpisodeAt: 0 };
  return {
    episodesToday: Number(current.episodesToday || 0),
    lastEpisodeAt: Number(current.lastEpisodeAt || 0),
    watchedEpisodes: Array.isArray(user.watchedEpisodes) ? [...user.watchedEpisodes] : [],
  };
}

export function advanceAutoWatchState(userId, dateKey, now = Date.now()) {
  const user = store.users.find((u) => u.id === userId);
  if (!user) return null;
  const prevCount = user.autoWatch && user.autoWatch.date === dateKey
    ? Number(user.autoWatch.episodesToday || 0)
    : 0;
  user.autoWatch = {
    date: dateKey,
    episodesToday: prevCount + 1,
    lastEpisodeAt: now,
  };
  saveStore();
  return user.autoWatch;
}
