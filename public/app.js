const STORAGE_KEY = 'vanime_api_key';
const FAV_KEY = 'vanime_favorites';
const HIST_KEY = 'vanime_history';
const USER_ID_KEY = 'vanime_user_id';
const ADMIN_TOKEN_KEY = 'vanime_admin_token';
const MUSIC_FAV_KEY = 'vanime_music_favs';
const MUSIC_REC_KEY = 'vanime_music_recent';

const LEGACY_STORAGE_KEY = 'rubynime_api_key';
const LEGACY_FAV_KEY = 'rubynime_favorites';
const LEGACY_HIST_KEY = 'rubynime_history';

const AVATAR_SVGS = {
  bolt: `<svg class="svg-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z"/></svg>`,
  mecha: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="square" aria-hidden="true"><rect x="4" y="5" width="16" height="14"/><path d="M9 11h2M13 11h2M8 15h8M12 2v3M2 10h2M20 10h2"/></svg>`,
  scythe: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="square" aria-hidden="true"><path d="M5 20L17 4c3 1 4 4 3 7-3-1-6 0-8 2"/><path d="M9 15l4 4"/></svg>`,
  kitsune: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="square" aria-hidden="true"><path d="M4 4l4 5h8l4-5v9l-8 7-8-7V4z"/><path d="M9 12h1M14 12h1"/></svg>`,
  crown: `<svg class="svg-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 18h18v2H3v-2zm0-2l2-9 5 4 2-6 2 6 5-4 2 9H3z"/></svg>`,
  shield: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="square" aria-hidden="true"><path d="M12 2l8 4v6c0 5.25-3.4 9.74-8 11-4.6-1.26-8-5.75-8-11V6l8-4z"/><path d="M9 12l2 2 4-4"/></svg>`,
};

const ICONS = {
  bolt: `<svg class="svg-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z"/></svg>`,
  star: `<svg class="svg-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
  tv: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" aria-hidden="true"><rect x="2" y="7" width="20" height="14"/><path d="M17 2l-5 5-5-5"/></svg>`,
  film: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" aria-hidden="true"><rect x="2" y="4" width="20" height="16"/><path d="M7 4v16M17 4v16M2 12h20"/></svg>`,
  tag: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><circle cx="7" cy="7" r="1.5" fill="currentColor"/></svg>`,
  play: `<svg class="svg-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4l15 8-15 8V4z"/></svg>`,
  shuffle: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="square" aria-hidden="true"><path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>`,
  heartFilled: `<svg class="svg-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
  heartOutline: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" aria-hidden="true"><path d="M12 21s-8.5-5.35-8.5-11.5A5.5 5.5 0 0112 5.09 5.5 5.5 0 0120.5 9.5C20.5 15.65 12 21 12 21z"/></svg>`,
  arrowLeft: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`,
  arrowRight: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`,
  skipPrev: `<svg class="svg-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 5h2.5v14H6V5zm4 7l10 7V5l-10 7z"/></svg>`,
  skipNext: `<svg class="svg-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15.5 5H18v14h-2.5V5zM4 19l10-7L4 5v14z"/></svg>`,
  pause: `<svg class="svg-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/></svg>`,
  music: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
  download: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="square" aria-hidden="true"><path d="M12 3v12m0 0l-5-5m5 5l5-5M4 19h16"/></svg>`,
  repeat: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" aria-hidden="true"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 014-4h14M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 01-4 4H3"/></svg>`,
  search: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>`,
};

const state = {
  tab: 'home',
  page: 1,
  perPage: 20,
  popularPeriod: 'today',
  scheduleDay: 'senin',
  activeGenre: '',
  searchQuery: '',
  hasServerKey: false,
  currentDetail: null,
  currentEpisodeId: null,
  hlsInstance: null,
  user: null,
  adminToken: localStorage.getItem(ADMIN_TOKEN_KEY) || '',
};

const el = {
  navLinks: document.getElementById('navLinks'),
  searchInput: document.getElementById('searchInput'),
  searchBtn: document.getElementById('searchBtn'),
  suggestDropdown: document.getElementById('suggestDropdown'),
  navProfilePill: document.getElementById('navProfilePill'),
  navPillLv: document.getElementById('navPillLv'),
  navPillName: document.getElementById('navPillName'),
  adminNavBtn: document.getElementById('adminNavBtn'),
  footerAdminBtn: document.getElementById('footerAdminBtn'),
  announcementBanner: document.getElementById('announcementBanner'),
  announcementText: document.getElementById('announcementText'),
  apiKeyBtn: document.getElementById('apiKeyBtn'),
  apiKeyBanner: document.getElementById('apiKeyBanner'),
  bannerOpenKeyModal: document.getElementById('bannerOpenKeyModal'),
  apiKeyModal: document.getElementById('apiKeyModal'),
  modalBackdrop: document.getElementById('modalBackdrop'),
  closeKeyModal: document.getElementById('closeKeyModal'),
  apiKeyForm: document.getElementById('apiKeyForm'),
  apiKeyInput: document.getElementById('apiKeyInput'),
  clearKeyBtn: document.getElementById('clearKeyBtn'),
  catalogView: document.getElementById('catalogView'),
  heroSection: document.getElementById('heroSection'),
  subControls: document.getElementById('subControls'),
  sectionTitle: document.getElementById('sectionTitle'),
  animeGrid: document.getElementById('animeGrid'),
  paginationTop: document.getElementById('paginationTop'),
  paginationBottom: document.getElementById('paginationBottom'),
  detailView: document.getElementById('detailView'),
  watchView: document.getElementById('watchView'),
  leaderboardView: document.getElementById('leaderboardView'),
  profileView: document.getElementById('profileView'),
  adminView: document.getElementById('adminView'),
  musicView: document.getElementById('musicView'),
  miniMusicBar: document.getElementById('miniMusicBar'),
  toastContainer: document.getElementById('toastContainer'),
};

const DAYS = ['senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu', 'minggu', 'random'];
const POPULAR_PERIODS = [
  { id: 'today', label: 'Hari Ini' },
  { id: 'weekly', label: 'Mingguan' },
  { id: 'monthly', label: 'Bulanan' },
  { id: 'all', label: 'Sepanjang Masa' },
];

function getLocalKey() {
  return (localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY) || '').trim();
}

function getFavorites() {
  try {
    const raw = localStorage.getItem(FAV_KEY) ?? localStorage.getItem(LEGACY_FAV_KEY) ?? '[]';
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveFavorites(list) {
  localStorage.setItem(FAV_KEY, JSON.stringify(list));
}

function isFavorite(id) {
  return getFavorites().some((item) => item.id === id);
}

function toggleFavorite(anime) {
  const favs = getFavorites();
  const idx = favs.findIndex((item) => item.id === anime.id);
  if (idx >= 0) {
    favs.splice(idx, 1);
  } else {
    favs.unshift({
      id: anime.id,
      title: anime.title,
      poster: anime.poster,
      score: anime.score,
      type: anime.type,
      status: anime.status,
    });
  }
  saveFavorites(favs);
}

function addHistory(entry) {
  try {
    const hist = getHistory().filter((h) => h.episodeId !== entry.episodeId);
    hist.unshift({ ...entry, watchedAt: Date.now() });
    localStorage.setItem(HIST_KEY, JSON.stringify(hist.slice(0, 30)));
  } catch {
    // ignore storage quota errors
  }
}

function getHistory() {
  try {
    const raw = localStorage.getItem(HIST_KEY) ?? localStorage.getItem(LEGACY_HIST_KEY) ?? '[]';
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function normalizeList(payload) {
  const root = payload?.data ?? payload;
  if (Array.isArray(root)) return root;
  if (!root || typeof root !== 'object') return [];
  const candidates = [
    root.items,
    root.results,
    root.animes,
    root.anime,
    root.list,
    root.recommendations,
    root.data,
    root.schedule,
  ];
  for (const c of candidates) {
    if (Array.isArray(c)) return c;
  }
  return [];
}

function normalizeAnime(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const id = raw.id || raw.slug || raw.anime_id || raw.url || '';
  const title = raw.title || raw.name || raw.judul || 'Tanpa Judul';
  const poster =
    raw.poster ||
    raw.thumbnail ||
    raw.cover ||
    raw.image ||
    raw.img ||
    'https://placehold.co/300x420/111115/ff1e2d?text=VaNime';
  const episode = raw.episode || raw.latest_episode || raw.current_episode || raw.ep || '';
  const score = raw.score || raw.rating || raw.mal_score || '';
  const type = raw.type || raw.format || '';
  const status = raw.status || '';
  return { raw, id, title, poster, episode, score, type, status };
}

async function apiFetch(endpoint) {
  const headers = {};
  const localKey = getLocalKey();
  if (localKey) headers['X-API-Key'] = localKey;

  const res = await fetch(`/api${endpoint}`, { headers });
  const json = await res.json().catch(() => null);

  if (res.status === 401 || json?.error?.code === 'UNAUTHORIZED' || json?.error?.code === 'MISSING_API_KEY') {
    updateKeyBanner(true);
    throw new Error(json?.error?.message || 'API key diperlukan.');
  }

  if (!res.ok || json?.success === false) {
    throw new Error(json?.error?.message || `HTTP ${res.status}`);
  }
  updateKeyBanner(false);
  return json;
}

function updateKeyBanner(show) {
  if (show && !state.hasServerKey) {
    el.apiKeyBanner.classList.remove('hidden');
  } else {
    el.apiKeyBanner.classList.add('hidden');
  }
}

function showSkeletons(count = 12) {
  el.animeGrid.innerHTML = Array.from({ length: count })
    .map(
      () => `
      <div class="skeleton-card" aria-hidden="true">
        <div class="skeleton-thumb shimmer"></div>
        <div class="skeleton-body">
          <div class="skeleton-line w-80 shimmer"></div>
          <div class="skeleton-line w-50 shimmer"></div>
        </div>
      </div>`
    )
    .join('');
}

function showDetailSkeleton() {
  el.detailView.innerHTML = `
    <div class="skeleton-detail-wrap" aria-hidden="true">
      <div class="skeleton-detail-card">
        <div class="skeleton-poster shimmer"></div>
        <div style="display:flex;flex-direction:column;gap:14px;">
          <div class="skeleton-line shimmer" style="height:28px;width:65%;"></div>
          <div class="skeleton-line shimmer" style="height:14px;width:40%;"></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <div class="skeleton-chip shimmer"></div>
            <div class="skeleton-chip shimmer"></div>
            <div class="skeleton-chip shimmer"></div>
          </div>
          <div class="skeleton-line shimmer" style="height:70px;width:100%;"></div>
          <div style="display:flex;gap:10px;">
            <div class="skeleton-chip shimmer" style="width:150px;height:40px;"></div>
            <div class="skeleton-chip shimmer" style="width:160px;height:40px;"></div>
          </div>
        </div>
      </div>
      <div class="episode-grid">
        ${Array.from({ length: 12 })
          .map(() => '<div class="skeleton-chip shimmer" style="width:100%;height:40px;"></div>')
          .join('')}
      </div>
    </div>
  `;
}

function showWatchSkeleton() {
  el.watchView.innerHTML = `
    <div class="watch-layout" aria-hidden="true">
      <div>
        <div class="skeleton-watch-player shimmer"></div>
        <div class="player-controls-bar">
          <div class="skeleton-line shimmer" style="height:20px;width:55%;"></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <div class="skeleton-chip shimmer"></div>
            <div class="skeleton-chip shimmer"></div>
            <div class="skeleton-chip shimmer"></div>
          </div>
        </div>
      </div>
      <aside class="watch-sidebar">
        <div class="skeleton-line shimmer" style="height:18px;width:60%;margin-bottom:14px;"></div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${Array.from({ length: 8 })
            .map(() => '<div class="skeleton-chip shimmer" style="width:100%;height:38px;"></div>')
            .join('')}
        </div>
      </aside>
    </div>
  `;
}

function showEmpty(message) {
  el.animeGrid.innerHTML = `<div class="empty-state"><p>${esc(message)}</p></div>`;
}

function renderCards(items) {
  const normalized = items.map(normalizeAnime).filter((x) => x && x.id);
  if (!normalized.length) {
    showEmpty('Belum ada anime yang ditemukan di bagian ini.');
    return;
  }

  el.animeGrid.innerHTML = normalized
    .map(
      (item) => `
      <article class="anime-card" data-id="${esc(item.id)}">
        <div class="card-thumb">
          <img src="${esc(item.poster)}" alt="${esc(item.title)}" loading="lazy" />
          ${item.type ? `<span class="card-badge-top">${esc(item.type)}</span>` : ''}
          ${item.score ? `<span class="card-badge-score">${ICONS.star} ${esc(item.score)}</span>` : ''}
          ${item.episode ? `<span class="card-badge-ep">${esc(item.episode)}</span>` : ''}
        </div>
        <div class="card-body">
          <h3 class="card-title">${esc(item.title)}</h3>
          <div class="card-sub">${esc(item.status || 'Sub Indo')}</div>
        </div>
      </article>
    `
    )
    .join('');

  el.animeGrid.querySelectorAll('.anime-card').forEach((card) => {
    card.addEventListener('click', () => openDetail(card.dataset.id));
  });
}

function renderHero(items) {
  const first = normalizeAnime(items[0]);
  if (!first) {
    el.heroSection.classList.add('hidden');
    return;
  }
  el.heroSection.classList.remove('hidden');
  el.heroSection.innerHTML = `
    <img class="hero-bg" src="${esc(first.poster)}" alt="" />
    <div class="hero-overlay"></div>
    <div class="hero-content">
      <img class="hero-poster" src="${esc(first.poster)}" alt="${esc(first.title)}" />
      <div class="hero-info">
        <span class="hero-badge">${ICONS.bolt} Rekomendasi Pilihan</span>
        <h1 class="hero-title">${esc(first.title)}</h1>
        <div class="hero-meta">
          ${first.type ? `<span>${ICONS.tv} ${esc(first.type)}</span>` : ''}
          ${first.score ? `<span>${ICONS.star} ${esc(first.score)}</span>` : ''}
          ${first.episode ? `<span>${ICONS.film} ${esc(first.episode)}</span>` : ''}
          ${first.status ? `<span>${ICONS.tag} ${esc(first.status)}</span>` : ''}
        </div>
        <div class="hero-actions">
          <button class="btn btn-primary" id="heroWatchBtn">${ICONS.play} Tonton Sekarang</button>
          <button class="btn btn-ghost" id="heroRefreshBtn">${ICONS.shuffle} Acak Lainnya</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('heroWatchBtn')?.addEventListener('click', () => openDetail(first.id));
  document.getElementById('heroRefreshBtn')?.addEventListener('click', () => {
    const next = items[Math.floor(Math.random() * items.length)];
    renderHero([next, ...items]);
  });
}

