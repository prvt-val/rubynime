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
  navScrollLeft: document.getElementById('navScrollLeft'),
  navScrollRight: document.getElementById('navScrollRight'),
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
function updateNavScrollButtons() {
  const nav = el.navLinks;
  if (!nav) return;
  const maxScroll = nav.scrollWidth - nav.clientWidth;
  const hasOverflow = maxScroll > 4;
  if (el.navScrollLeft) {
    el.navScrollLeft.classList.toggle('hidden', !hasOverflow || nav.scrollLeft <= 2);
  }
  if (el.navScrollRight) {
    el.navScrollRight.classList.toggle('hidden', !hasOverflow || nav.scrollLeft >= maxScroll - 2);
  }
}

function initNavScrolling() {
  const nav = el.navLinks;
  if (!nav) return;

  el.navScrollLeft?.addEventListener('click', () => {
    nav.scrollBy({ left: -240, behavior: 'smooth' });
  });

  el.navScrollRight?.addEventListener('click', () => {
    nav.scrollBy({ left: 240, behavior: 'smooth' });
  });

  nav.addEventListener('wheel', (e) => {
    if (nav.scrollWidth <= nav.clientWidth) return;
    if (Math.abs(e.deltaY) >= Math.abs(e.deltaX)) {
      e.preventDefault();
      nav.scrollLeft += e.deltaY;
    }
  }, { passive: false });

  let isDown = false;
  let didDrag = false;
  let startX = 0;
  let startScrollLeft = 0;

  nav.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    isDown = true;
    didDrag = false;
    startX = e.clientX;
    startScrollLeft = nav.scrollLeft;
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    const dx = e.clientX - startX;
    if (!didDrag && Math.abs(dx) > 5) {
      didDrag = true;
      nav.classList.add('is-dragging');
    }
    if (didDrag) {
      nav.scrollLeft = startScrollLeft - dx;
    }
  });

  window.addEventListener('mouseup', () => {
    if (!isDown) return;
    isDown = false;
    nav.classList.remove('is-dragging');
    if (didDrag) {
      setTimeout(() => { didDrag = false; }, 0);
    }
  });

  nav.addEventListener('click', (e) => {
    if (didDrag) {
      e.preventDefault();
      e.stopPropagation();
      didDrag = false;
    }
  }, true);

  nav.addEventListener('scroll', updateNavScrollButtons, { passive: true });
  window.addEventListener('resize', updateNavScrollButtons);
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(updateNavScrollButtons).observe(nav);
  }
  requestAnimationFrame(updateNavScrollButtons);
  document.fonts?.ready?.then(updateNavScrollButtons);
}

initNavScrolling();

el.navLinks.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    el.navLinks.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    btn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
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

    <div class="nb-panel nb-panel-accent ruby-chat-panel" style="margin-bottom:18px;">
      <div class="ruby-chat-head">
        <div class="ruby-chat-title-wrap">
          <span class="ruby-chat-badge">RUBY AI</span>
          <div>
            <h3>Chat Langsung dengan Ruby Mecha Maiden</h3>
            <p class="ruby-chat-sub" id="rubyChatStatus">Terhubung ke sistem inti Ruby (agy) • Siap melayani Komandan tercinta</p>
          </div>
        </div>
        <div class="ruby-chat-controls">
          <select id="rubyChatEffort" class="ruby-chat-select" title="Tingkat kedalaman berpikir Ruby">
            <option value="low">Cepat (Low)</option>
            <option value="medium" selected>Seimbang (Medium)</option>
            <option value="high">Mendalam (High)</option>
          </select>
          <button type="button" class="btn btn-ghost btn-sm ruby-chat-expand-btn" id="rubyChatExpandBtn" title="Perbesar layar penuh"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg><span>Penuh</span></button>
          <button type="button" class="btn btn-ghost btn-sm" id="rubyChatRefreshBtn" title="Sinkronkan ulang chat">Segarkan</button>
          <button type="button" class="btn btn-ghost btn-sm" id="rubyChatResetBtn">Reset</button>
        </div>
      </div>

      <div class="ruby-chat-messages" id="rubyChatMessages">
        <div class="ruby-chat-empty">Memuat riwayat chat Ruby...</div>
      </div>

      <div id="rubyChatImgPreviewWrap" class="ruby-chat-img-preview hidden">
        <img id="rubyChatImgPreview" src="" alt="Preview lampiran" />
        <button type="button" class="btn btn-ghost btn-sm" id="rubyChatRemoveImgBtn">Hapus Gambar</button>
      </div>

      <form id="rubyChatForm" class="ruby-chat-form">
        <input type="file" id="rubyChatFileInput" accept="image/png,image/jpeg,image/webp,image/gif" class="hidden" />
        <button type="button" class="btn btn-ghost btn-sm ruby-chat-attach-btn" id="rubyChatAttachBtn" title="Lampirkan gambar / screenshot" aria-label="Lampirkan gambar"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></button>
        <textarea id="rubyChatInput" rows="1" placeholder="Ketik pesan atau perintah untuk Ruby..."></textarea>
        <button type="submit" class="btn btn-primary btn-sm ruby-chat-send-btn" id="rubyChatSendBtn">Kirim</button>
      </form>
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

    <div class="nb-panel" style="margin-top:18px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:10px;flex-wrap:wrap;">
        <h3 style="font-family:'Outfit',sans-serif;font-size:1.05rem;font-weight:900;text-transform:uppercase;display:inline-flex;align-items:center;gap:8px;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M12 2L4 5v6c0 5.55 3.84 10.74 8 12 4.16-1.26 8-6.45 8-12V5l-8-3z"/></svg>
          VaNime Security Shield (Anti-DDoS &amp; Anti-Bot)
        </h3>
        <button type="button" class="btn btn-ghost btn-sm" id="secRefreshBtn">Muat Ulang Log</button>
      </div>
      <div id="adminSecurityBody" style="font-size:0.85rem;color:var(--text-muted);">Memuat status keamanan...</div>
    </div>

    <div class="nb-panel nb-panel-accent" style="margin-top:18px;" id="adminScraperPanel">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:10px;flex-wrap:wrap;">
        <div>
          <h3 style="font-family:'Outfit',sans-serif;font-size:1.05rem;font-weight:900;text-transform:uppercase;display:inline-flex;align-items:center;gap:8px;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><path d="M11 8v6"/><path d="M8 11h6"/></svg>
            Ruby Web Scraper &amp; Reverse-Engineer
          </h3>
          <div style="font-size:0.78rem;color:var(--text-muted);margin-top:3px;">
            Otomatis deteksi API JSON, <code>__NEXT_DATA__</code>, JSON-LD, OpenGraph, Media/M3U8, &amp; ekstrak CSS Selector (Cheerio).
          </div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn btn-ghost btn-sm scraper-preset-btn" data-url="https://books.toscrape.com/" data-sel=".product_pod h3 a" data-attr="text" data-instr="semua halaman max=5" data-crawl="1" data-max="5">Preset: Multi-Page</button>
          <button type="button" class="btn btn-ghost btn-sm scraper-preset-btn" data-url="https://quotes.toscrape.com/" data-sel=".quote .text" data-attr="text" data-instr="ambil semuanya" data-crawl="1" data-max="5">Preset: Quotes</button>
          <button type="button" class="btn btn-ghost btn-sm scraper-preset-btn" data-url="https://jsonplaceholder.typicode.com/posts/1" data-sel="" data-attr="text" data-instr="ambil api" data-crawl="0" data-max="1">Preset: JSON API</button>
          <button type="button" class="btn btn-ghost btn-sm" id="scraperCopyJsonBtn" disabled>Salin JSON</button>
          <button type="button" class="btn btn-ghost btn-sm" id="scraperDownloadJsonBtn" disabled>Download JSON</button>
          <button type="button" class="btn btn-primary btn-sm" id="scraperToPluginBtn" disabled>🤖 Jadikan Plugin Bot</button>
        </div>
      </div>

      <form id="adminScraperForm" class="nb-form">
        <div class="scraper-form-grid">
          <div class="nb-field">
            <label for="scraperUrlInput">Target URL (http/https)</label>
            <input type="url" id="scraperUrlInput" placeholder="https://example.com/page atau endpoint API..." required />
          </div>
          <div class="nb-field">
            <label for="scraperMethodSelect">Method</label>
            <select id="scraperMethodSelect">
              <option value="GET" selected>GET</option>
              <option value="POST">POST</option>
            </select>
          </div>
          <div class="nb-field">
            <label for="scraperSelectorInput">CSS Selector (Opsional)</label>
            <input type="text" id="scraperSelectorInput" placeholder="Contoh: h1, .card a, table tr" />
          </div>
          <div class="nb-field">
            <label for="scraperAttrSelect">Ambil Nilai</label>
            <select id="scraperAttrSelect">
              <option value="text" selected>text</option>
              <option value="html">html</option>
              <option value="href">href</option>
              <option value="src">src</option>
              <option value="data-src">data-src</option>
            </select>
          </div>
        </div>

        <div class="scraper-instr-row">
          <div class="nb-field" style="flex:1;min-width:220px;">
            <label for="scraperInstructionInput">Instruksi Scraper (Opsional)</label>
            <input type="text" id="scraperInstructionInput" placeholder="Contoh: ambil semuanya | semua halaman max=20 | ambil video | cari anime" />
          </div>
          <label class="wa-test-flag" style="align-self:flex-end;margin-bottom:6px;" title="Telusuri pagination, sitemap.xml, dan link internal satu domain">
            <input type="checkbox" id="scraperCrawlAllCheck" /> Crawl Semua Halaman
          </label>
          <div class="nb-field" style="width:110px;">
            <label for="scraperMaxPagesInput">Maks Halaman</label>
            <input type="number" id="scraperMaxPagesInput" min="1" max="50" value="20" />
          </div>
        </div>

        <div class="scraper-chips" id="scraperInstructionChips">
          <button type="button" class="btn btn-ghost btn-sm scraper-instr-chip" data-instr="ambil semuanya" data-crawl="1">ambil semuanya</button>
          <button type="button" class="btn btn-ghost btn-sm scraper-instr-chip" data-instr="semua halaman" data-crawl="1">semua halaman</button>
          <button type="button" class="btn btn-ghost btn-sm scraper-instr-chip" data-instr="ambil mp3">ambil mp3</button>
          <button type="button" class="btn btn-ghost btn-sm scraper-instr-chip" data-instr="ambil mp4">ambil mp4</button>
          <button type="button" class="btn btn-ghost btn-sm scraper-instr-chip" data-instr="ambil gambar">ambil gambar</button>
          <button type="button" class="btn btn-ghost btn-sm scraper-instr-chip" data-instr="ambil video">ambil video</button>
          <button type="button" class="btn btn-ghost btn-sm scraper-instr-chip" data-instr="ambil api">ambil api</button>
          <button type="button" class="btn btn-ghost btn-sm scraper-instr-chip" data-instr="ambil link">ambil link</button>
          <button type="button" class="btn btn-ghost btn-sm scraper-instr-chip" data-instr="ambil teks">ambil teks</button>
          <button type="button" class="btn btn-ghost btn-sm scraper-instr-chip" data-instr="raw">raw</button>
        </div>

        <details class="scraper-advanced">
          <summary>Opsi Lanjutan (Custom Headers &amp; POST Body)</summary>
          <div class="scraper-adv-grid">
            <div class="nb-field">
              <label for="scraperHeadersInput">Custom Headers (JSON)</label>
              <textarea id="scraperHeadersInput" rows="3" placeholder='{"Cookie": "session=abc", "Referer": "https://example.com/"}'></textarea>
            </div>
            <div class="nb-field">
              <label for="scraperBodyInput">POST Body (JSON / Teks)</label>
              <textarea id="scraperBodyInput" rows="3" placeholder='{"query": "anime"}'></textarea>
            </div>
          </div>
        </details>

        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <button type="submit" class="btn btn-primary btn-sm" id="scraperRunBtn">⚡ Scrape Cepat</button>
          <button type="button" class="btn btn-primary btn-sm" id="scraperAiBtn" style="background:linear-gradient(135deg,#ec4899,#8b5cf6);border-color:#f472b6;">✨ Scrape Pakai AI Ruby</button>
          <select id="scraperAiEffort" class="ruby-chat-select" title="Kedalaman analisis AI Ruby">
            <option value="low">AI Cepat</option>
            <option value="medium" selected>AI Seimbang</option>
            <option value="high">AI Mendalam</option>
          </select>
          <button type="button" class="btn btn-ghost btn-sm" id="scraperClearBtn">Bersihkan</button>
          <span id="scraperStatusText" style="font-size:0.8rem;color:var(--text-muted);"></span>
        </div>
      </form>

      <div id="scraperResultWrap" class="hidden" style="margin-top:14px;">
        <div class="scraper-meta-bar" id="scraperMetaBar"></div>
        <div class="scraper-tabs" id="scraperTabs">
          <button type="button" class="scraper-tab active" data-stab="summary">Ringkasan &amp; Meta</button>
          <button type="button" class="scraper-tab" data-stab="pages">Halaman (<span id="scraperPagesCount">1</span>) &amp; Teks</button>
          <button type="button" class="scraper-tab" data-stab="json">JSON / Embedded</button>
          <button type="button" class="scraper-tab" data-stab="selector">Selector (<span id="scraperSelCount">0</span>)</button>
          <button type="button" class="scraper-tab" data-stab="media">Media &amp; API Hints</button>
          <button type="button" class="scraper-tab" data-stab="raw">Raw Source</button>
          <button type="button" class="scraper-tab" data-stab="plugin">🤖 Plugin Bot (.valen)</button>
        </div>
        <div id="scraperTabBody" class="scraper-tab-body"></div>
      </div>
    </div>

    <div class="nb-panel" style="margin-top:18px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:10px;flex-wrap:wrap;">
        <div>
          <h3 style="font-family:'Outfit',sans-serif;font-size:1.05rem;font-weight:900;text-transform:uppercase;display:inline-flex;align-items:center;gap:8px;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            Konsol WhatsApp Live (Real Bot)
          </h3>
          <div id="waTestMetaInfo" style="font-size:0.78rem;color:var(--text-muted);margin-top:3px;">Menghubungkan ke bot WhatsApp utama...</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span id="waLiveStatusPill" class="wa-live-status-pill offline"><span class="wa-live-dot"></span>Memeriksa...</span>
          <button type="button" class="btn btn-ghost btn-sm" id="waTestRefreshBtn">Segarkan</button>
        </div>
      </div>

      <div id="waLiveBridgeBanner" class="hidden" style="margin-bottom:12px;padding:10px 12px;border:1.5px solid rgba(251,191,36,0.45);background:rgba(251,191,36,0.08);font-size:0.82rem;color:#fde68a;"></div>

      <div class="wa-live-shell wa-view-chats" id="waLiveShell">
        <aside class="wa-live-sidebar">
          <div class="wa-live-sidebar-top">
            <div class="wa-live-sidebar-head">
              <span>Daftar Chat WhatsApp</span>
              <span class="wa-live-chat-count" id="waLiveChatCount">0</span>
            </div>
            <div class="wa-live-custom-row">
              <input type="text" id="waLiveCustomTarget" placeholder="Nomor/JID target (misal 62812...)" />
              <button type="button" class="btn btn-ghost btn-sm" id="waLiveOpenCustomBtn" title="Buka Chat Target">Buka</button>
            </div>
            <input type="text" id="waLiveChatSearch" placeholder="Cari chat atau grup WA..." />
          </div>
          <div class="wa-live-chat-list" id="waLiveChatList">
            <div style="padding:12px;font-size:0.8rem;color:var(--text-muted);">Memuat daftar chat...</div>
          </div>
        </aside>

        <section class="wa-live-main">
          <div class="wa-live-header">
            <div class="wa-live-header-left">
              <button type="button" class="wa-live-back-btn" id="waLiveBackBtn" title="Kembali ke Daftar Chat">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
                <span>Chat</span>
              </button>
              <div style="min-width:0;">
                <div class="wa-live-target-title" id="waLiveTargetTitle">Owner (WhatsApp)</div>
                <div class="wa-live-target-sub" id="waLiveTargetJid">Menunggu koneksi bridge...</div>
              </div>
            </div>
            <div class="wa-test-flags">
              <label class="wa-test-flag"><input type="checkbox" id="waLiveSendRealFlag" checked /> Kirim ke WA Asli</label>
              <label class="wa-test-flag"><input type="checkbox" id="waTestOwnerFlag" checked /> Mode Owner</label>
            </div>
          </div>

          <div class="wa-live-messages" id="waLiveMessages">
            <div style="font-size:0.82rem;color:var(--text-muted);">Memuat riwayat chat...</div>
          </div>

          <div class="wa-live-quick">
            <div class="wa-test-toolbar" style="margin-bottom:6px;">
              <input type="text" id="waTestFilterInput" placeholder="Cari command plugin..." />
              <select id="waTestCatSelect">
                <option value="ALL">Semua Kategori</option>
              </select>
            </div>
            <div class="wa-test-chips" id="waTestChips" style="max-height:76px;margin-bottom:0;">Memuat command...</div>
          </div>

          <form id="waTestForm" class="wa-live-composer">
            <input type="text" id="waTestCmdInput" placeholder="Ketik pesan WA atau perintah (contoh: xmenu)" autocomplete="off" />
            <button type="submit" class="btn btn-primary btn-sm" id="waTestRunBtn" style="display:inline-flex;align-items:center;gap:6px;">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
              Kirim
            </button>
          </form>
        </section>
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

  initAdminRubyChat();
  initAdminSecurityMonitor();
  initAdminWebScraper();
  initAdminWaTester();
}

