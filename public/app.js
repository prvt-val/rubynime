const STORAGE_KEY = 'rubynime_api_key';
const FAV_KEY = 'rubynime_favorites';
const HIST_KEY = 'rubynime_history';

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
};

const el = {
  navLinks: document.getElementById('navLinks'),
  searchInput: document.getElementById('searchInput'),
  searchBtn: document.getElementById('searchBtn'),
  suggestDropdown: document.getElementById('suggestDropdown'),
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
};

const DAYS = ['senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu', 'minggu', 'random'];
const POPULAR_PERIODS = [
  { id: 'today', label: 'Hari Ini' },
  { id: 'weekly', label: 'Mingguan' },
  { id: 'monthly', label: 'Bulanan' },
  { id: 'all', label: 'Sepanjang Masa' },
];

function getLocalKey() {
  return (localStorage.getItem(STORAGE_KEY) || '').trim();
}

function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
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
    const hist = JSON.parse(localStorage.getItem(HIST_KEY) || '[]').filter(
      (h) => h.episodeId !== entry.episodeId
    );
    hist.unshift({ ...entry, watchedAt: Date.now() });
    localStorage.setItem(HIST_KEY, JSON.stringify(hist.slice(0, 30)));
  } catch {
    // ignore storage quota errors
  }
}

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(HIST_KEY) || '[]');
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
    'https://placehold.co/300x420/121624/9aa3bd?text=No+Poster';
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
    .map(() => '<div class="skeleton"></div>')
    .join('');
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
          ${item.score ? `<span class="card-badge-score">★ ${esc(item.score)}</span>` : ''}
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
        <span class="hero-badge">⚡ Rekomendasi Pilihan</span>
        <h1 class="hero-title">${esc(first.title)}</h1>
        <div class="hero-meta">
          ${first.type ? `<span>📺 ${esc(first.type)}</span>` : ''}
          ${first.score ? `<span>⭐ ${esc(first.score)}</span>` : ''}
          ${first.episode ? `<span>🎞️ ${esc(first.episode)}</span>` : ''}
          ${first.status ? `<span>📌 ${esc(first.status)}</span>` : ''}
        </div>
        <div class="hero-actions">
          <button class="btn btn-primary" id="heroWatchBtn">▶ Tonton Sekarang</button>
          <button class="btn btn-ghost" id="heroRefreshBtn">🎲 Acak Lainnya</button>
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
    <button class="btn btn-ghost btn-sm" data-page-act="prev" ${state.page <= 1 ? 'disabled' : ''}>← Sebelumnya</button>
    <span style="color:var(--text-muted);font-size:0.86rem;">Halaman ${state.page}</span>
    <button class="btn btn-ghost btn-sm" data-page-act="next" ${!hasMore ? 'disabled' : ''}>Berikutnya →</button>
  `;
  el.paginationBottom.innerHTML = html;
  el.paginationTop.innerHTML = `<span style="color:var(--text-muted);font-size:0.84rem;">Hal. ${state.page}</span>`;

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

  if (viewName !== 'watch' && state.hlsInstance) {
    state.hlsInstance.destroy();
    state.hlsInstance = null;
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
    el.subControls.innerHTML = '<span style="color:var(--text-muted);font-size:0.85rem;">Memuat daftar genre...</span>';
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
      el.subControls.innerHTML = `<span style="color:#ff7597;">${esc(err.message)}</span>`;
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
        // Load recommendations in parallel for Hero spotlight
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

async function openDetail(animeId) {
  if (!animeId) return;
  switchView('detail');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  el.detailView.innerHTML = '<div class="empty-state">Memuat detail anime...</div>';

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
        <button class="btn btn-ghost btn-sm" id="backToCatalog">← Kembali ke Katalog</button>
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
            ${episodes.length ? `<button class="btn btn-primary" id="watchFirstBtn">▶ Mulai Nonton</button>` : ''}
            <button class="btn btn-ghost" id="toggleFavBtn">${favActive ? '💖 Tersimpan di Favorit' : '🤍 Tambah ke Favorit'}</button>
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
      e.currentTarget.textContent = nowFav ? '💖 Tersimpan di Favorit' : '🤍 Tambah ke Favorit';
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
      <button class="btn btn-ghost btn-sm" id="backErrBtn">← Kembali</button>
      <div class="empty-state" style="margin-top:16px;">Gagal memuat detail: ${esc(err.message)}</div>
    `;
    document.getElementById('backErrBtn')?.addEventListener('click', () => switchView('catalog'));
  }
}