function renderPagination(hasMore = true) {
  const show = !['schedule', 'genres', 'library'].includes(state.tab);
  if (!show) {
    el.paginationTop.innerHTML = '';
    el.paginationBottom.innerHTML = '';
    return;
  }
  const html = `
    <button class="btn btn-ghost btn-sm" data-page-act="prev" ${state.page <= 1 ? 'disabled' : ''}>${ICONS.arrowLeft} Sebelumnya</button>
    <span class="page-pill">Halaman ${state.page}</span>
    <button class="btn btn-ghost btn-sm" data-page-act="next" ${!hasMore ? 'disabled' : ''}>Berikutnya ${ICONS.arrowRight}</button>
  `;
  el.paginationBottom.innerHTML = html;
  el.paginationTop.innerHTML = `<span class="page-pill">Hal. ${state.page}</span>`;

  el.paginationBottom.querySelectorAll('[data-page-act]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.pageAct === 'prev' && state.page > 1) {
        state.page -= 1;
        loadCatalog();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (btn.dataset.pageAct === 'next') {
        state.page += 1;
        loadCatalog();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });
}

function switchView(viewName) {
  el.catalogView.classList.toggle('hidden', viewName !== 'catalog');
  el.detailView.classList.toggle('hidden', viewName !== 'detail');
  el.watchView.classList.toggle('hidden', viewName !== 'watch');
  el.leaderboardView.classList.toggle('hidden', viewName !== 'leaderboard');
  el.profileView.classList.toggle('hidden', viewName !== 'profile');
  el.adminView.classList.toggle('hidden', viewName !== 'admin');
  el.musicView.classList.toggle('hidden', viewName !== 'music');
  updateMiniMusicVisibility(viewName);

  if (viewName !== 'watch' && state.hlsInstance) {
    state.hlsInstance.destroy();
    state.hlsInstance = null;
  }
}

function renderAvatarHtml(avatar, extraClass = '') {
  const val = String(avatar || 'bolt').trim();
  if (/^https?:\/\//i.test(val)) {
    return `<div class="avatar-box ${extraClass}"><img src="${esc(val)}" alt="Avatar" /></div>`;
  }
  const svg = AVATAR_SVGS[val] || AVATAR_SVGS.bolt;
  return `<div class="avatar-box ${extraClass}">${svg}</div>`;
}

function showToast(message, isLevelUp = false) {
  if (!el.toastContainer) return;
  const node = document.createElement('div');
  node.className = `toast ${isLevelUp ? 'toast-levelup' : ''}`;
  node.innerHTML = `${ICONS.bolt} <span>${esc(message)}</span>`;
  el.toastContainer.appendChild(node);
  setTimeout(() => {
    node.remove();
  }, 3600);
}

function updateNavPill() {
  if (!state.user) return;
  el.navPillLv.textContent = `LV ${state.user.level}`;
  el.navPillName.textContent = state.user.name;
}

async function initUserProfile() {
  try {
    const savedId = localStorage.getItem(USER_ID_KEY) || '';
    const res = await fetch('/api/profile/init', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: savedId }),
    }).then((r) => r.json());
    if (res?.success && res.user) {
      state.user = res.user;
      localStorage.setItem(USER_ID_KEY, res.user.id);
      updateNavPill();
    }
  } catch {
    // ignore offline errors
  }
}

async function awardXp(action, episodeId = '') {
  if (!state.user?.id) return;
  try {
    const res = await fetch('/api/profile/xp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: state.user.id, action, episodeId }),
    }).then((r) => r.json());
    if (res?.success && res.user) {
      state.user = res.user;
      updateNavPill();
      if (res.leveledUp) {
        showToast(`LEVEL UP! Sekarang LV ${res.user.level} (${res.user.rank})!`, true);
      } else if (res.gained > 0 && res.reason) {
        showToast(res.reason);
      }
    }
  } catch {
    // ignore
  }
}

async function loadAnnouncement() {
  try {
    const res = await fetch('/api/announcement').then((r) => r.json());
    const text = (res?.announcement || '').trim();
    if (text) {
      el.announcementText.textContent = text;
      el.announcementBanner.classList.remove('hidden');
    } else {
      el.announcementBanner.classList.add('hidden');
    }
  } catch {
    // ignore
  }
}

async function renderSubControls() {
  if (state.tab === 'popular') {
    el.subControls.classList.remove('hidden');
    el.subControls.innerHTML = POPULAR_PERIODS.map(
      (p) => `<button class="chip ${state.popularPeriod === p.id ? 'active' : ''}" data-period="${p.id}">${p.label}</button>`
    ).join('');
    el.subControls.querySelectorAll('[data-period]').forEach((b) => {
      b.addEventListener('click', () => {
        state.popularPeriod = b.dataset.period;
        state.page = 1;
        loadCatalog();
      });
    });
    return;
  }

  if (state.tab === 'schedule') {
    el.subControls.classList.remove('hidden');
    el.subControls.innerHTML = DAYS.map(
      (d) => `<button class="chip ${state.scheduleDay === d ? 'active' : ''}" data-day="${d}">${d.toUpperCase()}</button>`
    ).join('');
    el.subControls.querySelectorAll('[data-day]').forEach((b) => {
      b.addEventListener('click', () => {
        state.scheduleDay = b.dataset.day;
        loadCatalog();
      });
    });
    return;
  }

  if (state.tab === 'genres') {
    el.subControls.classList.remove('hidden');
    el.subControls.innerHTML = Array.from({ length: 10 })
      .map(() => '<div class="skeleton-chip shimmer" aria-hidden="true"></div>')
      .join('');
    try {
      const res = await apiFetch('/anime/genres');
      const genres = normalizeList(res);
      if (!genres.length) {
        el.subControls.innerHTML = '<span style="color:var(--text-muted);">Genre kosong.</span>';
        return;
      }
      const firstSlug = genres[0]?.slug || genres[0]?.id || genres[0]?.name || genres[0];
      if (!state.activeGenre && firstSlug) state.activeGenre = String(firstSlug).toLowerCase();

      el.subControls.innerHTML = genres
        .map((g) => {
          const slug = String(g.slug || g.id || g.name || g).toLowerCase();
          const label = g.name || g.title || g;
          return `<button class="chip ${state.activeGenre === slug ? 'active' : ''}" data-genre="${esc(slug)}">${esc(label)}</button>`;
        })
        .join('');

      el.subControls.querySelectorAll('[data-genre]').forEach((b) => {
        b.addEventListener('click', () => {
          state.activeGenre = b.dataset.genre;
          state.page = 1;
          loadGenreItems();
          el.subControls.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === b));
        });
      });
    } catch (err) {
      el.subControls.innerHTML = `<span style="color:var(--accent);">${esc(err.message)}</span>`;
    }
    return;
  }

  el.subControls.classList.add('hidden');
  el.subControls.innerHTML = '';
}