function initAdminWebScraper() {
  const form = document.getElementById('adminScraperForm');
  const urlInput = document.getElementById('scraperUrlInput');
  const methodSelect = document.getElementById('scraperMethodSelect');
  const selectorInput = document.getElementById('scraperSelectorInput');
  const attrSelect = document.getElementById('scraperAttrSelect');
  const instructionInput = document.getElementById('scraperInstructionInput');
  const crawlAllCheck = document.getElementById('scraperCrawlAllCheck');
  const maxPagesInput = document.getElementById('scraperMaxPagesInput');
  const headersInput = document.getElementById('scraperHeadersInput');
  const bodyInput = document.getElementById('scraperBodyInput');
  const runBtn = document.getElementById('scraperRunBtn');
  const aiBtn = document.getElementById('scraperAiBtn');
  const aiEffortSelect = document.getElementById('scraperAiEffort');
  const clearBtn = document.getElementById('scraperClearBtn');
  const copyJsonBtn = document.getElementById('scraperCopyJsonBtn');
  const downloadJsonBtn = document.getElementById('scraperDownloadJsonBtn');
  const toPluginBtn = document.getElementById('scraperToPluginBtn');
  const statusText = document.getElementById('scraperStatusText');
  const resultWrap = document.getElementById('scraperResultWrap');
  const metaBar = document.getElementById('scraperMetaBar');
  const tabsWrap = document.getElementById('scraperTabs');
  const tabBody = document.getElementById('scraperTabBody');
  const selCountEl = document.getElementById('scraperSelCount');
  const pagesCountEl = document.getElementById('scraperPagesCount');

  if (!form) return;

  let lastResult = null;
  let activeTab = 'summary';
  let pluginDraft = {
    cmds: '',
    desk: '',
    folder: 'tools',
    fileName: '',
    mode: 'auto',
    ownerOnly: false,
    code: '',
    statusMsg: '',
  };

  const buildPluginPayloadFromUi = (r) => {
    let parsedHeaders;
    try {
      const rawH = headersInput.value.trim();
      if (rawH) parsedHeaders = JSON.parse(rawH);
    } catch {}
    return {
      url: r?.finalUrl || r?.requestedUrl || urlInput.value.trim(),
      method: r?.method || methodSelect.value,
      selector: selectorInput.value.trim() || r?.selectorResult?.selector || '',
      attr: attrSelect.value || r?.selectorResult?.attr || 'text',
      crawlAll: Boolean(crawlAllCheck?.checked || r?.crawl?.enabled),
      maxPages: Number(maxPagesInput?.value) || r?.crawl?.maxPages || 10,
      headers: parsedHeaders,
      body: bodyInput.value.trim() || undefined,
      isJson: Boolean(r?.isJson),
      aiMode: Boolean(r?.aiMode),
      fallbackAudios: Array.isArray(r?.media?.audios) ? r.media.audios.slice(0, 30) : [],
      fallbackVideos: Array.isArray(r?.media?.videos) ? r.media.videos.slice(0, 30) : [],
      fallbackImages: Array.isArray(r?.media?.images) ? r.media.images.slice(0, 30) : [],
      instruction: instructionInput?.value.trim() || r?.instruction?.raw || '',
      cmds: pluginDraft.cmds,
      desk: pluginDraft.desk,
      mode: pluginDraft.mode,
      ownerOnly: pluginDraft.ownerOnly,
    };
  };

  const requestPluginPreview = async () => {
    if (!lastResult) return;
    const statusEl = document.getElementById('pluginGenStatus');
    const codeEl = document.getElementById('pluginCodePreview');
    if (statusEl) statusEl.textContent = 'Merakit kode plugin Valen...';
    try {
      const res = await fetch('/api/admin/scraper-plugin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${state.adminToken}`,
        },
        body: JSON.stringify({
          action: 'preview',
          ...buildPluginPayloadFromUi(lastResult),
        }),
      }).then((x) => x.json());

      if (!res?.success || !res.plugin) {
        if (statusEl) statusEl.textContent = `Gagal: ${res?.error?.message || 'Error'}`;
        return;
      }
      pluginDraft.code = res.plugin.code;
      if (!pluginDraft.cmds) pluginDraft.cmds = (res.plugin.cmds || []).join(', ');
      if (!pluginDraft.desk) pluginDraft.desk = res.plugin.desk || '';
      if (!pluginDraft.fileName) pluginDraft.fileName = res.plugin.suggestedFileName || 'scrape_web.valen';
      const modeLabelMap = {
        audios: 'audios · kirim file audio',
        videos: 'videos · kirim file video',
        images: 'images · kirim gambar',
      };
      const modeDesc = modeLabelMap[res.plugin.mode] || res.plugin.mode;
      pluginDraft.statusMsg = `Kode siap (${modeDesc}) · Format Valen ESM valid`;

      const cmdIn = document.getElementById('pluginCmdInput');
      const deskIn = document.getElementById('pluginDeskInput');
      const fileIn = document.getElementById('pluginFileInput');
      if (cmdIn && !cmdIn.value) cmdIn.value = pluginDraft.cmds;
      if (deskIn && !deskIn.value) deskIn.value = pluginDraft.desk;
      if (fileIn && !fileIn.value) fileIn.value = pluginDraft.fileName;
      if (codeEl) codeEl.textContent = pluginDraft.code;
      if (statusEl) statusEl.textContent = pluginDraft.statusMsg;
    } catch (err) {
      if (statusEl) statusEl.textContent = `Error: ${err.message}`;
    }
  };

  const renderTabContent = () => {
    if (!lastResult) return;
    const r = lastResult;

    if (activeTab === 'summary') {
      const ogImg = r.meta?.og?.image || '';
      const ogEntries = Object.entries(r.meta?.og || {});
      tabBody.innerHTML = `
        ${r.aiMode && r.aiSummary ? `
          <div class="scraper-box" style="margin-bottom:12px;border-color:rgba(244,114,182,0.55);background:rgba(236,72,153,0.08);">
            <h4>🤖 Analisis Ruby AI (${esc(r.aiEffort || 'medium')})</h4>
            <div style="font-size:0.84rem;line-height:1.55;white-space:pre-wrap;">${esc(r.aiSummary)}</div>
          </div>` : ''}
        <div class="scraper-summary-grid">
          <div class="scraper-box">
            <h4>Info Halaman &amp; HTTP</h4>
            <div class="scraper-kv"><span>Final URL:</span><a href="${esc(r.finalUrl)}" target="_blank" rel="noopener">${esc(r.finalUrl)}</a></div>
            <div class="scraper-kv"><span>Title:</span><strong>${esc(r.meta?.title || (r.isJson ? '(Respons JSON)' : '-'))}</strong></div>
            <div class="scraper-kv"><span>Description:</span><span>${esc(r.meta?.description || r.meta?.og?.description || '-')}</span></div>
            <div class="scraper-kv"><span>Canonical:</span><span>${esc(r.meta?.canonical || '-')}</span></div>
            <div class="scraper-kv"><span>Content-Type:</span><code>${esc(r.contentType || '-')}</code></div>
            ${r.blockedHint ? '<div class="scraper-warn">⚠️ Terindikasi anti-bot / Cloudflare / HTTP 403-429. Coba tambahkan Cookie atau Referer di Opsi Lanjutan.</div>' : ''}
          </div>
          <div class="scraper-box">
            <h4>OpenGraph &amp; Preview</h4>
            ${ogImg ? `<img src="${esc(ogImg)}" alt="OG Preview" class="scraper-og-img" />` : '<div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:8px;">Tidak ada og:image</div>'}
            ${ogEntries.length
              ? ogEntries.map(([k, v]) => `<div class="scraper-kv"><span>og:${esc(k)}</span><span>${esc(String(v).slice(0, 180))}</span></div>`).join('')
              : '<div style="font-size:0.8rem;color:var(--text-muted);">Tidak ada tag OpenGraph terdeteksi.</div>'}
          </div>
        </div>`;
      return;
    }

    if (activeTab === 'pages') {
      const crawl = r.crawl || { pages: [] };
      const txt = r.textExtract || { headings: [], paragraphs: [] };
      tabBody.innerHTML = `
        <div class="scraper-summary-grid">
          <div class="scraper-box">
            <h4>Halaman Di-Crawl (${crawl.pages?.length || 1} / maks ${crawl.maxPages || 1})</h4>
            ${crawl.truncatedByTime ? '<div class="scraper-warn" style="margin-bottom:8px;">⏱️ Crawl dihentikan otomatis karena batas waktu 65 detik tercapai.</div>' : ''}
            <div class="scraper-url-list" style="max-height:360px;">
              ${(crawl.pages || []).map((p, idx) => `
                <div class="scraper-url-row">
                  <div style="min-width:0;flex:1;">
                    <div style="font-size:0.78rem;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">#${idx + 1} [${p.status || 'ERR'}] ${esc(p.title || p.url)}</div>
                    <div style="font-size:0.72rem;color:var(--text-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(p.finalUrl || p.url)} · ${(p.byteLength / 1024).toFixed(1)} KB</div>
                  </div>
                  <button type="button" class="btn btn-ghost btn-sm scraper-use-url-btn" data-target-url="${esc(p.finalUrl || p.url)}">Scrape</button>
                </div>`).join('')}
            </div>
          </div>
          <div class="scraper-box">
            <h4>Heading (${txt.headings?.length || 0}) &amp; Paragraf (${txt.paragraphs?.length || 0})</h4>
            <div class="scraper-url-list" style="max-height:360px;">
              ${(txt.headings || []).slice(0, 40).map((h) => `<div style="font-size:0.78rem;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.06);"><code>${esc(h.tag)}</code> ${esc(h.text)}</div>`).join('')}
              ${(txt.paragraphs || []).slice(0, 35).map((p) => `<div style="font-size:0.76rem;color:var(--text-muted);padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.05);">${esc(p.slice(0, 240))}</div>`).join('')}
              ${!(txt.headings?.length || txt.paragraphs?.length) ? '<div style="font-size:0.8rem;color:var(--text-muted);">Tidak ada teks HTML diekstrak.</div>' : ''}
            </div>
          </div>
        </div>`;
      return;
    }

    if (activeTab === 'json') {
      const payload = r.isJson ? r.jsonData : r.embeddedJson;
      const hasData = r.isJson || (payload && Object.keys(payload).length > 0);
      tabBody.innerHTML = hasData
        ? `<pre class="scraper-pre">${esc(JSON.stringify(payload, null, 2))}</pre>`
        : '<div class="empty-state" style="padding:20px;">Tidak ada JSON langsung maupun embedded JSON (<code>__NEXT_DATA__</code> / <code>JSON-LD</code>) pada halaman ini.</div>';
      return;
    }

    if (activeTab === 'selector') {
      const sel = r.selectorResult || { items: [] };
      if (!sel.selector) {
        tabBody.innerHTML = '<div class="empty-state" style="padding:20px;">Masukkan CSS Selector di form atas (misal: <code>h1, .title, a</code>) lalu klik <strong>Scrape Sekarang</strong>.</div>';
        return;
      }
      if (!sel.items.length) {
        tabBody.innerHTML = `<div class="empty-state" style="padding:20px;">Selector <code>${esc(sel.selector)}</code> tidak menemukan elemen yang cocok.</div>`;
        return;
      }
      tabBody.innerHTML = `
        <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:8px;">
          Menampilkan <strong>${sel.count}</strong> dari <strong>${sel.totalMatched}</strong> elemen untuk <code>${esc(sel.selector)}</code> (attr: <code>${esc(sel.attr)}</code>)
        </div>
        <div class="scraper-sel-list">
          ${sel.items.map((item) => `
            <div class="scraper-sel-item">
              <div class="scraper-sel-head">
                <span class="rank-badge">#${item.index} &lt;${esc(item.tag)}&gt;</span>
                ${item.pageUrl && (r.crawl?.pagesCrawled || 1) > 1 ? `<span style="font-size:0.7rem;color:var(--text-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:260px;">${esc(item.pageUrl)}</span>` : ''}
                ${item.href ? `<button type="button" class="btn btn-ghost btn-sm scraper-use-url-btn" data-target-url="${esc(item.href)}">Scrape Link Ini</button>` : ''}
              </div>
              <div class="scraper-sel-val">${esc(item.value || '(kosong)')}</div>
            </div>`).join('')}
        </div>`;
      return;
    }

    if (activeTab === 'media') {
      const m = r.media || { images: [], videos: [], audios: [], iframes: [], links: [], apiHints: [] };
      const audios = m.audios || [];
      const videos = m.videos || [];
      const iframes = m.iframes || [];
      const refUrl = r.finalUrl || r.requestedUrl || '';
      const buildProxyUrl = (mediaUrl, download = false) =>
        `/api/admin/scraper-media?url=${encodeURIComponent(mediaUrl)}&referer=${encodeURIComponent(refUrl)}&token=${encodeURIComponent(state.adminToken || '')}${download ? '&download=1' : ''}`;

      tabBody.innerHTML = `
        <div class="scraper-summary-grid">
          <div class="scraper-box">
            <h4>🎵 Audio / MP3 (${audios.length})</h4>
            ${audios.length
              ? `<div class="scraper-url-list">${audios.map((u) => `
                  <div class="scraper-url-row" style="flex-direction:column;align-items:stretch;gap:6px;">
                    <div style="display:flex;align-items:center;gap:6px;justify-content:space-between;">
                      <a href="${esc(u)}" target="_blank" rel="noopener" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;">${esc(u)}</a>
                      <a href="${esc(buildProxyUrl(u, true))}" class="btn btn-ghost btn-sm" download>⬇️ Download</a>
                    </div>
                    <audio controls preload="none" src="${esc(buildProxyUrl(u, false))}" style="width:100%;height:32px;"></audio>
                  </div>`).join('')}</div>`
              : '<div style="font-size:0.8rem;color:var(--text-muted);">Tidak ada URL audio/MP3 terdeteksi. Coba klik <strong>✨ Scrape Pakai AI Ruby</strong> jika link audio dimuat via JavaScript.</div>'}

            <h4 style="margin-top:14px;">🎬 Video / MP4 / Stream (${videos.length})</h4>
            ${videos.length
              ? `<div class="scraper-url-list">${videos.map((u) => `
                  <div class="scraper-url-row">
                    <a href="${esc(u)}" target="_blank" rel="noopener" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;">${esc(u)}</a>
                    <a href="${esc(buildProxyUrl(u, true))}" class="btn btn-ghost btn-sm" download>⬇️ Download</a>
                  </div>`).join('')}</div>`
              : '<div style="font-size:0.8rem;color:var(--text-muted);">Tidak ada URL video/MP4/m3u8 terdeteksi.</div>'}

            ${iframes.length ? `
              <h4 style="margin-top:14px;">🪟 Embedded Iframe / Player (${iframes.length})</h4>
              <div class="scraper-url-list">${iframes.map((u) => `
                <div class="scraper-url-row">
                  <code style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;">${esc(u)}</code>
                  <button type="button" class="btn btn-ghost btn-sm scraper-use-url-btn" data-target-url="${esc(u)}">Scrape</button>
                </div>`).join('')}</div>` : ''}

            <h4 style="margin-top:14px;">API / Endpoint Hints (${m.apiHints.length})</h4>
            ${m.apiHints.length
              ? `<div class="scraper-url-list">${m.apiHints.map((u) => `
                  <div class="scraper-url-row">
                    <code>${esc(u)}</code>
                    <button type="button" class="btn btn-ghost btn-sm scraper-use-url-btn" data-target-url="${esc(u)}">Scrape</button>
                  </div>`).join('')}</div>`
              : '<div style="font-size:0.8rem;color:var(--text-muted);">Tidak ada hint endpoint API.</div>'}
          </div>
          <div class="scraper-box">
            <h4>Gambar (${m.images.length}) &amp; Link (${m.links.length})</h4>
            ${m.images.length
              ? `<div class="scraper-img-grid">${m.images.slice(0, 48).map((img) => `<a href="${esc(img)}" target="_blank" rel="noopener"><img src="${esc(img)}" alt="img" loading="lazy" /></a>`).join('')}</div>`
              : '<div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:10px;">Tidak ada gambar.</div>'}
            <div class="scraper-url-list" style="margin-top:10px;max-height:280px;">
              ${m.links.slice(0, 120).map((lnk) => `
                <div class="scraper-url-row">
                  <span style="font-size:0.76rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(lnk.text)}</span>
                  <button type="button" class="btn btn-ghost btn-sm scraper-use-url-btn" data-target-url="${esc(lnk.href)}">Scrape</button>
                </div>`).join('')}
            </div>
          </div>
        </div>`;
      return;
    }

    if (activeTab === 'plugin') {
      tabBody.innerHTML = `
        <div class="scraper-box">
          <h4>🤖 Generator Plugin Bot WhatsApp (Format Valen ESM)</h4>
          <div class="scraper-form-grid" style="margin-bottom:10px;">
            <div class="nb-field">
              <label for="pluginCmdInput">Nama Command (pisahkan koma)</label>
              <input type="text" id="pluginCmdInput" value="${esc(pluginDraft.cmds)}" placeholder="Contoh: infobuku, books" />
            </div>
            <div class="nb-field">
              <label for="pluginDeskInput">Deskripsi Plugin</label>
              <input type="text" id="pluginDeskInput" value="${esc(pluginDraft.desk)}" placeholder="Scrape data dari target..." />
            </div>
            <div class="nb-field">
              <label for="pluginFolderSelect">Folder Bot (/idk/...)</label>
              <select id="pluginFolderSelect">
                ${['tools', 'download', 'info', 'ai', 'convert', 'fun', 'utilitas', 'owner', 'teks']
                  .map((f) => `<option value="${f}" ${pluginDraft.folder === f ? 'selected' : ''}>idk/${f}/</option>`)
                  .join('')}
              </select>
            </div>
            <div class="nb-field">
              <label for="pluginFileInput">Nama File (.valen)</label>
              <input type="text" id="pluginFileInput" value="${esc(pluginDraft.fileName)}" placeholder="scrape_target.valen" />
            </div>
          </div>
          <div class="scraper-instr-row" style="margin-bottom:10px;">
            <div class="nb-field" style="min-width:210px;">
              <label for="pluginModeSelect">Mode Ekstraksi Plugin</label>
              <select id="pluginModeSelect">
                <option value="auto" ${pluginDraft.mode === 'auto' ? 'selected' : ''}>Auto (Sesuai Instruksi &amp; Hasil Scrape)</option>
                <option value="all" ${pluginDraft.mode === 'all' ? 'selected' : ''}>Ambil Semuanya (Lengkap + JSON)</option>
                <option value="selector" ${pluginDraft.mode === 'selector' ? 'selected' : ''}>CSS Selector (Cheerio)</option>
                <option value="crawl" ${pluginDraft.mode === 'crawl' ? 'selected' : ''}>Multi-Page Crawl (Teks &amp; Konten)</option>
                <option value="json" ${pluginDraft.mode === 'json' ? 'selected' : ''}>JSON API</option>
                <option value="api" ${pluginDraft.mode === 'api' ? 'selected' : ''}>Ambil API / Embedded JSON</option>
                <option value="images" ${pluginDraft.mode === 'images' ? 'selected' : ''}>Ambil Gambar</option>
                <option value="audios" ${pluginDraft.mode === 'audios' ? 'selected' : ''}>Ambil Audio / MP3</option>
                <option value="videos" ${pluginDraft.mode === 'videos' ? 'selected' : ''}>Ambil Video / MP4 / Stream</option>
                <option value="links" ${pluginDraft.mode === 'links' ? 'selected' : ''}>Ambil Link</option>
                <option value="text" ${pluginDraft.mode === 'text' ? 'selected' : ''}>Ambil Teks / Artikel</option>
                <option value="filter" ${pluginDraft.mode === 'filter' ? 'selected' : ''}>Filter Kata Kunci</option>
              </select>
            </div>
            <label class="wa-test-flag" style="align-self:flex-end;margin-bottom:6px;">
              <input type="checkbox" id="pluginOwnerCheck" ${pluginDraft.ownerOnly ? 'checked' : ''} /> Khusus Owner (owner: true)
            </label>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px;">
            <button type="button" class="btn btn-ghost btn-sm" id="pluginRefreshBtn">🔄 Generate Ulang Kode</button>
            <button type="button" class="btn btn-ghost btn-sm" id="pluginCopyBtn">📋 Salin Kode</button>
            <button type="button" class="btn btn-ghost btn-sm" id="pluginDownloadBtn">⬇️ Download .valen</button>
            <button type="button" class="btn btn-primary btn-sm" id="pluginSaveBotBtn">💾 Simpan Langsung ke Bot</button>
            <span id="pluginGenStatus" style="font-size:0.78rem;color:var(--text-muted);">${esc(pluginDraft.statusMsg || '')}</span>
          </div>
          <pre class="scraper-pre" id="pluginCodePreview">${esc(pluginDraft.code || '// Memuat kode plugin...')}</pre>
        </div>`;

      const syncDraftFromInputs = () => {
        pluginDraft.cmds = document.getElementById('pluginCmdInput')?.value.trim() || '';
        pluginDraft.desk = document.getElementById('pluginDeskInput')?.value.trim() || '';
        pluginDraft.folder = document.getElementById('pluginFolderSelect')?.value || 'tools';
        pluginDraft.fileName = document.getElementById('pluginFileInput')?.value.trim() || '';
        pluginDraft.mode = document.getElementById('pluginModeSelect')?.value || 'auto';
        pluginDraft.ownerOnly = Boolean(document.getElementById('pluginOwnerCheck')?.checked);
      };

      document.getElementById('pluginRefreshBtn')?.addEventListener('click', () => {
        syncDraftFromInputs();
        requestPluginPreview();
      });

      document.getElementById('pluginModeSelect')?.addEventListener('change', () => {
        syncDraftFromInputs();
        requestPluginPreview();
      });

      document.getElementById('pluginOwnerCheck')?.addEventListener('change', () => {
        syncDraftFromInputs();
        requestPluginPreview();
      });

      document.getElementById('pluginCopyBtn')?.addEventListener('click', async () => {
        if (!pluginDraft.code) return;
        try {
          await navigator.clipboard.writeText(pluginDraft.code);
          showToast('Kode plugin Valen disalin!');
        } catch {
          showToast('Gagal menyalin kode.');
        }
      });

      document.getElementById('pluginDownloadBtn')?.addEventListener('click', () => {
        if (!pluginDraft.code) return;
        syncDraftFromInputs();
        const fname = (pluginDraft.fileName || 'scrape_web.valen').replace(/\.valen$/i, '') + '.valen';
        const blob = new Blob([pluginDraft.code], { type: 'text/javascript;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = fname;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      });

      document.getElementById('pluginSaveBotBtn')?.addEventListener('click', async () => {
        syncDraftFromInputs();
        const saveBtn = document.getElementById('pluginSaveBotBtn');
        const statusEl = document.getElementById('pluginGenStatus');
        if (!pluginDraft.code) {
          await requestPluginPreview();
        }
        saveBtn.disabled = true;
        saveBtn.textContent = 'Menyimpan...';
        try {
          const res = await fetch('/api/admin/scraper-plugin', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${state.adminToken}`,
            },
            body: JSON.stringify({
              action: 'save',
              folder: pluginDraft.folder,
              fileName: pluginDraft.fileName || 'scrape_web.valen',
              code: pluginDraft.code,
            }),
          }).then((x) => x.json());

          if (!res?.success) {
            const msg = res?.error?.message || 'Gagal menyimpan plugin.';
            if (statusEl) statusEl.textContent = `❌ ${msg}`;
            showToast(msg);
            return;
          }
          const info = `✅ Tersimpan ke ${res.saved.relativePath} (Sintaks ESM OK)`;
          pluginDraft.statusMsg = info;
          if (statusEl) statusEl.textContent = info;
          showToast(`Plugin disimpan: ${res.saved.relativePath}`);
        } catch (err) {
          if (statusEl) statusEl.textContent = `❌ ${err.message}`;
          showToast('Gagal menyimpan plugin ke bot.');
        } finally {
          saveBtn.disabled = false;
          saveBtn.textContent = '💾 Simpan Langsung ke Bot';
        }
      });

      if (!pluginDraft.code) {
        requestPluginPreview();
      }
      return;
    }

    tabBody.innerHTML = `
      ${r.rawTruncated ? '<div style="font-size:0.78rem;color:#fde68a;margin-bottom:6px;">Preview dipotong pada 25.000 karakter pertama.</div>' : ''}
      <pre class="scraper-pre">${esc(r.rawPreview || '')}</pre>`;
  };

  tabsWrap?.addEventListener('click', (e) => {
    const btn = e.target.closest('.scraper-tab');
    if (!btn) return;
    activeTab = btn.dataset.stab;
    tabsWrap.querySelectorAll('.scraper-tab').forEach((b) => b.classList.toggle('active', b === btn));
    renderTabContent();
  });

  tabBody?.addEventListener('click', (e) => {
    const useBtn = e.target.closest('.scraper-use-url-btn');
    if (!useBtn) return;
    urlInput.value = useBtn.dataset.targetUrl || '';
    urlInput.focus();
    showToast('URL dimasukkan ke target scraper!');
  });

  document.querySelectorAll('.scraper-preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      urlInput.value = btn.dataset.url || '';
      selectorInput.value = btn.dataset.sel || '';
      attrSelect.value = btn.dataset.attr || 'text';
      if (instructionInput) instructionInput.value = btn.dataset.instr || '';
      if (crawlAllCheck) crawlAllCheck.checked = btn.dataset.crawl === '1';
      if (maxPagesInput && btn.dataset.max) maxPagesInput.value = btn.dataset.max;
    });
  });

  document.querySelectorAll('.scraper-instr-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      if (instructionInput) instructionInput.value = chip.dataset.instr || '';
      if (crawlAllCheck && chip.dataset.crawl === '1') crawlAllCheck.checked = true;
      instructionInput?.focus();
    });
  });

  clearBtn?.addEventListener('click', () => {
    urlInput.value = '';
    selectorInput.value = '';
    if (instructionInput) instructionInput.value = '';
    if (crawlAllCheck) crawlAllCheck.checked = false;
    headersInput.value = '';
    bodyInput.value = '';
    statusText.textContent = '';
    lastResult = null;
    pluginDraft = {
      cmds: '',
      desk: '',
      folder: 'tools',
      fileName: '',
      mode: 'auto',
      ownerOnly: false,
      code: '',
      statusMsg: '',
    };
    copyJsonBtn.disabled = true;
    if (downloadJsonBtn) downloadJsonBtn.disabled = true;
    if (toPluginBtn) toPluginBtn.disabled = true;
    resultWrap.classList.add('hidden');
  });

  toPluginBtn?.addEventListener('click', () => {
    if (!lastResult) return;
    activeTab = 'plugin';
    tabsWrap.querySelectorAll('.scraper-tab').forEach((b) => b.classList.toggle('active', b.dataset.stab === 'plugin'));
    renderTabContent();
  });

  copyJsonBtn?.addEventListener('click', async () => {
    if (!lastResult) return;
    try {
      await navigator.clipboard.writeText(JSON.stringify(lastResult, null, 2));
      showToast('Hasil scrape JSON disalin!');
    } catch {
      showToast('Gagal menyalin ke clipboard.');
    }
  });

  downloadJsonBtn?.addEventListener('click', () => {
    if (!lastResult) return;
    const blob = new Blob([JSON.stringify(lastResult, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    let host = 'scrape';
    try {
      host = new URL(lastResult.finalUrl || lastResult.requestedUrl).hostname;
    } catch {}
    a.href = URL.createObjectURL(blob);
    a.download = `scrape-${host}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  });

  const executeScrape = async (useAi = false) => {
    const url = urlInput.value.trim();
    if (!url) {
      urlInput.focus();
      showToast('Masukkan Target URL terlebih dahulu!');
      return;
    }

    let parsedHeaders;
    const rawHeaders = headersInput.value.trim();
    if (rawHeaders) {
      try {
        parsedHeaders = JSON.parse(rawHeaders);
      } catch {
        showToast('Format Custom Headers harus berupa JSON valid!');
        return;
      }
    }

    runBtn.disabled = true;
    if (aiBtn) aiBtn.disabled = true;
    runBtn.textContent = useAi ? '⚡ Scrape Cepat' : 'Scraping...';
    if (aiBtn) aiBtn.textContent = useAi ? '🤖 Ruby AI Bekerja...' : '✨ Scrape Pakai AI Ruby';
    statusText.textContent = useAi
      ? '🤖 Ruby AI (agy) sedang membongkar & reverse-engineer target... (tunggu ±10-60 detik)'
      : 'Mengambil data target...';

    try {
      const endpoint = useAi ? '/api/admin/scrape-ai' : '/api/admin/scrape';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${state.adminToken}`,
        },
        body: JSON.stringify({
          url,
          method: methodSelect.value,
          selector: selectorInput.value.trim(),
          attr: attrSelect.value,
          instruction: instructionInput?.value.trim() || '',
          crawlAll: Boolean(crawlAllCheck?.checked),
          maxPages: Number(maxPagesInput?.value) || 20,
          headers: parsedHeaders,
          body: bodyInput.value.trim() || undefined,
          effort: aiEffortSelect?.value || 'medium',
        }),
      }).then((r) => r.json());

      if (!res?.success) {
        statusText.textContent = `Gagal: ${res?.error?.message || 'Error tidak diketahui'}`;
        showToast(res?.error?.message || 'Scrape gagal');
        return;
      }

      lastResult = res.result;
      const r = lastResult;
      const instrMode = r.instruction?.mode || 'auto';
      const audioCount = r.media?.audios?.length || 0;
      const videoCount = r.media?.videos?.length || 0;
      let defaultPluginMode = 'auto';
      if (!r.isJson) {
        if (instrMode === 'audios' || (audioCount > 0 && audioCount >= videoCount && (!r.selectorResult?.count || r.aiMode))) {
          defaultPluginMode = 'audios';
        } else if (instrMode === 'videos' || (videoCount > audioCount && (!r.selectorResult?.count || r.aiMode))) {
          defaultPluginMode = 'videos';
        } else if (instrMode && instrMode !== 'auto') {
          defaultPluginMode = instrMode;
        }
      }
      pluginDraft = {
        cmds: '',
        desk: '',
        folder: 'tools',
        fileName: '',
        mode: defaultPluginMode,
        ownerOnly: false,
        code: '',
        statusMsg: '',
      };
      copyJsonBtn.disabled = false;
      if (downloadJsonBtn) downloadJsonBtn.disabled = false;
      if (toPluginBtn) toPluginBtn.disabled = false;
      resultWrap.classList.remove('hidden');

      const kb = (r.byteLength / 1024).toFixed(1);
      const pagesCrawled = r.crawl?.pagesCrawled || 1;
      selCountEl.textContent = String(r.selectorResult?.count || 0);
      if (pagesCountEl) pagesCountEl.textContent = String(pagesCrawled);
      statusText.textContent = r.aiMode
        ? `✨ Ruby AI selesai dalam ${(r.elapsedMs / 1000).toFixed(1)}s (Audio: ${r.media?.audios?.length || 0}, Video: ${r.media?.videos?.length || 0})`
        : `Selesai ${pagesCrawled} halaman dalam ${r.elapsedMs}ms (${kb} KB)`;

      metaBar.innerHTML = `
        <span class="rank-badge">${r.status} ${esc(r.statusText || '')}</span>
        <span>${r.method}</span>
        <span>${pagesCrawled} halaman</span>
        <span>${r.elapsedMs} ms</span>
        <span>${kb} KB</span>
        ${r.aiMode ? '<span class="role-badge role-admin">Ruby AI</span>' : ''}
        ${r.crawl?.enabled ? '<span class="role-badge role-vip">Multi-Page Crawl</span>' : ''}
        ${r.redirected ? '<span class="role-badge role-vip">Redirected</span>' : ''}
        ${r.isJson ? '<span class="role-badge role-admin">JSON API</span>' : ''}
      `;

      const mode = r.instruction?.mode || 'auto';
      const hasMedia = (r.media?.audios?.length || 0) > 0 || (r.media?.videos?.length || 0) > 0;
      if (mode === 'audios' || mode === 'videos' || mode === 'images' || mode === 'links' || (r.aiMode && hasMedia && !r.selectorResult?.count)) {
        activeTab = 'media';
      } else if (r.selectorResult?.count > 0 && !r.aiMode) {
        activeTab = 'selector';
      } else if (mode === 'api' || r.isJson) {
        activeTab = 'json';
      } else if (mode === 'raw') {
        activeTab = 'raw';
      } else if (mode === 'text' || pagesCrawled > 1) {
        activeTab = 'pages';
      } else {
        activeTab = 'summary';
      }
      tabsWrap.querySelectorAll('.scraper-tab').forEach((b) => {
        b.classList.toggle('active', b.dataset.stab === activeTab);
      });
      renderTabContent();
    } catch (err) {
      statusText.textContent = `Error: ${err.message}`;
      showToast('Gagal menghubungi server scraper');
    } finally {
      runBtn.disabled = false;
      if (aiBtn) aiBtn.disabled = false;
      runBtn.textContent = '⚡ Scrape Cepat';
      if (aiBtn) aiBtn.textContent = '✨ Scrape Pakai AI Ruby';
    }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    executeScrape(false);
  });

  aiBtn?.addEventListener('click', () => {
    executeScrape(true);
  });
}

function formatWaText(raw) {
  return esc(String(raw || ''))
    .replace(/\*([^*\n]+)\*/g, '<strong>$1</strong>')
    .replace(/_([^_\n]+)_/g, '<em>$1</em>');
}

function initAdminWaTester() {
  const shellEl = document.getElementById('waLiveShell');
  const backBtn = document.getElementById('waLiveBackBtn');
  const chatCountEl = document.getElementById('waLiveChatCount');
  const openCustomBtn = document.getElementById('waLiveOpenCustomBtn');
  const metaEl = document.getElementById('waTestMetaInfo');
  const statusPill = document.getElementById('waLiveStatusPill');
  const bannerEl = document.getElementById('waLiveBridgeBanner');
  const refreshBtn = document.getElementById('waTestRefreshBtn');
  const customTargetInput = document.getElementById('waLiveCustomTarget');
  const chatSearchInput = document.getElementById('waLiveChatSearch');
  const chatListEl = document.getElementById('waLiveChatList');
  const targetTitleEl = document.getElementById('waLiveTargetTitle');
  const targetJidEl = document.getElementById('waLiveTargetJid');
  const sendRealFlag = document.getElementById('waLiveSendRealFlag');
  const ownerFlag = document.getElementById('waTestOwnerFlag');
  const messagesEl = document.getElementById('waLiveMessages');
  const filterEl = document.getElementById('waTestFilterInput');
  const catEl = document.getElementById('waTestCatSelect');
  const chipsEl = document.getElementById('waTestChips');
  const form = document.getElementById('waTestForm');
  const cmdInput = document.getElementById('waTestCmdInput');
  const runBtn = document.getElementById('waTestRunBtn');
  if (!form || !chipsEl || !messagesEl) return;

  function openChatRoom() {
    if (!shellEl) return;
    shellEl.classList.remove('wa-view-chats', 'wa-force-chats');
    shellEl.classList.add('wa-view-room');
  }

  function openChatListView(forceDesktop = false) {
    if (!shellEl) return;
    shellEl.classList.remove('wa-view-room');
    shellEl.classList.add('wa-view-chats');
    if (forceDesktop) shellEl.classList.add('wa-force-chats');
  }

  let allPlugins = [];
  let allChats = [];
  let botPrefix = 'x';
  let liveConnected = false;
  let activeJid = '';
  let localFallbackMsgs = [];
  let pollTimer = null;

  function authHeaders(json = false) {
    return {
      ...(json ? { 'Content-Type': 'application/json' } : {}),
      Authorization: `Bearer ${state.adminToken}`,
    };
  }

  function renderChips() {
    const q = (filterEl.value || '').trim().toLowerCase();
    const cat = catEl.value || 'ALL';
    const filtered = allPlugins.filter((p) => {
      if (cat !== 'ALL' && p.kategori !== cat) return false;
      if (!q) return true;
      return (
        p.cmd.some((c) => c.toLowerCase().includes(q)) ||
        p.desk.toLowerCase().includes(q) ||
        p.kategori.toLowerCase().includes(q)
      );
    });
    const shown = filtered.slice(0, 45);
    if (!shown.length) {
      chipsEl.innerHTML = '<span style="font-size:0.8rem;color:var(--text-muted);">Tidak ada command yang cocok.</span>';
      return;
    }
    chipsEl.innerHTML = shown
      .map((p) => {
        const primary = p.cmd[0] || '';
        const tags = [p.owner ? 'OWNER' : '', p.group ? 'GRUP' : '']
          .filter(Boolean)
          .map((t) => `<span class="wa-test-chip-tag">${t}</span>`)
          .join('');
        return `<button type="button" class="wa-test-chip" data-cmd="${esc(botPrefix + primary)}" title="${esc(p.desk || p.kategori)}">${esc(botPrefix + primary)}${tags}</button>`;
      })
      .join('');

    chipsEl.querySelectorAll('.wa-test-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        cmdInput.value = btn.getAttribute('data-cmd') + ' ';
        cmdInput.focus();
      });
    });
  }

  function renderChatList() {
    const q = (chatSearchInput?.value || '').trim().toLowerCase();
    const filtered = allChats.filter((c) => {
      if (!q) return true;
      return (c.name || '').toLowerCase().includes(q) || (c.jid || '').toLowerCase().includes(q);
    });
    if (chatCountEl) chatCountEl.textContent = String(filtered.length);
    if (!filtered.length) {
      chatListEl.innerHTML = '<div style="padding:12px;font-size:0.8rem;color:var(--text-muted);">Belum ada chat aktif.</div>';
      return;
    }
    chatListEl.innerHTML = filtered
      .map((c) => {
        const isActive = c.jid === activeJid;
        const badge = c.isOwner ? 'OWNER' : c.isGroup ? 'GRUP' : 'CHAT';
        return `
          <button type="button" class="wa-live-chat-item${isActive ? ' active' : ''}" data-jid="${esc(c.jid)}" data-name="${esc(c.name || c.jid)}">
            <div class="wa-live-chat-name">
              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(c.name || c.jid)}</span>
              <span class="wa-live-chat-badge">${badge}</span>
            </div>
            <div class="wa-live-chat-preview">${esc(c.lastMessage || c.jid)}</div>
          </button>
        `;
      })
      .join('');

    chatListEl.querySelectorAll('.wa-live-chat-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeJid = btn.getAttribute('data-jid') || '';
        targetTitleEl.textContent = btn.getAttribute('data-name') || activeJid;
        targetJidEl.textContent = activeJid;
        if (customTargetInput) customTargetInput.value = '';
        openChatRoom();
        renderChatList();
        loadMessages(true);
      });
    });
  }

  function renderMessageBubble(msg) {
    const side = msg.fromMe ? 'out' : 'in';
    const timeStr = msg.ts
      ? new Date(msg.ts).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
      : '';
    const viaLabel = msg.via === 'web-preview' ? 'Preview Web' : msg.via === 'sandbox' ? 'Sandbox' : 'WhatsApp';

    let mediaHtml = '';
    if ((msg.type === 'image' || msg.type === 'sticker') && (msg.media?.dataUrl || msg.media?.url)) {
      mediaHtml = `<img class="wa-test-media-img" src="${esc(msg.media.dataUrl || msg.media.url)}" alt="Media WA" />`;
    } else if (msg.type === 'audio' && (msg.media?.dataUrl || msg.media?.url)) {
      mediaHtml = `<audio class="wa-test-media-audio" controls preload="metadata" src="${esc(msg.media.dataUrl || msg.media.url)}"></audio>`;
    } else if (msg.type === 'audio' && msg.media?.kind === 'too_large') {
      const mb = msg.media.size ? `${(msg.media.size / (1024 * 1024)).toFixed(1)} MB` : 'besar';
      mediaHtml = `<div class="wa-test-bubble-text" style="opacity:0.8;">Audio (${esc(mb)}) melebihi batas preview web.</div>`;
    } else if (msg.type === 'video' && (msg.media?.dataUrl || msg.media?.url)) {
      mediaHtml = `<video class="wa-test-media-video" controls playsinline src="${esc(msg.media.dataUrl || msg.media.url)}"></video>`;
    } else if (msg.type === 'document') {
      const dl = msg.media?.dataUrl
        ? `<a href="${esc(msg.media.dataUrl)}" download="${esc(msg.fileName || 'file')}" class="btn btn-ghost btn-sm" style="margin-top:6px;">Unduh ${esc(msg.fileName || 'File')}</a>`
        : '';
      mediaHtml = `<div>Dokumen: <strong>${esc(msg.fileName || 'file')}</strong></div>${dl}`;
    }

    const textRaw = msg.type === 'react'
      ? `Reaksi: ${msg.emoji || ''}`
      : msg.text || msg.caption || '';
    const textHtml = textRaw ? `<div class="wa-test-bubble-text">${formatWaText(textRaw)}</div>` : '';

    const btns = Array.isArray(msg.buttons) && msg.buttons.length
      ? `<div class="wa-test-buttons">${msg.buttons
          .map((b) => {
            const label = typeof b === 'string' ? b : b.label || b.id || '';
            const id = typeof b === 'string' ? b : b.id || b.label || '';
            return `<button type="button" class="wa-msg-btn-pill" data-btn-cmd="${esc(id)}">${esc(label)}</button>`;
          })
          .join('')}</div>`
      : '';

    return `
      <div class="wa-msg-row ${side}">
        <div class="wa-msg-bubble">
          <div class="wa-msg-sender">${esc(msg.senderName || (msg.fromMe ? 'Bot' : 'User'))}</div>
          ${mediaHtml}
          ${textHtml}
          ${btns}
          <div class="wa-msg-meta"><span>${esc(viaLabel)}</span><span>${esc(timeStr)}</span></div>
        </div>
      </div>
    `;
  }

  function renderMessagesList(msgs, scrollBottom = false) {
    if (!msgs.length) {
      messagesEl.innerHTML = '<div style="font-size:0.82rem;color:var(--text-muted);">Belum ada pesan di chat ini. Ketik pesan atau perintah di bawah untuk mulai.</div>';
      return;
    }
    const wasNearBottom = messagesEl.scrollHeight - messagesEl.scrollTop - messagesEl.clientHeight < 90;
    messagesEl.innerHTML = msgs.map(renderMessageBubble).join('');
    messagesEl.querySelectorAll('.wa-msg-btn-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-btn-cmd') || '';
        if (val) {
          cmdInput.value = val;
          form.dispatchEvent(new Event('submit', { cancelable: true }));
        }
      });
    });
    if (scrollBottom || wasNearBottom) {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }
  }

  async function loadMessages(scrollBottom = false) {
    if (!document.body.contains(messagesEl)) {
      if (pollTimer) clearInterval(pollTimer);
      return;
    }
    if (!liveConnected) {
      renderMessagesList(localFallbackMsgs, scrollBottom);
      return;
    }
    try {
      const target = (customTargetInput?.value || '').trim() || activeJid;
      const qs = target ? `?jid=${encodeURIComponent(target)}` : '';
      const res = await fetch(`/api/admin/wa-live/messages${qs}`, {
        headers: authHeaders(),
      }).then((r) => r.json());
      if (res?.success) {
        if (!activeJid && res.jid) activeJid = res.jid;
        renderMessagesList(Array.isArray(res.messages) ? res.messages : [], scrollBottom);
      }
    } catch {}
  }

  async function loadLiveStatusAndChats() {
    try {
      const st = await fetch('/api/admin/wa-live/status', { headers: authHeaders() }).then((r) => r.json());
      liveConnected = Boolean(st?.success && st.liveConnected);

      if (liveConnected) {
        statusPill.className = 'wa-live-status-pill online';
        statusPill.innerHTML = '<span class="wa-live-dot"></span>Online • Bot Asli';
        bannerEl.classList.add('hidden');
        botPrefix = st.prefix || botPrefix;
        metaEl.textContent = `${st.botName || 'Valen-AI'} (+${st.botNumber || '-'}) • Prefix: "${botPrefix}" • ${st.totalPlugins || allPlugins.length} plugin`;
        if (!activeJid && st.ownerJid) {
          activeJid = st.ownerJid;
          targetTitleEl.textContent = 'Owner (WhatsApp)';
          targetJidEl.textContent = activeJid;
        }

        const chatsRes = await fetch('/api/admin/wa-live/chats', { headers: authHeaders() }).then((r) => r.json());
        if (chatsRes?.success && Array.isArray(chatsRes.chats)) {
          allChats = chatsRes.chats;
          renderChatList();
        }
        await loadMessages(true);
      } else {
        statusPill.className = 'wa-live-status-pill offline';
        statusPill.innerHTML = '<span class="wa-live-dot"></span>Mode Sandbox';
        bannerEl.classList.remove('hidden');
        bannerEl.textContent = st?.bridgeOffline
          ? 'Live Bridge di bot utama (utama.valen) belum aktif. Restart bot utama sekali dari panel Pterodactyl agar konsol ini terhubung langsung ke WhatsApp asli. Sementara ini perintah tetap berjalan di sandbox.'
          : `Bot WhatsApp sedang ${st?.connectionState || 'offline'}.`;
        targetTitleEl.textContent = 'Sandbox Lokal';
        targetJidEl.textContent = 'Belum terhubung ke socket WA utama';
        chatListEl.innerHTML = '<div style="padding:12px;font-size:0.8rem;color:var(--text-muted);">Live chat tersedia setelah bot utama di-restart.</div>';
        renderMessagesList(localFallbackMsgs, true);
      }
    } catch {}
  }

  async function loadPlugins(force = false) {
    try {
      const res = await fetch(`/api/admin/wa-test/plugins${force ? '?refresh=1' : ''}`, {
        headers: authHeaders(),
      }).then((r) => r.json());
      if (!res?.success) return;
      botPrefix = res.prefix || botPrefix;
      allPlugins = Array.isArray(res.plugins) ? res.plugins : [];
      cmdInput.placeholder = `Ketik pesan WA atau perintah (contoh: ${botPrefix}menu)`;
      const cats = Array.from(new Set(allPlugins.map((p) => p.kategori || 'Lainnya'))).sort();
      const prevCat = catEl.value;
      catEl.innerHTML = '<option value="ALL">Semua Kategori</option>' + cats.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
      if (cats.includes(prevCat)) catEl.value = prevCat;
      renderChips();
    } catch {}
  }

  filterEl.addEventListener('input', renderChips);
  catEl.addEventListener('change', renderChips);
  chatSearchInput?.addEventListener('input', renderChatList);
  backBtn?.addEventListener('click', () => openChatListView(true));
  openCustomBtn?.addEventListener('click', () => {
    const val = (customTargetInput?.value || '').trim();
    if (!val) {
      showToast('Masukkan nomor atau JID target terlebih dahulu.');
      return;
    }
    targetTitleEl.textContent = 'Target Kustom';
    targetJidEl.textContent = val;
    openChatRoom();
    loadMessages(true);
  });
  customTargetInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      openCustomBtn?.click();
    }
  });
  customTargetInput?.addEventListener('input', () => {
    const val = customTargetInput.value.trim();
    if (val) {
      targetTitleEl.textContent = 'Target Kustom';
      targetJidEl.textContent = val;
    }
  });

  refreshBtn?.addEventListener('click', () => {
    loadPlugins(true);
    loadLiveStatusAndChats();
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const command = cmdInput.value.trim();
    if (!command) {
      showToast('Masukkan pesan atau perintah terlebih dahulu.');
      return;
    }

    runBtn.disabled = true;
    cmdInput.value = '';
    const targetJid = (customTargetInput?.value || '').trim() || activeJid;

    try {
      if (liveConnected) {
        const res = await fetch('/api/admin/wa-live/exec', {
          method: 'POST',
          headers: authHeaders(true),
          body: JSON.stringify({
            command,
            targetJid,
            sendToWa: sendRealFlag ? sendRealFlag.checked : true,
            isOwner: ownerFlag ? ownerFlag.checked : true,
          }),
        }).then((r) => r.json());

        if (!res?.success) {
          showToast(res?.error?.message || 'Gagal mengirim ke bot WA.');
        }
        await loadMessages(true);
        const chatsRes = await fetch('/api/admin/wa-live/chats', { headers: authHeaders() }).then((r) => r.json()).catch(() => null);
        if (chatsRes?.success && Array.isArray(chatsRes.chats)) {
          allChats = chatsRes.chats;
          renderChatList();
        }
      } else {
        localFallbackMsgs.push({
          fromMe: false,
          senderName: ownerFlag?.checked ? 'Owner (Sandbox)' : 'User (Sandbox)',
          ts: Date.now(),
          via: 'sandbox',
          type: 'text',
          text: command,
        });
        renderMessagesList(localFallbackMsgs, true);

        const res = await fetch('/api/admin/wa-test/run', {
          method: 'POST',
          headers: authHeaders(true),
          body: JSON.stringify({
            command,
            isOwner: ownerFlag ? ownerFlag.checked : true,
            isGroup: false,
          }),
        }).then((r) => r.json());

        if (res?.success && res.result) {
          const r = res.result;
          if (r.error) {
            localFallbackMsgs.push({
              fromMe: true,
              senderName: 'Valen-AI (Error)',
              ts: Date.now(),
              via: 'sandbox',
              type: 'text',
              text: r.error,
            });
          } else if (Array.isArray(r.outputs) && r.outputs.length) {
            for (const o of r.outputs) {
              localFallbackMsgs.push({
                fromMe: true,
                senderName: 'Valen-AI (Sandbox)',
                ts: Date.now(),
                via: 'sandbox',
                ...o,
              });
            }
          }
        } else {
          localFallbackMsgs.push({
            fromMe: true,
            senderName: 'System',
            ts: Date.now(),
            via: 'sandbox',
            type: 'text',
            text: res?.error?.message || 'Gagal menjalankan perintah.',
          });
        }
        renderMessagesList(localFallbackMsgs, true);
      }
    } catch (err) {
      showToast(err?.message || 'Koneksi gagal.');
    } finally {
      runBtn.disabled = false;
      cmdInput.focus();
    }
  });

  loadPlugins(false);
  loadLiveStatusAndChats();
  pollTimer = setInterval(() => {
    if (!document.body.contains(messagesEl)) {
      clearInterval(pollTimer);
      return;
    }
    if (liveConnected) loadMessages(false);
  }, 3000);
}

async function initAdminSecurityMonitor() {
  const bodyEl = document.getElementById('adminSecurityBody');
  const refreshBtn = document.getElementById('secRefreshBtn');
  if (!bodyEl) return;

  async function loadSec() {
    try {
      const res = await fetch('/api/admin/security', {
        headers: { Authorization: `Bearer ${state.adminToken}` },
      }).then((r) => r.json());
      if (!res?.success || !res.security) {
        bodyEl.textContent = 'Gagal memuat data keamanan.';
        return;
      }
      const { stats: s, activeBans, recentEvents } = res.security;
      const bansHtml = activeBans.length
        ? activeBans
            .map(
              (b) => `
            <div class="sec-event-item">
              <div>
                <span class="sec-badge">BANNED</span>
                <strong style="margin-left:6px;color:#fff;">${esc(b.ip)}</strong>
                <span style="margin-left:6px;color:var(--text-muted);">${esc(b.reason)} (${b.remainingSec}s)</span>
              </div>
              <button type="button" class="btn btn-ghost btn-sm sec-unban-btn" data-ip="${esc(b.ip)}">Unban</button>
            </div>`
            )
            .join('')
        : '<div style="font-size:0.82rem;color:var(--text-muted);">Tidak ada IP yang sedang diblokir.</div>';

      const eventsHtml = recentEvents.length
        ? recentEvents
            .slice(0, 12)
            .map(
              (ev) => `
            <div class="sec-event-item">
              <div>
                <span class="sec-badge">${esc(ev.type)}</span>
                <strong style="margin-left:6px;color:#fff;">${esc(ev.ip)}</strong>
                <span style="margin-left:6px;color:var(--text-muted);">${esc(ev.path)} — ${esc(ev.detail)}</span>
              </div>
              <span style="font-size:0.74rem;color:var(--text-muted);">${esc(new Date(ev.at).toLocaleTimeString('id-ID'))}</span>
            </div>`
            )
            .join('')
        : '<div style="font-size:0.82rem;color:var(--text-muted);">Belum ada ancaman/serangan yang diblokir.</div>';

      bodyEl.innerHTML = `
        <div class="sec-stat-grid">
          <div class="sec-stat-box"><div class="sec-stat-label">Total Request</div><div class="sec-stat-val">${s.totalRequests}</div></div>
          <div class="sec-stat-box"><div class="sec-stat-label">Bot Diblokir</div><div class="sec-stat-val">${s.blockedBots}</div></div>
          <div class="sec-stat-box"><div class="sec-stat-label">Probe Exploit</div><div class="sec-stat-val">${s.blockedProbes}</div></div>
          <div class="sec-stat-box"><div class="sec-stat-label">Rate-Limit / DDoS</div><div class="sec-stat-val">${s.blockedRateLimits}</div></div>
          <div class="sec-stat-box"><div class="sec-stat-label">IP Sedang Di-Ban</div><div class="sec-stat-val">${s.activeBansCount}</div></div>
        </div>
        <div style="margin-bottom:12px;">
          <div style="font-weight:700;color:#fff;margin-bottom:6px;font-size:0.82rem;text-transform:uppercase;">IP Terblokir Aktif</div>
          <div class="sec-event-list">${bansHtml}</div>
        </div>
        <div>
          <div style="font-weight:700;color:#fff;margin-bottom:6px;font-size:0.82rem;text-transform:uppercase;">Log Ancaman Terbaru</div>
          <div class="sec-event-list">${eventsHtml}</div>
        </div>
      `;

      bodyEl.querySelectorAll('.sec-unban-btn').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const ip = btn.getAttribute('data-ip');
          const unbanRes = await fetch('/api/admin/security/unban', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${state.adminToken}`,
            },
            body: JSON.stringify({ ip }),
          }).then((r) => r.json());
          if (unbanRes?.success) {
            showToast(`Blokir IP ${ip} dibuka.`);
            loadSec();
          }
        });
      });
    } catch {
      bodyEl.textContent = 'Gagal memuat status keamanan.';
    }
  }

  refreshBtn?.addEventListener('click', loadSec);
  loadSec();
}