function extractStreams(data) {
  const streams = [];
  const pushStream = (label, url) => {
    if (url && typeof url === 'string' && !streams.some((s) => s.url === url)) {
      streams.push({ label, url });
    }
  };

  if (!data || typeof data !== 'object') return streams;

  if (typeof data.stream_url === 'string') pushStream('Default', data.stream_url);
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
        const label = [item.server || item.name || item.provider, item.quality || item.resolution]
          .filter(Boolean)
          .join(' • ') || `Server ${streams.length + 1}`;
        pushStream(label, url);
      }
    }
  }

  return streams;
}

function mountPlayer(container, url) {
  if (state.hlsInstance) {
    state.hlsInstance.destroy();
    state.hlsInstance = null;
  }

  if (!url) {
    container.innerHTML = '<div class="empty-state" style="height:100%;display:grid;place-items:center;">URL stream tidak tersedia.</div>';
    return;
  }

  const isDirectVideo = /\.(mp4|webm|m3u8)(\?|$)/i.test(url);
  if (isDirectVideo) {
    container.innerHTML = '<video id="videoPlayer" controls autoplay playsinline></video>';
    const video = document.getElementById('videoPlayer');
    if (url.includes('.m3u8') && window.Hls && window.Hls.isSupported()) {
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

  el.watchView.innerHTML = '<div class="empty-state">Menyiapkan pemutar video...</div>';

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

    const eps = state.currentDetail?.episodes || [];
    const curIdx = eps.findIndex((e) => (e.id || e.slug || e.episode_id) === episodeId);
    const prevEp = curIdx >= 0 && curIdx + 1 < eps.length ? eps[curIdx + 1] : null;
    const nextEp = curIdx > 0 ? eps[curIdx - 1] : null;

    el.watchView.innerHTML = `
      <div style="margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <button class="btn btn-ghost btn-sm" id="backToDetailBtn">← Kembali ke Detail</button>
        <div style="display:flex;gap:8px;">
          ${prevEp ? `<button class="btn btn-ghost btn-sm" id="prevEpBtn">⏮ Ep Sebelumnya</button>` : ''}
          ${nextEp ? `<button class="btn btn-primary btn-sm" id="nextEpBtn">Ep Berikutnya ⏭</button>` : ''}
        </div>
      </div>

      <div class="watch-layout">
        <div>
          <div class="player-box" id="playerBox"></div>
          <div class="player-controls-bar">
            <div>
              <h2 style="font-size:1.1rem;font-family:'Outfit',sans-serif;">${esc(title)}</h2>
              <div style="color:var(--text-muted);font-size:0.82rem;margin-top:2px;">
                ${esc(state.currentDetail?.title || '')}
              </div>
            </div>
            <div>
              <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:6px;">Pilih Server / Resolusi:</div>
              <div class="server-list" id="serverList">
                ${
                  streams.length
                    ? streams
                        .map(
                          (s, idx) =>
                            `<button class="chip ${idx === 0 ? 'active' : ''}" data-stream-url="${esc(s.url)}">${esc(s.label)}</button>`
                        )
                        .join('')
                    : '<span style="color:var(--text-muted);font-size:0.84rem;">Tidak ada server stream ditemukan.</span>'
                }
              </div>
            </div>
          </div>
        </div>

        <aside class="watch-sidebar">
          <h3 style="font-size:1rem;font-family:'Outfit',sans-serif;">Daftar Episode (${eps.length})</h3>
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
    mountPlayer(playerBox, streams[0]?.url || '');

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
        mountPlayer(playerBox, btn.dataset.streamUrl);
      });
    });

    el.watchView.querySelectorAll('[data-watch-ep]').forEach((btn) => {
      btn.addEventListener('click', () => openWatch(btn.dataset.watchEp, btn.dataset.watchTitle));
    });
  } catch (err) {
    el.watchView.innerHTML = `
      <button class="btn btn-ghost btn-sm" id="backErrWatch">← Kembali</button>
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
    state.tab = btn.dataset.tab;
    state.page = 1;
    loadCatalog();
  });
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
  el.apiKeyInput.value = '';
  closeKeyModal();
  loadCatalog();
});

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
  loadCatalog();
}

init();