async function loadGenreItems() {
  if (!state.activeGenre) return;
  el.sectionTitle.textContent = `Genre: ${state.activeGenre.toUpperCase()}`;
  showSkeletons();
  try {
    const res = await apiFetch(`/anime/genre/${encodeURIComponent(state.activeGenre)}?page=${state.page}&per_page=${state.perPage}`);
    const list = normalizeList(res);
    renderCards(list);
    renderPagination(list.length >= state.perPage);
  } catch (err) {
    showEmpty(err.message);
  }
}

async function loadCatalog() {
  switchView('catalog');
  el.heroSection.classList.add('hidden');
  await renderSubControls();

  if (state.tab === 'library') {
    el.sectionTitle.textContent = 'Favorit & Riwayat Tontonan';
    const favs = getFavorites();
    const hist = getHistory();
    renderPagination(false);
    if (!favs.length && !hist.length) {
      showEmpty('Belum ada anime favorit atau riwayat tontonan.');
      return;
    }
    const combined = [
      ...favs,
      ...hist.map((h) => ({
        id: h.animeId,
        title: h.animeTitle,
        poster: h.poster,
        episode: h.episodeTitle || 'Terakhir ditonton',
        status: 'Riwayat',
      })),
    ];
    renderCards(combined);
    return;
  }

  if (state.tab === 'genres') {
    await loadGenreItems();
    return;
  }

  showSkeletons();

  try {
    let endpoint = '';
    let title = 'Anime Terbaru';

    switch (state.tab) {
      case 'home': {
        title = 'Update Episode Terbaru';
        endpoint = `/anime/latest?page=${state.page}&per_page=${state.perPage}`;
        apiFetch('/anime/recommendations?page=1&per_page=10')
          .then((rec) => {
            const recList = normalizeList(rec);
            if (state.tab === 'home' && recList.length) renderHero(recList);
          })
          .catch(() => {});
        break;
      }
      case 'latest':
        title = 'Update Terbaru';
        endpoint = `/anime/latest?page=${state.page}&per_page=${state.perPage}`;
        break;
      case 'ongoing':
        title = 'Anime Ongoing';
        endpoint = `/anime/ongoing?page=${state.page}&per_page=${state.perPage}`;
        break;
      case 'popular':
        title = 'Anime Populer';
        endpoint = `/anime/popular?period=${encodeURIComponent(state.popularPeriod)}&page=${state.page}&per_page=${state.perPage}`;
        break;
      case 'completed':
        title = 'Anime Tamat (Completed)';
        endpoint = `/anime/completed?page=${state.page}&per_page=${state.perPage}`;
        break;
      case 'movies':
        title = 'Anime Movie';
        endpoint = `/anime/movies?page=${state.page}&per_page=${state.perPage}`;
        break;
      case 'donghua':
        title = 'Donghua Terbaru';
        endpoint = `/anime/donghua?page=${state.page}&per_page=${state.perPage}`;
        break;
      case 'schedule':
        title = `Jadwal Rilis (${state.scheduleDay.toUpperCase()})`;
        endpoint = `/anime/schedule?day=${encodeURIComponent(state.scheduleDay)}`;
        break;
      case 'search':
        title = `Hasil Pencarian: "${state.searchQuery}"`;
        endpoint = `/anime/search?q=${encodeURIComponent(state.searchQuery)}&page=${state.page}&per_page=${state.perPage}`;
        break;
      default:
        endpoint = `/anime/latest?page=${state.page}&per_page=${state.perPage}`;
    }

    el.sectionTitle.textContent = title;
    const res = await apiFetch(endpoint);
    const list = normalizeList(res);
    renderCards(list);
    renderPagination(list.length >= state.perPage);
  } catch (err) {
    showEmpty(err.message);
    renderPagination(false);
  }
}

function favButtonLabel(active) {
  return active
    ? `${ICONS.heartFilled} Tersimpan di Favorit`
    : `${ICONS.heartOutline} Tambah ke Favorit`;
}

async function openDetail(animeId) {
  if (!animeId) return;
  switchView('detail');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  showDetailSkeleton();

  try {
    const res = await apiFetch(`/anime/detail?id=${encodeURIComponent(animeId)}`);
    const d = res?.data?.anime || res?.data || res;
    const norm = normalizeAnime(d) || { id: animeId, title: animeId, poster: '' };

    const episodesRaw = d.episodes || d.episode_list || d.chapters || [];
    const episodes = Array.isArray(episodesRaw) ? episodesRaw : [];
    const genres = Array.isArray(d.genres) ? d.genres : [];
    const synopsis = d.synopsis || d.description || d.sinopsis || 'Sinopsis belum tersedia.';

    state.currentDetail = {
      id: norm.id || animeId,
      title: norm.title,
      poster: norm.poster,
      score: norm.score,
      type: norm.type,
      status: norm.status,
      episodes,
    };

    const favActive = isFavorite(state.currentDetail.id);

    el.detailView.innerHTML = `
      <div style="margin-bottom:14px;">
        <button class="btn btn-ghost btn-sm" id="backToCatalog">${ICONS.arrowLeft} Kembali ke Katalog</button>
      </div>
      <div class="detail-header">
        <img class="detail-poster" src="${esc(norm.poster)}" alt="${esc(norm.title)}" />
        <div>
          <h1 class="detail-title">${esc(norm.title)}</h1>
          ${d.alternative_title || d.japanese ? `<div class="detail-alt">${esc(d.alternative_title || d.japanese)}</div>` : ''}
          <div class="detail-tags">
            ${genres.map((g) => `<span class="tag">${esc(g.name || g)}</span>`).join('')}
          </div>
          <div class="detail-meta-grid">
            <div class="detail-meta-item"><span>Status</span><strong>${esc(d.status || '-')}</strong></div>
            <div class="detail-meta-item"><span>Tipe</span><strong>${esc(d.type || '-')}</strong></div>
            <div class="detail-meta-item"><span>Skor</span><strong>${esc(d.score || d.rating || '-')}</strong></div>
            <div class="detail-meta-item"><span>Studio</span><strong>${esc(d.studio || d.studios || '-')}</strong></div>
            <div class="detail-meta-item"><span>Total Episode</span><strong>${esc(d.total_episodes || episodes.length || '-')}</strong></div>
            <div class="detail-meta-item"><span>Rilis</span><strong>${esc(d.released || d.aired || d.year || '-')}</strong></div>
          </div>
          <p class="detail-synopsis">${esc(synopsis)}</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            ${episodes.length ? `<button class="btn btn-primary" id="watchFirstBtn">${ICONS.play} Mulai Nonton</button>` : ''}
            <button class="btn btn-ghost" id="toggleFavBtn">${favButtonLabel(favActive)}</button>
          </div>
        </div>
      </div>

      <div class="section-header">
        <h2>Daftar Episode (${episodes.length})</h2>
      </div>
      <div class="episode-grid" id="detailEpGrid">
        ${
          episodes.length
            ? episodes
                .map((ep, idx) => {
                  const epId = ep.id || ep.slug || ep.episode_id || '';
                  const epTitle = ep.title || ep.name || ep.episode || `Episode ${idx + 1}`;
                  return `<button class="ep-btn" data-ep-id="${esc(epId)}" data-ep-title="${esc(epTitle)}">${esc(epTitle)}</button>`;
                })
                .join('')
            : '<div class="empty-state">Daftar episode belum tersedia.</div>'
        }
      </div>
    `;

    document.getElementById('backToCatalog')?.addEventListener('click', () => switchView('catalog'));
    document.getElementById('toggleFavBtn')?.addEventListener('click', (e) => {
      toggleFavorite(state.currentDetail);
      const nowFav = isFavorite(state.currentDetail.id);
      e.currentTarget.innerHTML = favButtonLabel(nowFav);
      if (nowFav) awardXp('favorite');
      if (state.user?.id) {
        fetch('/api/profile', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId: state.user.id, favoritesCount: getFavorites().length }),
        })
          .then((r) => r.json())
          .then((res) => {
            if (res?.success && res.user) {
              state.user = res.user;
              updateNavPill();
            }
          })
          .catch(() => {});
      }
    });

    if (episodes.length) {
      const firstEp = episodes[episodes.length - 1] || episodes[0];
      const firstId = firstEp.id || firstEp.slug || firstEp.episode_id;
      const firstTitle = firstEp.title || firstEp.name || firstEp.episode || 'Episode 1';
      document.getElementById('watchFirstBtn')?.addEventListener('click', () => openWatch(firstId, firstTitle));
    }

    el.detailView.querySelectorAll('[data-ep-id]').forEach((btn) => {
      btn.addEventListener('click', () => openWatch(btn.dataset.epId, btn.dataset.epTitle));
    });
  } catch (err) {
    el.detailView.innerHTML = `
      <button class="btn btn-ghost btn-sm" id="backErrBtn">${ICONS.arrowLeft} Kembali</button>
      <div class="empty-state" style="margin-top:16px;">Gagal memuat detail: ${esc(err.message)}</div>
    `;
    document.getElementById('backErrBtn')?.addEventListener('click', () => switchView('catalog'));
  }
}

function toPlayableUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  if (rawUrl.startsWith('https://anime.omnifylabs.sbs/')) {
    return `/api/stream?url=${encodeURIComponent(rawUrl)}`;
  }
  return rawUrl;
}