function formatRubyMarkdown(raw) {
  const src = String(raw || '');
  const codeBlocks = [];
  const withPlaceholders = src.replace(/```([a-zA-Z0-9_-]*)\r?\n([\s\S]*?)```/g, (_, lang, code) => {
    const idx = codeBlocks.length;
    const label = lang ? `<div class="ruby-code-lang">${esc(lang)}</div>` : '';
    codeBlocks.push(`<div class="ruby-code-wrap">${label}<pre class="ruby-code-block"><code>${esc(code.trimEnd())}</code></pre></div>`);
    return `@@RUBY_CODE_BLOCK_${idx}@@`;
  });

  let html = esc(withPlaceholders)
    .replace(/`([^`\n]+)`/g, '<code class="ruby-inline-code">$1</code>')
    .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*\n]+)\*/g, '<em>$1</em>')
    .replace(/\r?\n/g, '<br>');

  codeBlocks.forEach((block, idx) => {
    html = html.replace(`@@RUBY_CODE_BLOCK_${idx}@@`, block);
  });
  return html;
}

function formatChatTime(ts) {
  if (!ts) return '';
  try {
    return new Date(ts).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

async function initAdminRubyChat() {
  const panel = document.querySelector('.ruby-chat-panel');
  const box = document.getElementById('rubyChatMessages');
  const form = document.getElementById('rubyChatForm');
  const input = document.getElementById('rubyChatInput');
  const sendBtn = document.getElementById('rubyChatSendBtn');
  const statusEl = document.getElementById('rubyChatStatus');
  const expandBtn = document.getElementById('rubyChatExpandBtn');
  const refreshBtn = document.getElementById('rubyChatRefreshBtn');
  const resetBtn = document.getElementById('rubyChatResetBtn');
  const effortEl = document.getElementById('rubyChatEffort');
  const attachBtn = document.getElementById('rubyChatAttachBtn');
  const fileInput = document.getElementById('rubyChatFileInput');
  const previewWrap = document.getElementById('rubyChatImgPreviewWrap');
  const previewImg = document.getElementById('rubyChatImgPreview');
  const removeImgBtn = document.getElementById('rubyChatRemoveImgBtn');

  if (!box || !form || !input) return;

  const resizeInput = () => {
    input.style.height = 'auto';
    input.style.height = `${Math.min(input.scrollHeight, 150)}px`;
  };

  const expandIconSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg><span>Penuh</span>';
  const collapseIconSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg><span>Kecilkan</span>';

  expandBtn?.addEventListener('click', () => {
    if (!panel) return;
    const isFs = panel.classList.toggle('is-fullscreen');
    document.body.classList.toggle('ruby-chat-fs-open', isFs);
    expandBtn.innerHTML = isFs ? collapseIconSvg : expandIconSvg;
    box.scrollTop = box.scrollHeight;
  });

  input.addEventListener('input', resizeInput);

  let pendingImageDataUrl = '';
  let sending = false;
  let pollTimer = null;

  const stopPolling = () => {
    if (pollTimer) {
      clearTimeout(pollTimer);
      pollTimer = null;
    }
  };

  const setBusyUi = (busy, startedAt = 0) => {
    sending = Boolean(busy);
    sendBtn.disabled = sending;
    input.disabled = sending;
    if (statusEl) {
      if (sending) {
        const secs = startedAt ? Math.max(0, Math.floor((Date.now() - startedAt) / 1000)) : 0;
        statusEl.textContent = `MECHA PROCESSING • Ruby sedang berpikir... (${secs}s)`;
      } else {
        statusEl.textContent = 'Terhubung ke sistem inti Ruby (agy) • Siap melayani Komandan tercinta';
      }
    }
  };

  const setPendingImage = (dataUrl) => {
    pendingImageDataUrl = dataUrl || '';
    if (pendingImageDataUrl) {
      previewImg.src = pendingImageDataUrl;
      previewWrap.classList.remove('hidden');
    } else {
      previewImg.src = '';
      previewWrap.classList.add('hidden');
      if (fileInput) fileInput.value = '';
    }
  };

  const renderMessages = (messages = [], activeJob = null, lastError = null) => {
    const hasPending = Boolean(activeJob && activeJob.status === 'processing');
    if (!messages.length && !hasPending && !lastError) {
      box.innerHTML = `
        <div class="ruby-chat-empty">
          <strong>Kyaa~ Halo Komandan tercinta! 💖</strong><br>
          Sabit mecha Ruby sudah standby di Panel Admin VaNime nih~ Mau tanya-tanya, suruh cek server, edit kode, atau ngobrol manja sama Ruby? Ketik aja di bawah ya, Sayangku~ ✨
        </div>
      `;
      return;
    }

    const itemsHtml = messages
      .map(
        (m) => `
          <div class="ruby-msg-row is-user">
            <div class="ruby-msg-bubble is-user">
              <div class="ruby-msg-meta"><span>Owner</span><span>${esc(formatChatTime(m.ts))}</span></div>
              <div class="ruby-msg-text">${esc(m.u).replace(/\r?\n/g, '<br>')}</div>
            </div>
          </div>
          <div class="ruby-msg-row is-ruby">
            <div class="ruby-msg-bubble is-ruby">
              <div class="ruby-msg-meta"><span>Ruby Mecha Maiden</span><span>${esc(formatChatTime(m.ts))}</span></div>
              <div class="ruby-msg-text">${formatRubyMarkdown(m.fullReply || m.a)}</div>
            </div>
          </div>
        `
      )
      .join('');

    let pendingHtml = '';
    if (hasPending) {
      const elapsedSec = Math.max(0, Math.floor((Date.now() - (activeJob.startedAt || Date.now())) / 1000));
      pendingHtml = `
        <div class="ruby-msg-row is-user">
          <div class="ruby-msg-bubble is-user">
            <div class="ruby-msg-meta"><span>Owner</span><span>Baru saja</span></div>
            <div class="ruby-msg-text">${esc(activeJob.u || '').replace(/\r?\n/g, '<br>')}</div>
          </div>
        </div>
        <div class="ruby-msg-row is-ruby">
          <div class="ruby-msg-bubble is-ruby is-thinking">
            <div class="ruby-msg-meta"><span>Ruby Mecha Maiden</span><span>Sedang memproses (${elapsedSec}d)...</span></div>
            <div class="ruby-msg-text">Ehehe~ Tunggu sebentar ya sayang, sabit mecha Ruby lagi merakit jawaban buat Mas... ⚡💖</div>
          </div>
        </div>
      `;
    } else if (lastError?.message) {
      pendingHtml = `
        <div class="ruby-msg-row is-user">
          <div class="ruby-msg-bubble is-user">
            <div class="ruby-msg-meta"><span>Owner</span><span>${esc(formatChatTime(lastError.ts))}</span></div>
            <div class="ruby-msg-text">${esc(lastError.u || '').replace(/\r?\n/g, '<br>')}</div>
          </div>
        </div>
        <div class="ruby-msg-row is-ruby">
          <div class="ruby-msg-bubble is-ruby">
            <div class="ruby-msg-meta"><span>Ruby Mecha Maiden</span><span>Gagal memproses</span></div>
            <div class="ruby-msg-text">Uhh maaf ya sayangku 🥺 Proses sempat terganggu: <code>${esc(lastError.message)}</code></div>
          </div>
        </div>
      `;
    }

    box.innerHTML = itemsHtml + pendingHtml;
    box.scrollTop = box.scrollHeight;
  };

  const schedulePoll = (delayMs = 2000) => {
    stopPolling();
    pollTimer = setTimeout(async () => {
      if (!document.body.contains(box)) {
        stopPolling();
        return;
      }
      await loadHistory(true);
    }, delayMs);
  };

  const loadHistory = async (fromPoll = false) => {
    try {
      const response = await fetch('/api/admin/ruby-chat', {
        headers: { Authorization: `Bearer ${state.adminToken}` },
      });
      const res = await response.json().catch(() => null);
      if (response.status === 401) {
        stopPolling();
        setBusyUi(false);
        box.innerHTML = `<div class="ruby-chat-empty">Sesi Admin berakhir. Silakan login ulang ya sayang~</div>`;
        return;
      }
      if (res?.success) {
        const isBusy = Boolean(res.busy);
        setBusyUi(isBusy, res.activeJob?.startedAt || 0);
        renderMessages(res.messages || [], res.activeJob || null, res.lastError || null);
        if (isBusy) {
          schedulePoll(2500);
        } else {
          stopPolling();
          if (fromPoll && !res.lastError) {
            input.focus();
          }
        }
      } else if (fromPoll) {
        if (statusEl) {
          statusEl.textContent = `Menunggu koneksi ulang... (${res?.error?.message || `HTTP ${response.status}`})`;
        }
        schedulePoll(3500);
      } else {
        box.innerHTML = `<div class="ruby-chat-empty">Gagal memuat riwayat: ${esc(res?.error?.message || `HTTP ${response.status}`)}</div>`;
      }
    } catch (err) {
      if (!fromPoll) {
        box.innerHTML = `<div class="ruby-chat-empty">Gagal memuat riwayat: ${esc(err.message)}</div>`;
      } else {
        schedulePoll(3500);
      }
    }
  };

  refreshBtn?.addEventListener('click', () => {
    loadHistory(false);
  });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && document.body.contains(box) && sending) {
      loadHistory(true);
    }
  });

  attachBtn?.addEventListener('click', () => fileInput?.click());
  removeImgBtn?.addEventListener('click', () => setPendingImage(''));

  fileInput?.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      showToast('Ukuran gambar maksimal 8 MB ya sayang~');
      fileInput.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setPendingImage(String(reader.result || ''));
    reader.readAsDataURL(file);
  });

  input.addEventListener('paste', (e) => {
    const items = Array.from(e.clipboardData?.items || []);
    const imgItem = items.find((it) => it.type.startsWith('image/'));
    if (!imgItem) return;
    const file = imgItem.getAsFile();
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPendingImage(String(reader.result || ''));
    reader.readAsDataURL(file);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      form.requestSubmit();
    }
  });

  resetBtn?.addEventListener('click', async () => {
    if (sending) return;
    const res = await fetch('/api/admin/ruby-chat', {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${state.adminToken}` },
    }).then((r) => r.json());
    if (res?.success) {
      renderMessages([]);
      showToast('Riwayat chat Ruby direset!');
    }
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending) return;
    const text = input.value.trim();
    const imageDataUrl = pendingImageDataUrl;
    if (!text && !imageDataUrl) return;

    const optimisticJob = {
      u: `${imageDataUrl ? '[Mengirim gambar] ' : ''}${text || 'Lihat gambar ini'}`,
      startedAt: Date.now(),
      status: 'processing',
    };

    setBusyUi(true, optimisticJob.startedAt);
    const prevHtml = box.innerHTML;
    const optimisticUser = `
      <div class="ruby-msg-row is-user">
        <div class="ruby-msg-bubble is-user">
          <div class="ruby-msg-meta"><span>Owner</span><span>Baru saja</span></div>
          <div class="ruby-msg-text">${esc(optimisticJob.u).replace(/\r?\n/g, '<br>')}</div>
        </div>
      </div>
      <div class="ruby-msg-row is-ruby">
        <div class="ruby-msg-bubble is-ruby is-thinking">
          <div class="ruby-msg-meta"><span>Ruby Mecha Maiden</span><span>Sedang memproses...</span></div>
          <div class="ruby-msg-text">Ehehe~ Tunggu sebentar ya sayang, sabit mecha Ruby lagi merakit jawaban buat Mas... ⚡💖</div>
        </div>
      </div>
    `;
    if (box.querySelector('.ruby-chat-empty')) {
      box.innerHTML = optimisticUser;
    } else {
      box.insertAdjacentHTML('beforeend', optimisticUser);
    }
    box.scrollTop = box.scrollHeight;

    input.value = '';
    resizeInput();
    setPendingImage('');

    try {
      const res = await fetch('/api/admin/ruby-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${state.adminToken}`,
        },
        body: JSON.stringify({
          text,
          imageDataUrl,
          effort: effortEl?.value || 'medium',
        }),
      }).then((r) => r.json());

      if (!res?.success) {
        throw new Error(res?.error?.message || 'Gagal mengirim pesan.');
      }

      if (res.busy) {
        setBusyUi(true, res.activeJob?.startedAt || optimisticJob.startedAt);
        renderMessages(res.messages || [], res.activeJob || optimisticJob, null);
        schedulePoll(1500);
      } else {
        setBusyUi(false);
        renderMessages(res.messages || []);
        input.focus();
      }
    } catch (err) {
      stopPolling();
      setBusyUi(false);
      box.innerHTML = prevHtml;
      input.value = text;
      resizeInput();
      if (imageDataUrl) setPendingImage(imageDataUrl);
      showToast(err.message || 'Gagal kirim pesan ke Ruby');
    }
  });

  await loadHistory();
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
  activeListTab: 'results', // 'results' | 'favorites' | 'recent' | 'lyrics'
  error: '',
  lyricsTrackId: null,
  lyricsLoading: false,
  lyricsData: null,
  lyricsError: '',
  activeLyricIdx: -1,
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