function extractStreams(data) {
  const streams = [];
  const pushStream = (label, url, format = '') => {
    const playableUrl = toPlayableUrl(url);
    if (playableUrl && !streams.some((s) => s.url === playableUrl)) {
      streams.push({ label, url: playableUrl, format: String(format || '').toLowerCase() });
    }
  };

  if (!data || typeof data !== 'object') return streams;

  if (typeof data.stream_url === 'string') pushStream('Default', data.stream_url, data.format || '');
  if (typeof data.embed_url === 'string') pushStream('Embed', data.embed_url);
  if (typeof data.iframe === 'string') pushStream('Iframe', data.iframe);

  const arrays = [data.streams, data.servers, data.mirrors, data.sources, data.qualities, data.links];
  for (const arr of arrays) {
    if (!Array.isArray(arr)) continue;
    for (const item of arr) {
      if (typeof item === 'string') {
        pushStream(`Server ${streams.length + 1}`, item);
      } else if (item && typeof item === 'object') {
        const url = item.url || item.src || item.link || item.embed || item.stream_url || item.file;
        const label =
          [item.server || item.name || item.provider, item.quality || item.resolution]
            .filter(Boolean)
            .join(' • ') || `Server ${streams.length + 1}`;
        pushStream(label, url, item.format || item.type || '');
      }
    }
  }

  return streams;
}

function mountPlayer(container, url, format = '') {
  if (state.hlsInstance) {
    state.hlsInstance.destroy();
    state.hlsInstance = null;
  }

  if (!url) {
    container.innerHTML = '<div class="empty-state" style="height:100%;display:grid;place-items:center;">URL stream tidak tersedia.</div>';
    return;
  }

  const isHls = format === 'm3u8' || format === 'hls' || /\.m3u8(\?|$)/i.test(url);
  const isDirectVideo =
    isHls ||
    format === 'mp4' ||
    format === 'webm' ||
    /\.(mp4|webm)(\?|$)/i.test(url) ||
    url.startsWith('/api/stream?');

  if (isDirectVideo) {
    container.innerHTML = '<video id="videoPlayer" controls autoplay playsinline></video>';
    const video = document.getElementById('videoPlayer');
    if (isHls && window.Hls && window.Hls.isSupported()) {
      const hls = new window.Hls();
      hls.loadSource(url);
      hls.attachMedia(video);
      state.hlsInstance = hls;
    } else {
      video.src = url;
    }
  } else {
    container.innerHTML = `<iframe src="${esc(url)}" allowfullscreen allow="autoplay; fullscreen; encrypted-media"></iframe>`;
  }
}

async function openWatch(episodeId, episodeTitle = '') {
  if (!episodeId) return;
  state.currentEpisodeId = episodeId;
  switchView('watch');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  showWatchSkeleton();

  try {
    const res = await apiFetch(`/anime/episode?id=${encodeURIComponent(episodeId)}`);
    const epData = res?.data || res;
    const streams = extractStreams(epData);
    const title = epData.title || episodeTitle || episodeId;

    if (state.currentDetail) {
      addHistory({
        animeId: state.currentDetail.id,
        animeTitle: state.currentDetail.title,
        poster: state.currentDetail.poster,
        episodeId,
        episodeTitle: title,
      });
    }
    awardXp('watch', episodeId);

    const eps = state.currentDetail?.episodes || [];
    const curIdx = eps.findIndex((e) => (e.id || e.slug || e.episode_id) === episodeId);
    const prevEp = curIdx >= 0 && curIdx + 1 < eps.length ? eps[curIdx + 1] : null;
    const nextEp = curIdx > 0 ? eps[curIdx - 1] : null;

    el.watchView.innerHTML = `
      <div style="margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <button class="btn btn-ghost btn-sm" id="backToDetailBtn">${ICONS.arrowLeft} Kembali ke Detail</button>
        <div style="display:flex;gap:8px;">
          ${prevEp ? `<button class="btn btn-ghost btn-sm" id="prevEpBtn">${ICONS.skipPrev} Ep Sebelumnya</button>` : ''}
          ${nextEp ? `<button class="btn btn-primary btn-sm" id="nextEpBtn">Ep Berikutnya ${ICONS.skipNext}</button>` : ''}
        </div>
      </div>

      <div class="watch-layout">
        <div>
          <div class="player-box" id="playerBox"></div>
          <div class="player-controls-bar">
            <div>
              <h2 style="font-size:1.1rem;font-family:'Outfit',sans-serif;text-transform:uppercase;">${esc(title)}</h2>
              <div style="color:var(--text-muted);font-size:0.82rem;margin-top:2px;">
                ${esc(state.currentDetail?.title || '')}
              </div>
            </div>
            <div>
              <div style="font-size:0.78rem;font-weight:700;text-transform:uppercase;color:var(--text-muted);margin-bottom:6px;">Pilih Server / Resolusi:</div>
              <div class="server-list" id="serverList">
                ${
                  streams.length
                    ? streams
                        .map(
                          (s, idx) =>
                            `<button class="chip ${idx === 0 ? 'active' : ''}" data-stream-url="${esc(s.url)}" data-stream-format="${esc(s.format || '')}">${esc(s.label)}</button>`
                        )
                        .join('')
                    : '<span style="color:var(--text-muted);font-size:0.84rem;">Tidak ada server stream ditemukan.</span>'
                }
              </div>
            </div>
          </div>
        </div>

        <aside class="watch-sidebar">
          <h3 style="font-size:1rem;font-family:'Outfit',sans-serif;text-transform:uppercase;">Daftar Episode (${eps.length})</h3>
          <div class="watch-ep-list">
            ${eps
              .map((ep, idx) => {
                const id = ep.id || ep.slug || ep.episode_id;
                const label = ep.title || ep.name || ep.episode || `Episode ${idx + 1}`;
                return `<button class="ep-btn ${id === episodeId ? 'active' : ''}" data-watch-ep="${esc(id)}" data-watch-title="${esc(label)}">${esc(label)}</button>`;
              })
              .join('')}
          </div>
        </aside>
      </div>
    `;

    const playerBox = document.getElementById('playerBox');
    mountPlayer(playerBox, streams[0]?.url || '', streams[0]?.format || '');

    document.getElementById('backToDetailBtn')?.addEventListener('click', () => {
      if (state.currentDetail) openDetail(state.currentDetail.id);
      else switchView('catalog');
    });

    document.getElementById('prevEpBtn')?.addEventListener('click', () => {
      openWatch(prevEp.id || prevEp.slug || prevEp.episode_id, prevEp.title || prevEp.name);
    });

    document.getElementById('nextEpBtn')?.addEventListener('click', () => {
      openWatch(nextEp.id || nextEp.slug || nextEp.episode_id, nextEp.title || nextEp.name);
    });

    el.watchView.querySelectorAll('[data-stream-url]').forEach((btn) => {
      btn.addEventListener('click', () => {
        el.watchView.querySelectorAll('[data-stream-url]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        mountPlayer(playerBox, btn.dataset.streamUrl, btn.dataset.streamFormat || '');
      });
    });

    el.watchView.querySelectorAll('[data-watch-ep]').forEach((btn) => {
      btn.addEventListener('click', () => openWatch(btn.dataset.watchEp, btn.dataset.watchTitle));
    });
  } catch (err) {
    el.watchView.innerHTML = `
      <button class="btn btn-ghost btn-sm" id="backErrWatch">${ICONS.arrowLeft} Kembali</button>
      <div class="empty-state" style="margin-top:16px;">Gagal memuat episode: ${esc(err.message)}</div>
    `;
    document.getElementById('backErrWatch')?.addEventListener('click', () => switchView('detail'));
  }
}

// Search & Suggest
let suggestTimer = null;
el.searchInput.addEventListener('input', () => {
  const q = el.searchInput.value.trim();
  clearTimeout(suggestTimer);
  if (q.length < 2) {
    el.suggestDropdown.classList.add('hidden');
    return;
  }
  suggestTimer = setTimeout(async () => {
    try {
      const res = await apiFetch(`/anime/suggest?q=${encodeURIComponent(q)}`);
      const list = normalizeList(res).map(normalizeAnime).filter(Boolean).slice(0, 8);
      if (!list.length) {
        el.suggestDropdown.classList.add('hidden');
        return;
      }
      el.suggestDropdown.innerHTML = list
        .map(
          (item) => `
          <div class="suggest-item" data-suggest-id="${esc(item.id)}">
            <img src="${esc(item.poster)}" alt="" />
            <div class="suggest-item-info">
              <div class="suggest-item-title">${esc(item.title)}</div>
              <div class="suggest-item-sub">${esc(item.type || item.status || 'Anime')}</div>
            </div>
          </div>
        `
        )
        .join('');
      el.suggestDropdown.classList.remove('hidden');
      el.suggestDropdown.querySelectorAll('[data-suggest-id]').forEach((node) => {
        node.addEventListener('click', () => {
          el.suggestDropdown.classList.add('hidden');
          openDetail(node.dataset.suggestId);
        });
      });
    } catch {
      el.suggestDropdown.classList.add('hidden');
    }
  }, 320);
});

function triggerSearch() {
  const q = el.searchInput.value.trim();
  if (!q) return;
  el.suggestDropdown.classList.add('hidden');
  state.tab = 'search';
  state.searchQuery = q;
  state.page = 1;
  el.navLinks.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));
  loadCatalog();
}

el.searchBtn.addEventListener('click', triggerSearch);
el.searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') triggerSearch();
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-box')) el.suggestDropdown.classList.add('hidden');
});

// Navigation tabs
el.navLinks.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    el.navLinks.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const tab = btn.dataset.tab;
    state.tab = tab;
    state.page = 1;
    if (tab === 'leaderboard') {
      openLeaderboard();
    } else if (tab === 'profile') {
      openProfile();
    } else if (tab === 'music') {
      openMusic();
    } else {
      loadCatalog();
    }
  });
});

el.navProfilePill?.addEventListener('click', () => {
  el.navLinks.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === 'profile'));
  state.tab = 'profile';
  openProfile();
});

el.adminNavBtn?.addEventListener('click', () => {
  el.navLinks.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));
  state.tab = 'admin';
  openAdmin();
});

el.footerAdminBtn?.addEventListener('click', () => {
  el.navLinks.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));
  state.tab = 'admin';
  openAdmin();
});

document.querySelector('.brand').addEventListener('click', (e) => {
  e.preventDefault();
  el.navLinks.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === 'home'));
  state.tab = 'home';
  state.page = 1;
  loadCatalog();
});

// API Key Modal
function openKeyModal() {
  el.apiKeyInput.value = getLocalKey();
  el.apiKeyModal.classList.remove('hidden');
}

function closeKeyModal() {
  el.apiKeyModal.classList.add('hidden');
}

el.apiKeyBtn.addEventListener('click', openKeyModal);
el.bannerOpenKeyModal.addEventListener('click', openKeyModal);
el.closeKeyModal.addEventListener('click', closeKeyModal);
el.modalBackdrop.addEventListener('click', closeKeyModal);

el.apiKeyForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const key = el.apiKeyInput.value.trim();
  if (key) localStorage.setItem(STORAGE_KEY, key);
  closeKeyModal();
  loadCatalog();
});

el.clearKeyBtn.addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(LEGACY_STORAGE_KEY);
  el.apiKeyInput.value = '';
  closeKeyModal();
  loadCatalog();
});

// Leaderboard View
async function openLeaderboard() {
  switchView('leaderboard');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  el.leaderboardView.innerHTML = `
    <div class="section-bar">
      <h2>${ICONS.star} Papan Peringkat VaNime</h2>
    </div>
    <div class="podium-grid">
      ${Array.from({ length: 3 })
        .map(() => '<div class="nb-panel shimmer" style="height:150px;"></div>')
        .join('')}
    </div>
    <div class="lb-table">
      ${Array.from({ length: 5 })
        .map(() => '<div class="nb-panel shimmer" style="height:68px;"></div>')
        .join('')}
    </div>
  `;

  try {
    const res = await fetch('/api/leaderboard?limit=50').then((r) => r.json());
    const list = Array.isArray(res?.leaderboard) ? res.leaderboard : [];
    const top3 = list.slice(0, 3);
    const myId = state.user?.id || '';

    el.leaderboardView.innerHTML = `
      <div class="section-bar">
        <h2>${ICONS.star} Papan Peringkat VaNime</h2>
        <div style="display:flex;gap:8px;align-items:center;">
          <button class="btn btn-ghost btn-sm" id="refreshLbBtn">Refresh</button>
          <button class="btn btn-primary btn-sm" id="goMyProfileBtn">Profil Saya</button>
        </div>
      </div>

      ${
        top3.length
          ? `<div class="podium-grid">
              ${top3
                .map(
                  (u) => `
                  <div class="podium-card podium-${u.position}">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <span class="podium-pos">#${u.position}</span>
                      <span class="role-badge role-${esc(u.role)}">${esc(u.role)}</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:12px;">
                      ${renderAvatarHtml(u.avatar)}
                      <div style="min-width:0;">
                        <div style="font-family:'Outfit',sans-serif;font-weight:900;font-size:1.05rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                          ${esc(u.name)} ${u.id === myId ? '<span class="rank-badge">KAMU</span>' : ''}
                        </div>
                        <div style="font-size:0.78rem;color:var(--text-muted);">${esc(u.rank)}</div>
                      </div>
                    </div>
                    <div style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:800;margin-top:4px;">
                      <span>LV ${u.level}</span>
                      <span style="color:var(--accent);">${u.xp.toLocaleString('id-ID')} XP</span>
                      <span>${u.episodesWatched} Ep</span>
                    </div>
                  </div>`
                )
                .join('')}
            </div>`
          : ''
      }

      <div class="lb-table">
        ${
          list.length
            ? list
                .map(
                  (u) => `
                  <div class="lb-row ${u.id === myId ? 'is-me' : ''}">
                    <div class="lb-pos">#${u.position}</div>
                    ${renderAvatarHtml(u.avatar)}
                    <div style="min-width:0;">
                      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                        <strong style="font-family:'Outfit',sans-serif;font-size:1rem;">${esc(u.name)}</strong>
                        <span class="rank-badge">LV ${u.level} &bull; ${esc(u.rank)}</span>
                        <span class="role-badge role-${esc(u.role)}">${esc(u.role)}</span>
                        ${u.id === myId ? '<span class="role-badge role-admin">KAMU</span>' : ''}
                      </div>
                      <div style="font-size:0.8rem;color:var(--text-muted);margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                        ${esc(u.bio || 'Penikmat anime VaNime')}
                      </div>
                    </div>
                    <div class="lb-stat lb-stat-ep">
                      <strong>${u.episodesWatched}</strong>
                      <span>Episode</span>
                    </div>
                    <div class="lb-stat">
                      <strong style="color:var(--accent);">${u.xp.toLocaleString('id-ID')}</strong>
                      <span>Total XP</span>
                    </div>
                  </div>`
                )
                .join('')
            : '<div class="empty-state">Belum ada data peringkat.</div>'
        }
      </div>
    `;

    document.getElementById('refreshLbBtn')?.addEventListener('click', openLeaderboard);
    document.getElementById('goMyProfileBtn')?.addEventListener('click', () => {
      el.navLinks.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === 'profile'));
      state.tab = 'profile';
      openProfile();
    });
  } catch (err) {
    el.leaderboardView.innerHTML = `<div class="empty-state">Gagal memuat leaderboard: ${esc(err.message)}</div>`;
  }
}

// Profile View
async function openProfile() {
  switchView('profile');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (!state.user) {
    await initUserProfile();
  }

  const u = state.user;
  if (!u) {
    el.profileView.innerHTML = `<div class="empty-state">Gagal memuat profil. Coba muat ulang halaman.</div>`;
    return;
  }

  const history = getHistory().slice(0, 6);
  const favCount = getFavorites().length;
  const presetKeys = Object.keys(AVATAR_SVGS);
  const isCustomAvatar = /^https?:\/\//i.test(u.avatar || '');

  el.profileView.innerHTML = `
    <div class="section-bar">
      <h2>${ICONS.bolt} Profil &amp; Level Saya</h2>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-ghost btn-sm" id="claimDailyBtn">Klaim Bonus Harian (+15 XP)</button>
        <button class="btn btn-primary btn-sm" id="viewLbFromProfile">Lihat Leaderboard</button>
      </div>
    </div>

    <div class="profile-grid">
      <div class="nb-panel nb-panel-accent">
        <div class="profile-header-card">
          ${renderAvatarHtml(u.avatar, 'avatar-lg')}
          <div style="flex:1;min-width:200px;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="font-family:'Outfit',sans-serif;font-size:1.45rem;font-weight:900;">${esc(u.name)}</h3>
              <span class="role-badge role-${esc(u.role)}">${esc(u.role)}</span>
            </div>
            <div style="margin-top:4px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="rank-badge">LV ${u.level} &bull; ${esc(u.rank)}</span>
              <span style="font-size:0.8rem;color:var(--text-muted);">ID: ${esc(u.id)}</span>
            </div>
            <p style="margin-top:8px;font-size:0.88rem;color:var(--text-muted);">${esc(u.bio || '-')}</p>
          </div>
        </div>

        <div style="margin-top:18px;">
          <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:800;margin-bottom:6px;">
            <span>PROGRESS LEVEL ${u.level} &rarr; ${u.level + 1}</span>
            <span style="color:var(--accent);">${u.progressXp} / ${u.neededXp} XP (${u.percent}%)</span>
          </div>
          <div class="xp-bar-wrap">
            <div class="xp-bar-fill" style="width:${u.percent}%"></div>
          </div>
          <div style="font-size:0.76rem;color:var(--text-muted);margin-top:6px;">
            Nonton episode baru = +25 XP &bull; Rewatch = +5 XP &bull; Tambah Favorit = +5 XP &bull; Bonus Harian = +15 XP
          </div>
        </div>

        <div class="profile-stats-grid">
          <div class="stat-box">
            <strong>${u.xp.toLocaleString('id-ID')}</strong>
            <span>Total XP</span>
          </div>
          <div class="stat-box">
            <strong>${u.episodesWatched}</strong>
            <span>Episode Ditonton</span>
          </div>
          <div class="stat-box">
            <strong>${favCount}</strong>
            <span>Anime Favorit</span>
          </div>
        </div>
      </div>

      <div class="nb-panel">
        <h3 style="font-family:'Outfit',sans-serif;font-size:1.1rem;font-weight:900;text-transform:uppercase;margin-bottom:14px;">
          Edit Profil
        </h3>
        <form id="profileEditForm" class="nb-form">
          <div class="nb-field">
            <label for="profNameInput">Nama Profil</label>
            <input type="text" id="profNameInput" maxlength="32" minlength="2" value="${esc(u.name)}" required />
          </div>
          <div class="nb-field">
            <label for="profBioInput">Bio / Status</label>
            <textarea id="profBioInput" rows="2" maxlength="140" placeholder="Tulis bio singkat...">${esc(u.bio || '')}</textarea>
          </div>
          <div class="nb-field">
            <label>Pilih Avatar Ikon</label>
            <div class="avatar-picker" id="avatarPicker">
              ${presetKeys
                .map(
                  (key) => `
                  <button type="button" class="avatar-opt ${!isCustomAvatar && u.avatar === key ? 'active' : ''}" data-avatar-key="${key}" title="${key}">
                    ${AVATAR_SVGS[key]}
                  </button>`
                )
                .join('')}
            </div>
          </div>
          <div class="nb-field">
            <label for="profAvatarUrlInput">Atau URL Foto Avatar (opsional)</label>
            <input type="url" id="profAvatarUrlInput" placeholder="https://..." value="${isCustomAvatar ? esc(u.avatar) : ''}" />
          </div>
          <button type="submit" class="btn btn-primary">Simpan Perubahan Profil</button>
        </form>
      </div>
    </div>

    ${
      history.length
        ? `<div style="margin-top:22px;">
            <div class="section-bar"><h2>Terakhir Ditonton</h2></div>
            <div class="anime-grid">
              ${history
                .map(
                  (h) => `
                  <article class="anime-card" data-hist-id="${esc(h.animeId)}">
                    <div class="card-thumb">
                      <img src="${esc(h.poster)}" alt="${esc(h.animeTitle)}" loading="lazy" />
                      <span class="card-badge-ep">${esc(h.episodeTitle)}</span>
                    </div>
                    <div class="card-body">
                      <h3 class="card-title">${esc(h.animeTitle)}</h3>
                      <div class="card-sub">Lanjutkan nonton</div>
                    </div>
                  </article>`
                )
                .join('')}
            </div>
          </div>`
        : ''
    }
  `;

  let selectedAvatar = u.avatar || 'bolt';
  const urlInput = document.getElementById('profAvatarUrlInput');

  el.profileView.querySelectorAll('[data-avatar-key]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedAvatar = btn.dataset.avatarKey;
      urlInput.value = '';
      el.profileView.querySelectorAll('[data-avatar-key]').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  document.getElementById('profileEditForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('profNameInput').value.trim();
    const bio = document.getElementById('profBioInput').value.trim();
    const customUrl = urlInput.value.trim();
    const avatar = customUrl || selectedAvatar;

    try {
      const res = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: u.id, name, bio, avatar, favoritesCount: favCount }),
      }).then((r) => r.json());
      if (!res?.success) throw new Error(res?.error?.message || 'Gagal menyimpan profil');
      state.user = res.user;
      updateNavPill();
      showToast('Profil berhasil diperbarui!');
      openProfile();
    } catch (err) {
      showToast(err.message);
    }
  });

  document.getElementById('claimDailyBtn')?.addEventListener('click', async () => {
    await awardXp('daily');
    openProfile();
  });

  document.getElementById('viewLbFromProfile')?.addEventListener('click', () => {
    el.navLinks.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === 'leaderboard'));
    state.tab = 'leaderboard';
    openLeaderboard();
  });

  el.profileView.querySelectorAll('[data-hist-id]').forEach((card) => {
    card.addEventListener('click', () => openDetail(card.dataset.histId));
  });
}