function findActiveLyricIndex(lines, currentTime) {
  if (!Array.isArray(lines) || !lines.length) return -1;
  const t = Number(currentTime) || 0;
  let active = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].time <= t + 0.15) active = i;
    else break;
  }
  return active;
}

let lyricsScrollRaf = 0;

function smoothScrollLyricsTo(box, targetTop, duration = 480) {
  if (!box) return;
  if (lyricsScrollRaf) {
    cancelAnimationFrame(lyricsScrollRaf);
    lyricsScrollRaf = 0;
  }
  const maxTop = Math.max(0, box.scrollHeight - box.clientHeight);
  const clampedTarget = Math.max(0, Math.min(maxTop, targetTop));
  const startTop = box.scrollTop;
  const delta = clampedTarget - startTop;
  if (Math.abs(delta) < 1) {
    box.scrollTop = clampedTarget;
    return;
  }
  const startTime = performance.now();
  const step = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    box.scrollTop = startTop + delta * eased;
    if (progress < 1) {
      lyricsScrollRaf = requestAnimationFrame(step);
    } else {
      lyricsScrollRaf = 0;
    }
  };
  lyricsScrollRaf = requestAnimationFrame(step);
}

function updateLiveLyricStage(previewEl, focusIdx, instant = false) {
  const stageEl = previewEl?.querySelector('.live-lyric-stage');
  const trackEl = previewEl?.querySelector('.live-lyric-track');
  if (!stageEl || !trackEl) return;

  const items = trackEl.querySelectorAll('.live-lyric-line');
  items.forEach((node) => {
    const idx = Number(node.dataset.liveIdx);
    node.classList.toggle('is-active', idx === focusIdx);
    node.classList.toggle('is-past', idx < focusIdx);
    node.classList.toggle('is-next', idx === focusIdx + 1);
  });

  const activeNode = trackEl.querySelector(`.live-lyric-line[data-live-idx="${focusIdx}"]`);
  if (!activeNode) return;

  const applyTransform = () => {
    const stageH = stageEl.clientHeight || 124;
    const targetY = Math.max(0, activeNode.offsetTop - stageH / 2 + activeNode.offsetHeight / 2);
    if (instant) {
      const prevTransition = trackEl.style.transition;
      trackEl.style.transition = 'none';
      trackEl.style.transform = `translate3d(0, -${targetY}px, 0)`;
      void trackEl.offsetHeight;
      trackEl.style.transition = prevTransition;
    } else {
      trackEl.style.transform = `translate3d(0, -${targetY}px, 0)`;
    }
  };

  if (stageEl.clientHeight === 0) {
    requestAnimationFrame(applyTransform);
  } else {
    applyTransform();
  }
}