// Admin Panel View
async function openAdmin() {
  switchView('admin');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (!state.adminToken) {
    renderAdminLogin();
    return;
  }

  el.adminView.innerHTML = `
    <div class="section-bar"><h2>Admin Panel VaNime</h2></div>
    <div class="admin-stats-grid">
      ${Array.from({ length: 4 })
        .map(() => '<div class="nb-panel shimmer" style="height:86px;"></div>')
        .join('')}
    </div>
    <div class="nb-panel shimmer" style="height:260px;"></div>
  `;

  try {
    const res = await fetch('/api/admin/dashboard', {
      headers: { Authorization: `Bearer ${state.adminToken}` },
    });
    if (res.status === 401) {
      state.adminToken = '';
      localStorage.removeItem(ADMIN_TOKEN_KEY);
      renderAdminLogin('Sesi admin habis, silakan login lagi.');
      return;
    }
    const data = await res.json();
    if (!data?.success) throw new Error(data?.error?.message || 'Gagal memuat dashboard');
    renderAdminDashboard(data);
  } catch (err) {
    el.adminView.innerHTML = `<div class="empty-state">Error Admin: ${esc(err.message)}</div>`;
  }
}

function renderAdminLogin(errMsg = '') {
  el.adminView.innerHTML = `
    <div class="nb-panel nb-panel-accent admin-login-card">
      <div class="section-bar">
        <h2>${AVATAR_SVGS.shield} Login Admin</h2>
      </div>
      ${errMsg ? `<div style="margin-bottom:12px;padding:8px 10px;background:#2a0a0e;border:1.5px solid var(--accent);font-size:0.84rem;font-weight:700;">${esc(errMsg)}</div>` : ''}
      <form id="adminLoginForm" class="nb-form">
        <div class="nb-field">
          <label for="adminUserInput">Username</label>
          <input type="text" id="adminUserInput" placeholder="Masukkan username admin" required autocomplete="username" />
        </div>
        <div class="nb-field">
          <label for="adminPassInput">Password</label>
          <input type="password" id="adminPassInput" placeholder="Masukkan password admin" required autocomplete="current-password" />
        </div>
        <button type="submit" class="btn btn-primary">Masuk ke Panel Admin</button>
      </form>
    </div>
  `;

  document.getElementById('adminLoginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('adminUserInput').value.trim();
    const password = document.getElementById('adminPassInput').value;
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      }).then((r) => r.json());
      if (!res?.success || !res.token) {
        renderAdminLogin(res?.error?.message || 'Login gagal!');
        return;
      }
      state.adminToken = res.token;
      localStorage.setItem(ADMIN_TOKEN_KEY, res.token);
      showToast('Login Admin berhasil!');
      openAdmin();
    } catch (err) {
      renderAdminLogin(err.message);
    }
  });
}

function renderAdminDashboard(data) {
  const { stats, server } = data;
  el.adminView.innerHTML = `
    <div class="section-bar">
      <h2>${AVATAR_SVGS.shield} Admin Control Center</h2>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-ghost btn-sm" id="adminRefreshBtn">Refresh</button>
        <button class="btn btn-primary btn-sm" id="adminLogoutBtn">Logout Admin</button>
      </div>
    </div>

    <div class="admin-stats-grid">
      <div class="stat-box">
        <strong>${stats.totalUsers}</strong>
        <span>Total Member</span>
      </div>
      <div class="stat-box">
        <strong>${stats.totalXp.toLocaleString('id-ID')}</strong>
        <span>Total XP Beredar</span>
      </div>
      <div class="stat-box">
        <strong>${stats.totalEpisodes.toLocaleString('id-ID')}</strong>
        <span>Episode Ditonton</span>
      </div>
      <div class="stat-box">
        <strong>${Math.floor((server?.uptimeSeconds || 0) / 60)}m</strong>
        <span>Server Uptime</span>
      </div>
    </div>

    <div class="profile-grid" style="margin-bottom:18px;">
      <div class="nb-panel">
        <h3 style="font-family:'Outfit',sans-serif;font-size:1rem;font-weight:900;text-transform:uppercase;margin-bottom:10px;">
          Pengumuman Global Banner
        </h3>
        <form id="adminAnnouncementForm" class="nb-form">
          <div class="nb-field">
            <label for="adminAnnInput">Teks Pengumuman (kosongkan untuk sembunyikan)</label>
            <input type="text" id="adminAnnInput" maxlength="240" value="${esc(stats.announcement || '')}" placeholder="Contoh: Maintenance selesai! Selamat nonton di VaNime!" />
          </div>
          <div style="display:flex;gap:8px;">
            <button type="submit" class="btn btn-primary btn-sm">Simpan Pengumuman</button>
            <button type="button" class="btn btn-ghost btn-sm" id="clearAnnBtn">Hapus Banner</button>
          </div>
        </form>
      </div>

      <div class="nb-panel">
        <h3 style="font-family:'Outfit',sans-serif;font-size:1rem;font-weight:900;text-transform:uppercase;margin-bottom:10px;">
          Tambah User Manual
        </h3>
        <form id="adminCreateUserForm" class="nb-form">
          <div class="admin-xp-row">
            <div class="nb-field">
              <label for="newUserName">Nama</label>
              <input type="text" id="newUserName" placeholder="Nama user" required />
            </div>
            <div class="nb-field">
              <label for="newUserXp">XP Awal</label>
              <input type="number" id="newUserXp" value="100" min="0" />
            </div>
            <div class="nb-field">
              <label for="newUserRole">Role</label>
              <select id="newUserRole">
                <option value="user">user</option>
                <option value="vip">vip</option>
                <option value="admin">admin</option>
              </select>
            </div>
          </div>
          <button type="submit" class="btn btn-primary btn-sm">Tambah User</button>
        </form>
      </div>
    </div>

    <div class="nb-panel">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:10px;flex-wrap:wrap;">
        <h3 style="font-family:'Outfit',sans-serif;font-size:1.05rem;font-weight:900;text-transform:uppercase;">
          Manajemen User &amp; Level (${stats.users.length})
        </h3>
        <span style="font-size:0.78rem;color:var(--text-muted);">Edit nama, XP, episode, atau role lalu klik Simpan.</span>
      </div>
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Level / Rank</th>
              <th>XP</th>
              <th>Episode</th>
              <th>Role</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${stats.users
              .map(
                (u) => `
                <tr data-admin-row="${esc(u.id)}">
                  <td>
                    <input type="text" class="adm-name" value="${esc(u.name)}" style="width:150px;" />
                    <div style="font-size:0.72rem;color:var(--text-muted);margin-top:3px;">${esc(u.id)}</div>
                  </td>
                  <td>
                    <span class="rank-badge">LV ${u.level}</span>
                    <div style="font-size:0.74rem;color:var(--text-muted);margin-top:2px;">${esc(u.rank)}</div>
                  </td>
                  <td><input type="number" class="adm-xp" value="${u.xp}" min="0" style="width:90px;" /></td>
                  <td><input type="number" class="adm-ep" value="${u.episodesWatched}" min="0" style="width:70px;" /></td>
                  <td>
                    <select class="adm-role">
                      <option value="user" ${u.role === 'user' ? 'selected' : ''}>user</option>
                      <option value="vip" ${u.role === 'vip' ? 'selected' : ''}>vip</option>
                      <option value="admin" ${u.role === 'admin' ? 'selected' : ''}>admin</option>
                    </select>
                  </td>
                  <td>
                    <div style="display:flex;gap:6px;">
                      <button type="button" class="btn btn-primary btn-sm adm-save-btn" data-id="${esc(u.id)}">Simpan</button>
                      <button type="button" class="btn btn-ghost btn-sm adm-del-btn" data-id="${esc(u.id)}">Hapus</button>
                    </div>
                  </td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  document.getElementById('adminRefreshBtn')?.addEventListener('click', openAdmin);
  document.getElementById('adminLogoutBtn')?.addEventListener('click', async () => {
    await fetch('/api/admin/logout', {
      method: 'POST',
      headers: { Authorization: `Bearer ${state.adminToken}` },
    }).catch(() => {});
    state.adminToken = '';
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    showToast('Logout Admin berhasil.');
    openAdmin();
  });

  document.getElementById('adminAnnouncementForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const announcement = document.getElementById('adminAnnInput').value.trim();
    const res = await fetch('/api/admin/announcement', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${state.adminToken}`,
      },
      body: JSON.stringify({ announcement }),
    }).then((r) => r.json());
    if (res?.success) {
      showToast('Pengumuman diperbarui!');
      loadAnnouncement();
    }
  });

  document.getElementById('clearAnnBtn')?.addEventListener('click', async () => {
    document.getElementById('adminAnnInput').value = '';
    await fetch('/api/admin/announcement', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${state.adminToken}`,
      },
      body: JSON.stringify({ announcement: '' }),
    });
    showToast('Banner pengumuman dihapus.');
    loadAnnouncement();
  });

  document.getElementById('adminCreateUserForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('newUserName').value.trim();
    const xp = Number(document.getElementById('newUserXp').value) || 0;
    const role = document.getElementById('newUserRole').value;
    const res = await fetch('/api/admin/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${state.adminToken}`,
      },
      body: JSON.stringify({ name, xp, role }),
    }).then((r) => r.json());
    if (res?.success) {
      showToast(`User ${res.user.name} ditambahkan!`);
      openAdmin();
    }
  });

  el.adminView.querySelectorAll('.adm-save-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.id;
      const row = el.adminView.querySelector(`[data-admin-row="${CSS.escape(id)}"]`);
      const name = row.querySelector('.adm-name').value.trim();
      const xp = Number(row.querySelector('.adm-xp').value);
      const episodesWatched = Number(row.querySelector('.adm-ep').value);
      const role = row.querySelector('.adm-role').value;

      const res = await fetch(`/api/admin/users/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${state.adminToken}`,
        },
        body: JSON.stringify({ name, xp, episodesWatched, role }),
      }).then((r) => r.json());
      if (res?.success) {
        if (state.user?.id === id) {
          state.user = res.user;
          updateNavPill();
        }
        showToast(`Data ${res.user.name} disimpan!`);
        openAdmin();
      } else {
        showToast(res?.error?.message || 'Gagal menyimpan');
      }
    });
  });

  el.adminView.querySelectorAll('.adm-del-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.id;
      const res = await fetch(`/api/admin/users/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${state.adminToken}` },
      }).then((r) => r.json());
      if (res?.success) {
        showToast('User dihapus.');
        openAdmin();
      }
    });
  });
}

// ==================== SPOTIFY MUSIC PLAYER ====================
const MUSIC_PRESETS = [
  'YOASOBI',
  'Anime OST',
  'Ado',
  'J-Pop Hits',
  'Lofi Anime',
  'Radwimps',
  'LiSA',
  'Phonk',
];

const musicState = {
  query: '',
  results: [],
  queue: [],
  currentIndex: -1,
  currentTrack: null,
  isPlaying: false,
  isLoadingAudio: false,
  isSearching: false,
  repeatMode: false,
  shuffleMode: false,
  activeListTab: 'results', // 'results' | 'favorites' | 'recent'
  error: '',
};

const musicAudio = new Audio();
musicAudio.preload = 'metadata';

function getMusicFavs() {
  try {
    return JSON.parse(localStorage.getItem(MUSIC_FAV_KEY) || '[]');
  } catch {
    return [];
  }
}

function setMusicFavs(list) {
  localStorage.setItem(MUSIC_FAV_KEY, JSON.stringify(list.slice(0, 60)));
}

function isMusicFav(trackId) {
  return getMusicFavs().some((t) => t.id === trackId);
}

function toggleMusicFav(track) {
  if (!track?.id) return;
  const favs = getMusicFavs();
  const idx = favs.findIndex((t) => t.id === track.id);
  if (idx >= 0) {
    favs.splice(idx, 1);
    showToast('Dihapus dari Lagu Favorit');
  } else {
    favs.unshift(track);
    showToast('Ditambahkan ke Lagu Favorit!');
  }
  setMusicFavs(favs);
  renderMusicView();
  renderMiniMusicBar();
}

function getMusicRecent() {
  try {
    return JSON.parse(localStorage.getItem(MUSIC_REC_KEY) || '[]');
  } catch {
    return [];
  }
}

function pushMusicRecent(track) {
  if (!track?.id) return;
  const rec = getMusicRecent().filter((t) => t.id !== track.id);
  rec.unshift(track);
  localStorage.setItem(MUSIC_REC_KEY, JSON.stringify(rec.slice(0, 30)));
}

function formatAudioTime(sec) {
  const s = Math.floor(Number(sec) || 0);
  if (!Number.isFinite(s) || s < 0) return '0:00';
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

function buildStreamUrl(track, download = false) {
  const params = new URLSearchParams({
    url: track.url || `https://open.spotify.com/track/${track.id}`,
    title: track.name || '',
    artist: track.artistsText || '',
  });
  if (download) params.set('download', '1');
  return `/api/music/stream?${params.toString()}`;
}

function updateMiniMusicVisibility(viewName) {
  if (!el.miniMusicBar) return;
  const show = Boolean(musicState.currentTrack) && viewName !== 'music';
  el.miniMusicBar.classList.toggle('hidden', !show);
  if (show) renderMiniMusicBar();
}

function renderMiniMusicBar() {
  if (!el.miniMusicBar) return;
  const t = musicState.currentTrack;
  if (!t || state.tab === 'music') {
    el.miniMusicBar.classList.add('hidden');
    return;
  }
  el.miniMusicBar.classList.remove('hidden');
  el.miniMusicBar.innerHTML = `
    <div class="mini-music-left" id="miniMusicOpen">
      ${t.cover ? `<img class="mini-music-cover" src="${esc(t.cover)}" alt="${esc(t.name)}" />` : `<div class="mini-music-cover mini-music-placeholder">${ICONS.music}</div>`}
      <div class="mini-music-meta">
        <strong>${esc(t.name)}</strong>
        <span>${esc(t.artistsText || '-')}</span>
      </div>
    </div>
    <div class="mini-music-controls">
      <button type="button" class="icon-btn" id="miniPrevBtn" title="Sebelumnya">${ICONS.skipPrev}</button>
      <button type="button" class="btn btn-primary btn-sm" id="miniPlayBtn" title="${musicState.isPlaying ? 'Jeda' : 'Putar'}">
        ${musicState.isLoadingAudio ? '<span class="mini-spinner"></span>' : musicState.isPlaying ? ICONS.pause : ICONS.play}
      </button>
      <button type="button" class="icon-btn" id="miniNextBtn" title="Berikutnya">${ICONS.skipNext}</button>
    </div>
  `;

  document.getElementById('miniMusicOpen')?.addEventListener('click', () => {
    el.navLinks.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === 'music'));
    state.tab = 'music';
    openMusic();
  });
  document.getElementById('miniPlayBtn')?.addEventListener('click', toggleMusicPlay);
  document.getElementById('miniPrevBtn')?.addEventListener('click', playPrevMusic);
  document.getElementById('miniNextBtn')?.addEventListener('click', playNextMusic);
}

function updateMusicProgressUi() {
  const cur = musicAudio.currentTime || 0;
  const dur = Number.isFinite(musicAudio.duration) ? musicAudio.duration : 0;
  const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;

  const curEl = document.getElementById('musicCurTime');
  const durEl = document.getElementById('musicDurTime');
  const rangeEl = document.getElementById('musicSeekRange');
  if (curEl) curEl.textContent = formatAudioTime(cur);
  if (durEl) durEl.textContent = dur > 0 ? formatAudioTime(dur) : musicState.currentTrack?.durationText || '0:00';
  if (rangeEl && !rangeEl.dataset.dragging) {
    rangeEl.value = String(pct);
    rangeEl.style.setProperty('--seek-pct', `${pct}%`);
  }
}

musicAudio.addEventListener('timeupdate', updateMusicProgressUi);
musicAudio.addEventListener('loadedmetadata', updateMusicProgressUi);
musicAudio.addEventListener('play', () => {
  musicState.isPlaying = true;
  musicState.isLoadingAudio = false;
  if (state.tab === 'music') renderMusicView();
  renderMiniMusicBar();
});
musicAudio.addEventListener('pause', () => {
  musicState.isPlaying = false;
  if (state.tab === 'music') renderMusicView();
  renderMiniMusicBar();
});
musicAudio.addEventListener('waiting', () => {
  musicState.isLoadingAudio = true;
  if (state.tab === 'music') renderMusicView();
});
musicAudio.addEventListener('canplay', () => {
  musicState.isLoadingAudio = false;
  if (state.tab === 'music') renderMusicView();
});
musicAudio.addEventListener('ended', () => {
  if (musicState.repeatMode && musicState.currentTrack) {
    musicAudio.currentTime = 0;
    musicAudio.play().catch(() => {});
    return;
  }
  playNextMusic();
});
musicAudio.addEventListener('error', () => {
  musicState.isPlaying = false;
  musicState.isLoadingAudio = false;
  showToast('Gagal memutar lagu ini. Coba pilih lagu lain ya!');
  if (state.tab === 'music') renderMusicView();
  renderMiniMusicBar();
});

async function playMusicTrack(track, queueList = null, index = -1) {
  if (!track?.url && !track?.id) return;
  if (Array.isArray(queueList) && queueList.length) {
    musicState.queue = queueList;
    musicState.currentIndex = index >= 0 ? index : queueList.findIndex((x) => x.id === track.id);
  }
  musicState.currentTrack = track;
  musicState.isLoadingAudio = true;
  musicState.isPlaying = false;
  pushMusicRecent(track);

  if (state.tab === 'music') renderMusicView();
  renderMiniMusicBar();

  const streamUrl = buildStreamUrl(track, false);
  musicAudio.src = streamUrl;
  musicAudio.load();
  try {
    await musicAudio.play();
  } catch (err) {
    musicState.isLoadingAudio = false;
    if (err?.name !== 'AbortError') {
      showToast('Klik Play untuk memulai audio.');
    }
    if (state.tab === 'music') renderMusicView();
  }
}

function toggleMusicPlay() {
  if (!musicState.currentTrack) return;
  if (musicAudio.paused) {
    musicAudio.play().catch(() => {});
  } else {
    musicAudio.pause();
  }
}

function playNextMusic() {
  const q = musicState.queue;
  if (!q.length) return;
  let nextIdx = musicState.currentIndex + 1;
  if (musicState.shuffleMode && q.length > 1) {
    do {
      nextIdx = Math.floor(Math.random() * q.length);
    } while (nextIdx === musicState.currentIndex);
  } else if (nextIdx >= q.length) {
    nextIdx = 0;
  }
  playMusicTrack(q[nextIdx], q, nextIdx);
}

function playPrevMusic() {
  const q = musicState.queue;
  if (!q.length) return;
  if (musicAudio.currentTime > 3) {
    musicAudio.currentTime = 0;
    return;
  }
  let prevIdx = musicState.currentIndex - 1;
  if (prevIdx < 0) prevIdx = q.length - 1;
  playMusicTrack(q[prevIdx], q, prevIdx);
}

async function searchMusicTracks(query) {
  const q = String(query || '').trim();
  if (!q) return;
  musicState.query = q;
  musicState.isSearching = true;
  musicState.error = '';
  musicState.activeListTab = 'results';
  renderMusicView();

  try {
    const res = await fetch(`/api/music/search?q=${encodeURIComponent(q)}&limit=12`).then((r) => r.json());
    if (!res?.success || !Array.isArray(res.items)) {
      throw new Error(res?.error || 'Pencarian Spotify gagal.');
    }
    musicState.results = res.items;
    if (!musicState.queue.length) {
      musicState.queue = res.items;
    }
  } catch (err) {
    musicState.results = [];
    musicState.error = err?.message || 'Gagal mencari lagu di Spotify.';
  } finally {
    musicState.isSearching = false;
    if (state.tab === 'music') renderMusicView();
  }
}

function renderMusicSkeleton() {
  return Array.from({ length: 6 }, () => `
    <div class="music-track-item music-skeleton">
      <div class="skeleton-block music-skel-cover"></div>
      <div class="music-skel-lines">
        <div class="skeleton-block skeleton-line"></div>
        <div class="skeleton-block skeleton-line short"></div>
      </div>
      <div class="skeleton-block music-skel-btn"></div>
    </div>
  `).join('');
}