function syncLyricsHighlight(currentTime, forceScroll = false) {
  const data = musicState.lyricsData;
  const lines = data?.synced ? data.lines : [];
  const nextIdx = findActiveLyricIndex(lines, currentTime);

  const previewEl = document.getElementById('musicLiveLyricText');
  if (previewEl) {
    const trackKey = musicState.lyricsTrackId || '';
    const modeKey = musicState.lyricsLoading
      ? 'loading'
      : lines.length
        ? `synced:${lines.length}`
        : data?.instrumental
          ? 'inst'
          : data?.plainLyrics
            ? 'plain'
            : data && !data.found
              ? 'notfound'
              : 'idle';
    const baseKey = `${trackKey}|${modeKey}`;
    const isNewStage = previewEl.dataset.lyricBaseKey !== baseKey;

    if (isNewStage) {
      previewEl.dataset.lyricBaseKey = baseKey;
      previewEl.dataset.lyricIdx = '';
      if (musicState.lyricsLoading) {
        previewEl.innerHTML = `<div class="live-lyric-status">Mencari lirik lagu...</div>`;
      } else if (lines.length) {
        previewEl.innerHTML = `
          <div class="live-lyric-stage">
            <div class="live-lyric-track">
              ${lines
                .map(
                  (line, i) =>
                    `<div class="live-lyric-line" data-live-idx="${i}">${esc(line.text || '♪')}</div>`
                )
                .join('')}
            </div>
          </div>
        `;
      } else if (data?.instrumental) {
        previewEl.innerHTML = `<div class="live-lyric-status">Lagu instrumental (tanpa vokal)</div>`;
      } else if (data?.plainLyrics) {
        const snippet = data.plainLyrics
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter(Boolean)
          .slice(0, 3)
          .map((l) => `<div class="live-lyric-main plain">${esc(l)}</div>`)
          .join('');
        previewEl.innerHTML = snippet || `<div class="live-lyric-status">Lirik teks tersedia — ketuk untuk lihat</div>`;
      } else if (data && !data.found) {
        previewEl.innerHTML = `<div class="live-lyric-status">Lirik tidak ditemukan untuk lagu ini</div>`;
      } else {
        previewEl.innerHTML = `<div class="live-lyric-status">Ketuk untuk lihat lirik lagu</div>`;
      }
    }

    if (lines.length) {
      const focusIdx = nextIdx >= 0 ? nextIdx : 0;
      if (isNewStage || previewEl.dataset.lyricIdx !== String(focusIdx)) {
        previewEl.dataset.lyricIdx = String(focusIdx);
        updateLiveLyricStage(previewEl, focusIdx, isNewStage);
      }
    }
  }

  const idxChanged = nextIdx !== musicState.activeLyricIdx;
  musicState.activeLyricIdx = nextIdx;
  if (!idxChanged && !forceScroll) return;

  if (musicState.activeListTab !== 'lyrics') return;
  const box = document.getElementById('musicLyricsScroll');
  if (!box) return;

  box.querySelectorAll('.music-lyric-line').forEach((node) => {
    const idx = Number(node.dataset.lrcIdx);
    node.classList.toggle('active', idx === nextIdx);
    node.classList.toggle('past', nextIdx >= 0 && idx < nextIdx);
  });

  if (nextIdx >= 0) {
    const target = box.querySelector(`.music-lyric-line[data-lrc-idx="${nextIdx}"]`);
    if (target) {
      const boxRect = box.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const targetTop = box.scrollTop + (targetRect.top - boxRect.top) - box.clientHeight / 2 + target.clientHeight / 2;
      if (forceScroll) {
        box.scrollTop = Math.max(0, targetTop);
      } else {
        smoothScrollLyricsTo(box, targetTop, 480);
      }
    }
  }
}