function renderMusicView() {
  if (!el.musicView) return;
  const t = musicState.currentTrack;
  const activeList =
    musicState.activeListTab === 'favorites'
      ? getMusicFavs()
      : musicState.activeListTab === 'recent'
        ? getMusicRecent()
        : musicState.results;

  const curTime = musicAudio.currentTime || 0;
  const durTime = Number.isFinite(musicAudio.duration) ? musicAudio.duration : 0;
  const seekPct = durTime > 0 ? Math.min(100, (curTime / durTime) * 100) : 0;

  el.musicView.innerHTML = `
    <div class="music-shell">
      <div class="music-header-card">
        <div class="music-header-top">
          <div>
            <span class="music-badge">${ICONS.music} SPOTIFY SCRAPER</span>
            <h1>VaNime <span>Music</span></h1>
            <p class="music-subtitle">Cari lagu, anime OST, atau tempel link Spotify untuk langsung didengarkan &amp; diunduh.</p>
          </div>
        </div>
        <form id="musicSearchForm" class="music-search-form">
          <input
            type="search"
            id="musicSearchInput"
            value="${esc(musicState.query)}"
            placeholder="Cari judul lagu, artis, atau paste link open.spotify.com/track/..."
            autocomplete="off"
          />
          <button type="submit" class="btn btn-primary">
            ${ICONS.search} <span>Cari Lagu</span>
          </button>
        </form>
        <div class="music-presets">
          ${MUSIC_PRESETS.map(
            (p) => `<button type="button" class="music-preset-chip ${musicState.query === p ? 'active' : ''}" data-preset="${esc(p)}">${esc(p)}</button>`
          ).join('')}
        </div>
      </div>

      <div class="music-layout">
        <div class="music-player-card">
          <div class="music-player-head">
            <span>NOW PLAYING</span>
            ${musicState.isPlaying ? `<span class="music-eq"><i></i><i></i><i></i><i></i></span>` : `<span class="music-idle-tag">${musicState.isLoadingAudio ? 'MEMUAT AUDIO...' : 'SIAP'}</span>`}
          </div>

          ${
            t
              ? `
            <div class="music-now-body">
              <div class="music-cover-wrap ${musicState.isPlaying ? 'playing' : ''}">
                ${t.cover ? `<img src="${esc(t.cover)}" alt="${esc(t.name)}" />` : `<div class="music-cover-fallback">${ICONS.music}</div>`}
              </div>
              <div class="music-now-info">
                <h2>${esc(t.name)}</h2>
                <p class="music-now-artist">${esc(t.artistsText || '-')}</p>
                ${t.album ? `<p class="music-now-album">${esc(t.album)}</p>` : ''}
              </div>

              <div class="music-progress-wrap">
                <input
                  type="range"
                  id="musicSeekRange"
                  class="music-seek"
                  min="0"
                  max="100"
                  step="0.2"
                  value="${seekPct}"
                  style="--seek-pct: ${seekPct}%"
                />
                <div class="music-time-row">
                  <span id="musicCurTime">${formatAudioTime(curTime)}</span>
                  <span id="musicDurTime">${durTime > 0 ? formatAudioTime(durTime) : esc(t.durationText || '0:00')}</span>
                </div>
              </div>

              <div class="music-controls">
                <button type="button" class="icon-btn ${musicState.shuffleMode ? 'active-ctrl' : ''}" id="musicShuffleBtn" title="Acak">${ICONS.shuffle}</button>
                <button type="button" class="icon-btn" id="musicPrevBtn" title="Sebelumnya">${ICONS.skipPrev}</button>
                <button type="button" class="btn btn-primary music-play-main" id="musicPlayBtn">
                  ${musicState.isLoadingAudio ? '<span class="mini-spinner"></span>' : musicState.isPlaying ? ICONS.pause : ICONS.play}
                </button>
                <button type="button" class="icon-btn" id="musicNextBtn" title="Berikutnya">${ICONS.skipNext}</button>
                <button type="button" class="icon-btn ${musicState.repeatMode ? 'active-ctrl' : ''}" id="musicRepeatBtn" title="Ulangi">${ICONS.repeat}</button>
              </div>

              <div class="music-extra-actions">
                <button type="button" class="btn btn-ghost btn-sm ${isMusicFav(t.id) ? 'fav-active' : ''}" id="musicFavNowBtn">
                  ${isMusicFav(t.id) ? ICONS.heartFilled : ICONS.heartOutline}
                  <span>${isMusicFav(t.id) ? 'Favorit' : 'Simpan'}</span>
                </button>
                <a class="btn btn-ghost btn-sm" href="${esc(buildStreamUrl(t, true))}" download>
                  ${ICONS.download} <span>Unduh MP3</span>
                </a>
              </div>
            </div>
          `
              : `
            <div class="music-empty-player">
              <div class="music-cover-fallback">${ICONS.music}</div>
              <h3>Belum Ada Lagu Diputar</h3>
              <p>Pilih salah satu preset di atas atau ketik judul lagu favoritmu untuk memutar musik.</p>
            </div>
          `
          }
        </div>

        <div class="music-list-card">
          <div class="music-list-tabs">
            <button type="button" class="music-tab-btn ${musicState.activeListTab === 'results' ? 'active' : ''}" data-mtab="results">
              Hasil (${musicState.results.length})
            </button>
            <button type="button" class="music-tab-btn ${musicState.activeListTab === 'favorites' ? 'active' : ''}" data-mtab="favorites">
              Favorit (${getMusicFavs().length})
            </button>
            <button type="button" class="music-tab-btn ${musicState.activeListTab === 'recent' ? 'active' : ''}" data-mtab="recent">
              Riwayat (${getMusicRecent().length})
            </button>
          </div>

          <div class="music-track-list">
            ${
              musicState.isSearching
                ? renderMusicSkeleton()
                : musicState.error && musicState.activeListTab === 'results'
                  ? `<div class="empty-state">${esc(musicState.error)}</div>`
                  : activeList.length === 0
                    ? `<div class="empty-state">Belum ada lagu di daftar ini.</div>`
                    : activeList
                        .map((item, idx) => {
                          const isCurrent = t?.id === item.id;
                          return `
                            <div class="music-track-item ${isCurrent ? 'playing' : ''}" data-track-idx="${idx}">
                              <div class="music-track-left">
                                ${item.cover ? `<img class="music-track-cover" src="${esc(item.cover)}" alt="${esc(item.name)}" loading="lazy" />` : `<div class="music-track-cover music-track-ph">${ICONS.music}</div>`}
                                <div class="music-track-meta">
                                  <strong>${esc(item.name)}</strong>
                                  <span>${esc(item.artistsText || '-')}${item.durationText && item.durationText !== '-' ? ` • ${esc(item.durationText)}` : ''}</span>
                                </div>
                              </div>
                              <div class="music-track-actions">
                                <button type="button" class="icon-btn music-fav-btn ${isMusicFav(item.id) ? 'fav-active' : ''}" data-fav-idx="${idx}" title="Favorit">
                                  ${isMusicFav(item.id) ? ICONS.heartFilled : ICONS.heartOutline}
                                </button>
                                <button type="button" class="btn btn-primary btn-sm music-play-item" data-play-idx="${idx}">
                                  ${isCurrent && musicState.isPlaying ? ICONS.pause : ICONS.play}
                                </button>
                              </div>
                            </div>
                          `;
                        })
                        .join('')
            }
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById('musicSearchForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = document.getElementById('musicSearchInput')?.value || '';
    searchMusicTracks(val);
  });

  el.musicView.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      searchMusicTracks(btn.dataset.preset);
    });
  });

  el.musicView.querySelectorAll('[data-mtab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      musicState.activeListTab = btn.dataset.mtab;
      renderMusicView();
    });
  });

  document.getElementById('musicPlayBtn')?.addEventListener('click', toggleMusicPlay);
  document.getElementById('musicPrevBtn')?.addEventListener('click', playPrevMusic);
  document.getElementById('musicNextBtn')?.addEventListener('click', playNextMusic);
  document.getElementById('musicShuffleBtn')?.addEventListener('click', () => {
    musicState.shuffleMode = !musicState.shuffleMode;
    renderMusicView();
  });
  document.getElementById('musicRepeatBtn')?.addEventListener('click', () => {
    musicState.repeatMode = !musicState.repeatMode;
    renderMusicView();
  });
  document.getElementById('musicFavNowBtn')?.addEventListener('click', () => toggleMusicFav(t));

  const seekEl = document.getElementById('musicSeekRange');
  if (seekEl) {
    seekEl.addEventListener('input', () => {
      seekEl.dataset.dragging = '1';
      seekEl.style.setProperty('--seek-pct', `${seekEl.value}%`);
    });
    seekEl.addEventListener('change', () => {
      delete seekEl.dataset.dragging;
      const dur = Number.isFinite(musicAudio.duration) ? musicAudio.duration : 0;
      if (dur > 0) {
        musicAudio.currentTime = (Number(seekEl.value) / 100) * dur;
      }
    });
  }

  el.musicView.querySelectorAll('[data-play-idx]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(btn.dataset.playIdx);
      const track = activeList[idx];
      if (!track) return;
      if (musicState.currentTrack?.id === track.id) {
        toggleMusicPlay();
      } else {
        playMusicTrack(track, activeList, idx);
      }
    });
  });

  el.musicView.querySelectorAll('[data-fav-idx]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(btn.dataset.favIdx);
      const track = activeList[idx];
      if (track) toggleMusicFav(track);
    });
  });

  el.musicView.querySelectorAll('.music-track-item[data-track-idx]').forEach((row) => {
    row.addEventListener('click', () => {
      const idx = Number(row.dataset.trackIdx);
      const track = activeList[idx];
      if (!track) return;
      if (musicState.currentTrack?.id === track.id) {
        toggleMusicPlay();
      } else {
        playMusicTrack(track, activeList, idx);
      }
    });
  });
}

function openMusic() {
  switchView('music');
  renderMusicView();
  if (!musicState.results.length && !musicState.isSearching && !musicState.query) {
    searchMusicTracks('YOASOBI');
  }
}

// Boot
async function init() {
  try {
    const health = await fetch('/api/health').then((r) => r.json());
    state.hasServerKey = Boolean(health?.hasServerKey);
    if (!state.hasServerKey && !getLocalKey()) {
      updateKeyBanner(true);
    }
  } catch {
    // ignore
  }
  await Promise.all([initUserProfile(), loadAnnouncement()]);
  if (window.location.hash === '#music') {
    el.navLinks.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === 'music'));
    state.tab = 'music';
    openMusic();
  } else {
    loadCatalog();
  }
}

init();