async function loadTrackLyrics(track, force = false) {
  if (!track?.name) return;
  const trackKey = track.id || `${track.artistsText || ''}::${track.name}`;
  if (!force && musicState.lyricsTrackId === trackKey && (musicState.lyricsLoading || musicState.lyricsData)) {
    return;
  }

  musicState.lyricsTrackId = trackKey;
  musicState.lyricsLoading = true;
  musicState.lyricsData = null;
  musicState.lyricsError = '';
  musicState.activeLyricIdx = -1;
  if (state.tab === 'music') {
    syncLyricsHighlight(musicAudio.currentTime || 0);
    if (musicState.activeListTab === 'lyrics') renderMusicView();
  }

  try {
    const params = new URLSearchParams({
      title: track.name || '',
      artist: track.artistsText || '',
      album: track.album || '',
      durationMs: String(track.durationMs || 0),
    });
    const res = await fetch(`/api/music/lyrics?${params.toString()}`).then((r) => r.json());
    if (musicState.lyricsTrackId !== trackKey) return;
    if (!res?.success) {
      throw new Error(res?.error?.message || 'Gagal memuat lirik.');
    }
    musicState.lyricsData = res;
  } catch (err) {
    if (musicState.lyricsTrackId !== trackKey) return;
    musicState.lyricsError = err?.message || 'Gagal mengambil lirik lagu.';
  } finally {
    if (musicState.lyricsTrackId === trackKey) {
      musicState.lyricsLoading = false;
      syncLyricsHighlight(musicAudio.currentTime || 0);
      if (state.tab === 'music' && musicState.activeListTab === 'lyrics') {
        renderMusicView();
      }
    }
  }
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
  syncLyricsHighlight(cur);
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
  loadTrackLyrics(track);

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

function renderMusicLyricsPanel(track) {
  if (!track) {
    return `<div class="empty-state">Putar lagu terlebih dahulu untuk melihat liriknya.</div>`;
  }
  if (musicState.lyricsLoading) {
    return `
      <div class="music-lyrics-loading">
        <div class="skeleton-block skeleton-line"></div>
        <div class="skeleton-block skeleton-line"></div>
        <div class="skeleton-block skeleton-line short"></div>
        <div class="skeleton-block skeleton-line"></div>
        <div class="skeleton-block skeleton-line short"></div>
      </div>
    `;
  }
  if (musicState.lyricsError) {
    return `
      <div class="empty-state">
        <p>${esc(musicState.lyricsError)}</p>
        <button type="button" class="btn btn-primary btn-sm" id="musicReloadLyricsBtn" style="margin-top:10px;">Coba Lagi</button>
      </div>
    `;
  }
  const data = musicState.lyricsData;
  if (!data || !data.found) {
    return `
      <div class="empty-state">
        <p>Lirik untuk <strong>${esc(track.name)}</strong> belum ditemukan di database lirik.</p>
        <button type="button" class="btn btn-ghost btn-sm" id="musicReloadLyricsBtn" style="margin-top:10px;">Cari Ulang Lirik</button>
      </div>
    `;
  }
  if (data.instrumental) {
    return `<div class="empty-state">Lagu ini adalah versi instrumental (tanpa lirik vokal).</div>`;
  }

  const curTime = musicAudio.currentTime || 0;
  const activeIdx = data.synced ? findActiveLyricIndex(data.lines, curTime) : -1;
  musicState.activeLyricIdx = activeIdx;

  return `
    <div class="music-lyrics-panel">
      <div class="music-lyrics-meta">
        <span class="music-lyrics-badge ${data.synced ? 'synced' : ''}">${data.synced ? 'SYNCED LRC' : 'LIRIK TEKS'}</span>
        <span class="music-lyrics-track">${esc(track.name)} &mdash; ${esc(track.artistsText || '-')}</span>
      </div>
      <div class="music-lyrics-scroll" id="musicLyricsScroll">
        ${
          data.synced
            ? data.lines
                .map(
                  (line, i) => `
                  <button type="button" class="music-lyric-line ${i === activeIdx ? 'active' : ''}" data-lrc-idx="${i}" data-lrc-time="${line.time}">
                    <span class="lrc-time">${formatAudioTime(line.time)}</span>
                    <span class="lrc-text">${esc(line.text)}</span>
                  </button>
                `
                )
                .join('')
            : `<div class="music-plain-lyrics">${esc(data.plainLyrics).replace(/\n/g, '<br />')}</div>`
        }
      </div>
    </div>
  `;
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
                <button type="button" class="btn btn-ghost btn-sm ${musicState.activeListTab === 'lyrics' ? 'fav-active' : ''}" id="musicOpenLyricsBtn">
                  <span>Lirik</span>
                </button>
                <a class="btn btn-ghost btn-sm" href="${esc(buildStreamUrl(t, true))}" download>
                  ${ICONS.download} <span>Unduh MP3</span>
                </a>
              </div>

              <button type="button" class="music-live-lyric-bar" id="musicLiveLyricBar" title="Klik untuk buka lirik lengkap">
                <div class="music-live-lyric-head">
                  <span class="music-live-lyric-tag">LIRIK</span>
                  <span class="music-live-lyric-hint">Ketuk untuk lirik penuh &rarr;</span>
                </div>
                <div class="music-live-lyric-text" id="musicLiveLyricText">
                  <div class="live-lyric-status">Mencari lirik lagu...</div>
                </div>
              </button>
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
            <button type="button" class="music-tab-btn ${musicState.activeListTab === 'lyrics' ? 'active' : ''}" data-mtab="lyrics">
              Lirik
            </button>
          </div>

          <div class="music-track-list">
            ${
              musicState.activeListTab === 'lyrics'
                ? renderMusicLyricsPanel(t)
                : musicState.isSearching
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

  const openLyricsTab = () => {
    musicState.activeListTab = 'lyrics';
    if (t && !musicState.lyricsData && !musicState.lyricsLoading) {
      loadTrackLyrics(t);
    }
    renderMusicView();
    document.querySelector('.music-list-card')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  document.getElementById('musicOpenLyricsBtn')?.addEventListener('click', openLyricsTab);
  document.getElementById('musicLiveLyricBar')?.addEventListener('click', openLyricsTab);
  document.getElementById('musicReloadLyricsBtn')?.addEventListener('click', () => {
    if (t) loadTrackLyrics(t, true);
  });

  el.musicView.querySelectorAll('.music-lyric-line[data-lrc-time]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTime = Number(btn.dataset.lrcTime);
      if (Number.isFinite(targetTime) && targetTime >= 0) {
        musicAudio.currentTime = targetTime;
        if (musicAudio.paused) musicAudio.play().catch(() => {});
        syncLyricsHighlight(targetTime);
      }
    });
  });

  if (t) {
    syncLyricsHighlight(curTime, true);
  }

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
