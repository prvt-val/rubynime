// Spotify Scraper & Audio Resolver (pure Node ESM using native fetch)
// Mirrors the scraping & fallback strategy of spotify.valen

const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const SPOTIDOWN_ENDPOINT = 'https://spotidown.org/wp-json/test-spotify-downloader/v1/download';
const MAX_AUDIO_BYTES = 50 * 1024 * 1024;
const AUDIO_CACHE_TTL_MS = 15 * 60 * 1000;
const AUDIO_CACHE_MAX_ITEMS = 8;
const LYRICS_CACHE_TTL_MS = 30 * 60 * 1000;
const LYRICS_CACHE_MAX_ITEMS = 100;

const audioCache = new Map();
const lyricsCache = new Map();

function pruneAudioCache() {
  const now = Date.now();
  for (const [key, entry] of audioCache.entries()) {
    if (now - entry.createdAt > AUDIO_CACHE_TTL_MS) {
      audioCache.delete(key);
    }
  }
  while (audioCache.size > AUDIO_CACHE_MAX_ITEMS) {
    const oldestKey = audioCache.keys().next().value;
    if (!oldestKey) break;
    audioCache.delete(oldestKey);
  }
}

export function extractSpotifyTrackId(input) {
  const str = String(input || '').trim();
  if (!str) return null;
  const urlMatch = str.match(/open\.spotify\.com(?:\/[a-z-]+)?\/track\/([A-Za-z0-9]{10,40})/i);
  if (urlMatch) return urlMatch[1];
  const uriMatch = str.match(/spotify:track:([A-Za-z0-9]{10,40})/i);
  if (uriMatch) return uriMatch[1];
  return null;
}

export function normalizeSpotifyTrackUrl(input) {
  const id = extractSpotifyTrackId(input);
  return id ? `https://open.spotify.com/track/${id}` : null;
}

function isValidSpotifyUrl(value) {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.hostname.endsWith('spotify.com') || parsed.hostname === 'open.spotify.com';
  } catch {
    return false;
  }
}

function formatDurationMs(ms) {
  const totalSec = Math.floor(Number(ms || 0) / 1000);
  if (!Number.isFinite(totalSec) || totalSec <= 0) return '-';
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function parseJsonSafe(raw) {
  if (!raw) return null;
  if (typeof raw === 'object') return raw;
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    return JSON.parse(trimmed);
  } catch {
    return null;
  }
}

function decodeHtmlEntities(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function extractSetCookiesFromHeaders(headers) {
  if (!headers) return '';
  const list = typeof headers.getSetCookie === 'function' ? headers.getSetCookie() : [];
  return list
    .map((entry) => String(entry || '').split(';')[0].trim())
    .filter(Boolean)
    .join('; ');
}

function mergeCookies(existing, incoming) {
  const map = new Map();
  for (const src of [existing, incoming]) {
    if (!src || typeof src !== 'string') continue;
    for (const part of src.split(';')) {
      const idx = part.indexOf('=');
      if (idx > 0) {
        const k = part.slice(0, idx).trim();
        const v = part.slice(idx + 1).trim();
        if (k) map.set(k, v);
      }
    }
  }
  return Array.from(map.entries())
    .map(([k, v]) => `${k}=${v}`)
    .join('; ');
}

function extractTokenFromHtml(html) {
  if (typeof html !== 'string' || !html) return null;

  const nextDataMatch = html.match(/<script[^>]*id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/i);
  if (nextDataMatch?.[1]) {
    const nextData = parseJsonSafe(decodeHtmlEntities(nextDataMatch[1]));
    const sessionToken = nextData?.props?.pageProps?.state?.settings?.session?.accessToken;
    if (typeof sessionToken === 'string' && sessionToken) {
      return sessionToken;
    }
  }

  const patterns = [
    /<script[^>]*id="session"[^>]*>([\s\S]*?)<\/script>/i,
    /<script[^>]*id="config"[^>]*>([\s\S]*?)<\/script>/i,
    /<script[^>]*id="initial-state"[^>]*>([\s\S]*?)<\/script>/i,
    /<script[^>]*type="application\/json"[^>]*>([\s\S]*?)<\/script>/gi,
  ];

  for (const re of patterns) {
    if (re.global) {
      let m;
      while ((m = re.exec(html)) !== null) {
        const parsed = parseJsonSafe(decodeHtmlEntities(m[1]));
        if (parsed && typeof parsed === 'object') {
          if (typeof parsed.accessToken === 'string' && parsed.accessToken) return parsed.accessToken;
          if (parsed.session && typeof parsed.session.accessToken === 'string' && parsed.session.accessToken) {
            return parsed.session.accessToken;
          }
        }
      }
    } else {
      const match = html.match(re);
      if (match?.[1]) {
        const parsed = parseJsonSafe(decodeHtmlEntities(match[1]));
        if (parsed && typeof parsed === 'object') {
          if (typeof parsed.accessToken === 'string' && parsed.accessToken) return parsed.accessToken;
          if (parsed.session && typeof parsed.session.accessToken === 'string' && parsed.session.accessToken) {
            return parsed.session.accessToken;
          }
        }
      }
    }
  }

  const inlineMatch = html.match(/"accessToken"\s*:\s*"([A-Za-z0-9._-]{20,})"/);
  return inlineMatch?.[1] ? inlineMatch[1] : null;
}

function extractClientIdFromHtml(html) {
  if (typeof html !== 'string' || !html) return null;
  const nextDataMatch = html.match(/<script[^>]*id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/i);
  if (nextDataMatch?.[1]) {
    const nextData = parseJsonSafe(decodeHtmlEntities(nextDataMatch[1]));
    const cid =
      nextData?.props?.pageProps?.state?.settings?.clientId ||
      nextData?.props?.pageProps?.state?.config?.clientId;
    if (typeof cid === 'string' && cid) return cid;
  }
  const m = html.match(/"clientId"\s*:\s*"([a-f0-9]{32})"/i) || html.match(/client_id=([a-f0-9]{32})/i);
  return m?.[1] ? m[1] : null;
}

function pickCover(sources) {
  if (!Array.isArray(sources)) return null;
  const valid = sources.filter((s) => s && typeof s.url === 'string' && s.url);
  if (!valid.length) return null;
  const sorted = [...valid].sort(
    (a, b) => (Number(b.width || b.height) || 0) - (Number(a.width || a.height) || 0)
  );
  return sorted[0].url;
}

function normalizeSearchItem(node) {
  if (!node || typeof node !== 'object') return null;
  const data = node.data && typeof node.data === 'object' ? node.data : node;
  const uri = typeof data.uri === 'string' ? data.uri : typeof node.uri === 'string' ? node.uri : '';
  const name = typeof data.name === 'string' ? data.name : typeof node.name === 'string' ? node.name : '';

  if (!uri || !name || !uri.startsWith('spotify:')) return null;

  const rawType = data.__typename || node.__typename || '';
  const type =
    rawType ||
    (uri.includes(':track:')
      ? 'Track'
      : uri.includes(':album:')
        ? 'Album'
        : uri.includes(':artist:')
          ? 'Artist'
          : uri.includes(':playlist:')
            ? 'Playlist'
            : uri.includes(':episode:')
              ? 'Episode'
              : uri.includes(':show:')
                ? 'Show'
                : 'Item');

  let artists = [];
  if (Array.isArray(data.artists?.items)) {
    artists = data.artists.items.map((a) => a?.profile?.name || a?.name).filter(Boolean);
  } else if (Array.isArray(data.artists)) {
    artists = data.artists.map((a) => a?.name).filter(Boolean);
  } else if (data.ownerV2?.data?.name) {
    artists = [data.ownerV2.data.name];
  } else if (data.publisher?.name) {
    artists = [data.publisher.name];
  }

  let cover = null;
  if (Array.isArray(data.albumOfTrack?.coverArt?.sources)) {
    cover = pickCover(data.albumOfTrack.coverArt.sources);
  } else if (Array.isArray(data.coverArt?.sources)) {
    cover = pickCover(data.coverArt.sources);
  } else if (Array.isArray(data.visuals?.avatarImage?.sources)) {
    cover = pickCover(data.visuals.avatarImage.sources);
  } else if (Array.isArray(data.images?.items)) {
    cover = pickCover(data.images.items.flatMap((img) => img?.sources || []));
  }

  const durationMs = Number(data.duration?.totalMilliseconds || data.duration_ms || 0);
  const album = data.albumOfTrack?.name || data.album?.name || '';
  const parts = uri.split(':');
  const id = parts[parts.length - 1] || '';
  const entitySegment = parts[1] || 'track';
  const url = id ? `https://open.spotify.com/${entitySegment}/${id}` : '';

  return {
    type: String(type).toLowerCase(),
    id,
    name,
    artists,
    artistsText: artists.join(', ') || '-',
    album,
    durationMs,
    durationText: formatDurationMs(durationMs),
    url,
    uri,
    cover,
  };
}

function collectSearchItemsFromGraphql(payload, limit = 12) {
  const results = [];
  const seen = new Set();

  function pushItem(candidate) {
    if (results.length >= limit) return;
    const normalized = normalizeSearchItem(candidate);
    if (!normalized || normalized.type !== 'track') return;
    if (seen.has(normalized.uri)) return;
    seen.add(normalized.uri);
    results.push(normalized);
  }

  const searchV2 = payload?.data?.searchV2;
  if (searchV2 && typeof searchV2 === 'object') {
    if (Array.isArray(searchV2.tracksV2?.items)) {
      for (const entry of searchV2.tracksV2.items) {
        pushItem(entry?.item || entry);
      }
    }
    if (Array.isArray(searchV2.topResultsV2?.itemsV2)) {
      for (const entry of searchV2.topResultsV2.itemsV2) {
        pushItem(entry?.item || entry);
      }
    }
  }

  function walk(node, depth = 0) {
    if (!node || typeof node !== 'object' || depth > 9 || results.length >= limit) return;
    if (Array.isArray(node)) {
      for (const item of node) {
        if (results.length >= limit) break;
        walk(item, depth + 1);
      }
      return;
    }
    pushItem(node);
    for (const key of Object.keys(node)) {
      if (results.length >= limit) break;
      walk(node[key], depth + 1);
    }
  }

  if (results.length < limit) {
    walk(payload, 0);
  }

  return results.slice(0, limit);
}

async function getAnonymousSession() {
  let cookieString = '';
  let accessToken = null;
  let clientId = null;

  try {
    await fetch('https://open.spotifycdn.com/api/server-time', {
      headers: { 'User-Agent': USER_AGENT, Accept: 'application/json,text/plain,*/*' },
      signal: AbortSignal.timeout(6000),
    });
  } catch {
    // ignore
  }

  const pageCandidates = [
    'https://open.spotify.com/embed/track/7qiZfU4dY1lWllzX7mPBI3',
    'https://open.spotify.com/',
  ];

  for (const pageUrl of pageCandidates) {
    try {
      const pageRes = await fetch(pageUrl, {
        headers: {
          'User-Agent': USER_AGENT,
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9',
        },
        signal: AbortSignal.timeout(10000),
      });
      cookieString = mergeCookies(cookieString, extractSetCookiesFromHeaders(pageRes.headers));
      const html = await pageRes.text();
      if (!clientId) clientId = extractClientIdFromHtml(html);
      if (!accessToken) accessToken = extractTokenFromHtml(html);
      if (accessToken) break;
    } catch {
      // ignore
    }
  }

  if (!accessToken) {
    const tokenEndpoints = [
      'https://open.spotify.com/api/token?reason=init&productType=web-player',
      'https://open.spotify.com/get_access_token?reason=transport&productType=web-player',
      'https://open.spotifycdn.com/api/token',
    ];

    for (const endpoint of tokenEndpoints) {
      try {
        const res = await fetch(endpoint, {
          headers: {
            'User-Agent': USER_AGENT,
            Accept: 'application/json, text/plain, */*',
            Referer: 'https://open.spotify.com/',
            Origin: 'https://open.spotify.com',
            ...(cookieString ? { Cookie: cookieString } : {}),
          },
          signal: AbortSignal.timeout(8000),
        });
        cookieString = mergeCookies(cookieString, extractSetCookiesFromHeaders(res.headers));
        const body = parseJsonSafe(await res.text());
        if (body && typeof body === 'object') {
          if (!accessToken && typeof body.accessToken === 'string' && body.accessToken) {
            accessToken = body.accessToken;
          }
          if (!clientId && typeof body.clientId === 'string' && body.clientId) {
            clientId = body.clientId;
          }
          if (accessToken) break;
        }
      } catch {
        // ignore
      }
    }
  }

  let clientToken = null;
  if (clientId) {
    try {
      const ctRes = await fetch('https://clienttoken.spotify.com/v1/clienttoken', {
        method: 'POST',
        headers: {
          'User-Agent': USER_AGENT,
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Origin: 'https://open.spotify.com',
          Referer: 'https://open.spotify.com/',
        },
        body: JSON.stringify({
          client_data: {
            client_version: '1.2.50.0',
            client_id: clientId,
            js_sdk_data: {
              device_brand: 'unknown',
              device_model: 'unknown',
              os: 'windows',
              os_version: 'NT 10.0',
              device_id: '00000000-0000-4000-8000-000000000000',
              device_type: 'computer',
            },
          },
        }),
        signal: AbortSignal.timeout(8000),
      });
      const ctBody = parseJsonSafe(await ctRes.text());
      if (ctBody?.granted_token?.token) {
        clientToken = ctBody.granted_token.token;
      }
    } catch {
      // ignore
    }
  }

  return { accessToken, clientToken, cookieString };
}

export async function searchSpotify(input, limit = 12) {
  const query = String(input || '').trim();
  const safeLimit = Math.min(20, Math.max(1, Number(limit) || 12));

  if (!query) {
    return { ok: false, status: 400, query, error: 'Query pencarian tidak boleh kosong.' };
  }

  // If user pasted a direct Spotify track URL, fetch metadata directly
  const directTrackId = extractSpotifyTrackId(query);
  if (directTrackId) {
    const meta = await fetchSpotifyTrackMeta(query);
    return {
      ok: true,
      status: 200,
      query,
      count: 1,
      items: [
        {
          type: 'track',
          id: meta.id,
          name: meta.title,
          artists: meta.artists,
          artistsText: meta.artistsText,
          album: '',
          durationMs: meta.durationMs || 0,
          durationText: meta.durationText,
          url: meta.url,
          uri: `spotify:track:${meta.id}`,
          cover: meta.cover,
        },
      ],
    };
  }

  const pathfinderEndpoint = 'https://api-partner.spotify.com/pathfinder/v1/query';

  try {
    const session = await getAnonymousSession();
    let lastStatus = 401;
    let items = [];

    if (session.accessToken) {
      const graphqlHeaders = {
        'User-Agent': USER_AGENT,
        Accept: 'application/json',
        'Content-Type': 'application/json;charset=UTF-8',
        Authorization: `Bearer ${session.accessToken}`,
        'app-platform': 'WebPlayer',
        'spotify-app-version': '1.2.50.0',
        Origin: 'https://open.spotify.com',
        Referer: 'https://open.spotify.com/',
        ...(session.clientToken ? { 'client-token': session.clientToken } : {}),
        ...(session.cookieString ? { Cookie: session.cookieString } : {}),
      };

      const variables = {
        searchTerm: query,
        offset: 0,
        limit: safeLimit,
        numberOfTopResults: safeLimit,
        includeAudiobooks: false,
        includeArtistHasConcertsField: false,
        includePreReleases: false,
        includeLocalConcertsField: false,
      };

      const extensions = {
        persistedQuery: {
          version: 1,
          sha256Hash: 'fcad5a3e0d5af727fb76966f06971c19cfa2275e6ff7671196753e008611873c',
        },
      };

      let apiRes = await fetch(pathfinderEndpoint, {
        method: 'POST',
        headers: graphqlHeaders,
        body: JSON.stringify({ operationName: 'searchDesktop', variables, extensions }),
        signal: AbortSignal.timeout(12000),
      });
      let apiText = await apiRes.text();
      let lastPayload = parseJsonSafe(apiText);

      if (!apiRes.ok || !lastPayload?.data) {
        const getUrl = `${pathfinderEndpoint}?operationName=searchDesktop&variables=${encodeURIComponent(
          JSON.stringify(variables)
        )}&extensions=${encodeURIComponent(JSON.stringify(extensions))}`;
        apiRes = await fetch(getUrl, {
          headers: graphqlHeaders,
          signal: AbortSignal.timeout(12000),
        });
        apiText = await apiRes.text();
        lastPayload = parseJsonSafe(apiText);
      }

      lastStatus = apiRes.status || lastStatus;
      if (lastPayload && typeof lastPayload === 'object') {
        items = collectSearchItemsFromGraphql(lastPayload, safeLimit);
      }

      if (items.length === 0) {
        const webApiUrl = `https://api.spotify.com/v1/search?q=${encodeURIComponent(
          query
        )}&type=track&limit=${safeLimit}`;
        const fallbackRes = await fetch(webApiUrl, {
          headers: {
            'User-Agent': USER_AGENT,
            Accept: 'application/json',
            Authorization: `Bearer ${session.accessToken}`,
            Origin: 'https://open.spotify.com',
            Referer: 'https://open.spotify.com/',
          },
          signal: AbortSignal.timeout(12000),
        });
        lastStatus = fallbackRes.status || lastStatus;
        const fbData = parseJsonSafe(await fallbackRes.text());
        const list = fbData?.tracks?.items;
        if (Array.isArray(list)) {
          items = list
            .filter((entry) => entry && entry.uri && entry.name)
            .slice(0, safeLimit)
            .map((entry) => {
              const artists = Array.isArray(entry.artists) ? entry.artists.map((a) => a?.name).filter(Boolean) : [];
              return {
                type: 'track',
                id: entry.id || String(entry.uri).split(':').pop() || '',
                name: entry.name,
                artists,
                artistsText: artists.join(', ') || '-',
                album: entry.album?.name || '',
                durationMs: Number(entry.duration_ms || 0),
                durationText: formatDurationMs(entry.duration_ms),
                url: entry.id ? `https://open.spotify.com/track/${entry.id}` : '',
                uri: entry.uri,
                cover: Array.isArray(entry.album?.images) ? pickCover(entry.album.images) : null,
              };
            });
        }
      }
    }

    if (items.length === 0) {
      return {
        ok: false,
        status: session.accessToken ? lastStatus || 404 : 401,
        query,
        error: session.accessToken
          ? 'Hasil pencarian lagu kosong atau tidak ditemukan.'
          : 'Gagal mendapatkan sesi Web Player Spotify untuk pencarian.',
      };
    }

    return {
      ok: true,
      status: lastStatus || 200,
      query,
      count: items.length,
      items: items.slice(0, safeLimit),
    };
  } catch (err) {
    return {
      ok: false,
      status: 500,
      query,
      error: err?.message || 'Terjadi kesalahan saat mencari di Spotify.',
    };
  }
}

export async function fetchSpotifyTrackMeta(input) {
  const trackId = extractSpotifyTrackId(input);
  if (!trackId) throw new Error('Link track Spotify tidak valid.');

  const trackUrl = `https://open.spotify.com/track/${trackId}`;
  const embedUrl = `https://open.spotify.com/embed/track/${trackId}`;

  try {
    const res = await fetch(embedUrl, {
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'text/html,application/xhtml+xml',
        Referer: 'https://open.spotify.com/',
      },
      signal: AbortSignal.timeout(15000),
    });
    const html = await res.text();
    const nextMatch = html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
    if (nextMatch?.[1]) {
      const parsed = JSON.parse(nextMatch[1]);
      const entity = parsed?.props?.pageProps?.state?.data?.entity;
      if (entity) {
        const artists = Array.isArray(entity.artists)
          ? entity.artists.map((a) => a?.name).filter(Boolean)
          : [];
        const title = String(entity.name || entity.title || '').trim();
        const cover = entity.visualIdentity?.image?.[0]?.url || null;
        if (title) {
          return {
            id: trackId,
            url: trackUrl,
            title,
            artists,
            artistsText: artists.join(', ') || '-',
            durationMs: Number(entity.duration || 0),
            durationText: formatDurationMs(entity.duration),
            cover,
          };
        }
      }
    }
  } catch {
    // fallback to oembed
  }

  try {
    const oe = await fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(trackUrl)}`, {
      headers: { 'User-Agent': USER_AGENT, Referer: 'https://open.spotify.com/' },
      signal: AbortSignal.timeout(12000),
    });
    const data = await oe.json();
    if (data?.title) {
      return {
        id: trackId,
        url: trackUrl,
        title: String(data.title).trim(),
        artists: [],
        artistsText: '-',
        durationMs: 0,
        durationText: '-',
        cover: data.thumbnail_url || null,
      };
    }
  } catch {
    // ignore
  }

  return {
    id: trackId,
    url: trackUrl,
    title: `Spotify Track (${trackId})`,
    artists: [],
    artistsText: '-',
    durationMs: 0,
    durationText: '-',
    cover: null,
  };
}

function extractUrlCandidate(raw, responseData) {
  if (typeof raw === 'string' && raw.trim()) {
    const str = raw.trim();
    if (/^https?:\/\//i.test(str) || str.startsWith('/') || str.startsWith('data:')) {
      return str;
    }
  }
  if (raw && typeof raw === 'object' && !Buffer.isBuffer(raw)) {
    const keys = ['url', 'download_url', 'downloadUrl', 'stream_url', 'streamUrl', 'link', 'file', 'src'];
    for (const k of keys) {
      if (typeof raw[k] === 'string' && raw[k].trim()) return raw[k].trim();
    }
    if (raw.data && typeof raw.data === 'object') {
      return extractUrlCandidate(raw.data, responseData);
    }
  }
  if (responseData && typeof responseData === 'object' && !Buffer.isBuffer(responseData)) {
    const keys = ['url', 'download_url', 'downloadUrl', 'stream_url', 'streamUrl', 'link', 'file'];
    for (const k of keys) {
      if (typeof responseData[k] === 'string' && responseData[k].trim()) return responseData[k].trim();
    }
  }
  return null;
}

async function fetchBinaryAudio(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT },
    redirect: 'follow',
    signal: AbortSignal.timeout(60000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const contentType = String(res.headers.get('content-type') || 'audio/mpeg').split(';')[0].trim();
  const ab = await res.arrayBuffer();
  const buf = Buffer.from(ab);
  if (/json|html|text\//.test(contentType) || buf.length < 10000) {
    throw new Error('Respons bukan file audio valid.');
  }
  if (buf.length > MAX_AUDIO_BYTES) {
    throw new Error('File audio terlalu besar.');
  }
  return { buffer: buf, contentType: contentType.startsWith('audio/') ? contentType : 'audio/mpeg' };
}

async function fetchAudioFromDavidCyril(spotifyUrl) {
  const apiUrl = `https://apis.davidcyriltech.my.id/spotifydl?url=${encodeURIComponent(spotifyUrl)}`;
  const res = await fetch(apiUrl, {
    headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
    signal: AbortSignal.timeout(20000),
  });
  const data = await res.json();
  const dlUrl = data?.DownloadLink || data?.downloadLink || data?.download_url || data?.url;
  if (!data?.success || !dlUrl || !/^https?:\/\//i.test(String(dlUrl))) {
    throw new Error(data?.message || 'Endpoint utama tidak mengembalikan link download.');
  }
  return fetchBinaryAudio(dlUrl);
}

async function fetchAudioFromSpotidown(spotifyUrl) {
  if (!isValidSpotifyUrl(spotifyUrl)) throw new Error('URL Spotify tidak valid.');
  const res = await fetch(SPOTIDOWN_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json, application/octet-stream, */*',
      Origin: 'https://spotidown.org',
      Referer: 'https://spotidown.org/',
      'User-Agent': USER_AGENT,
    },
    body: JSON.stringify({ spotify_url: spotifyUrl }),
    signal: AbortSignal.timeout(30000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const contentType = String(res.headers.get('content-type') || '').split(';')[0].trim();
  const ab = await res.arrayBuffer();
  const rawBuffer = Buffer.from(ab);

  if (contentType.includes('audio/') || contentType.includes('application/octet-stream')) {
    if (rawBuffer.length >= 10000 && rawBuffer.length <= MAX_AUDIO_BYTES) {
      return { buffer: rawBuffer, contentType: contentType.startsWith('audio/') ? contentType : 'audio/mpeg' };
    }
  }

  const textBody = rawBuffer.toString('utf8');
  const parsedJson = parseJsonSafe(textBody);
  const link = extractUrlCandidate(parsedJson ?? textBody, parsedJson);
  if (!link) throw new Error('Link download spotidown tidak ditemukan.');
  if (link.startsWith('data:')) {
    const buf = Buffer.from(link.slice(link.indexOf(',') + 1), 'base64');
    if (buf.length < 10000 || buf.length > MAX_AUDIO_BYTES) throw new Error('Ukuran audio spotidown tidak valid.');
    return { buffer: buf, contentType: 'audio/mpeg' };
  }
  const absLink = new URL(link, SPOTIDOWN_ENDPOINT).href;
  return fetchBinaryAudio(absLink);
}

async function fetchAudioFromApioval(query) {
  const key = String(process.env.APIOVAL_API_KEY || '').trim();
  const apiUrl =
    `https://apioval.vercel.app/api/play?q=${encodeURIComponent(query)}` +
    (key ? `&apikey=${encodeURIComponent(key)}` : '');
  const res = await fetch(apiUrl, {
    headers: { 'User-Agent': USER_AGENT },
    signal: AbortSignal.timeout(25000),
  });
  const data = await res.json();
  if (!data || data.ok === false) {
    throw new Error(data?.message || data?.error || 'Fallback audio gagal mengambil lagu.');
  }
  const audioUrl = data.audio || data.url || data.download || data.downloadUrl;
  if (!audioUrl || !/^https?:\/\//i.test(String(audioUrl))) {
    throw new Error('Link audio fallback tidak ditemukan.');
  }
  return fetchBinaryAudio(audioUrl);
}

export async function resolveSpotifyAudio(input, metaHint = null) {
  const canonicalUrl = normalizeSpotifyTrackUrl(input) || String(input || '').trim();
  if (!canonicalUrl) throw new Error('URL atau ID track Spotify wajib diisi.');

  pruneAudioCache();
  const cached = audioCache.get(canonicalUrl);
  if (cached && Date.now() - cached.createdAt < AUDIO_CACHE_TTL_MS) {
    return cached;
  }

  const errors = [];

  try {
    const audio = await fetchAudioFromDavidCyril(canonicalUrl);
    const entry = { ...audio, createdAt: Date.now() };
    audioCache.set(canonicalUrl, entry);
    return entry;
  } catch (e) {
    errors.push(`primary: ${e?.message || 'gagal'}`);
  }

  try {
    const audio = await fetchAudioFromSpotidown(canonicalUrl);
    const entry = { ...audio, createdAt: Date.now() };
    audioCache.set(canonicalUrl, entry);
    return entry;
  } catch (e) {
    errors.push(`spotidown: ${e?.message || 'gagal'}`);
  }

  try {
    const meta = metaHint?.title ? metaHint : await fetchSpotifyTrackMeta(canonicalUrl);
    const queryParts = [
      meta?.artistsText && meta.artistsText !== '-' ? meta.artistsText : '',
      meta?.title || '',
    ].filter(Boolean);
    const query = queryParts.join(' - ').trim();
    if (!query || query.startsWith('Spotify Track (')) {
      throw new Error('Gagal mengambil metadata track Spotify.');
    }
    const audio = await fetchAudioFromApioval(query);
    const entry = { ...audio, createdAt: Date.now() };
    audioCache.set(canonicalUrl, entry);
    return entry;
  } catch (e) {
    errors.push(`fallback: ${e?.message || 'gagal'}`);
  }

  throw new Error(`Semua sumber audio Spotify gagal (${errors.join(' | ')})`);
}

function parseLrcLines(lrcText) {
  if (typeof lrcText !== 'string' || !lrcText.trim()) return [];
  const lines = [];
  const tagRegex = /\[(\d{1,3}):(\d{2})(?:\.(\d{1,3}))?\]/g;
  for (const rawLine of lrcText.split(/\r?\n/)) {
    const timestamps = [];
    let match;
    tagRegex.lastIndex = 0;
    while ((match = tagRegex.exec(rawLine)) !== null) {
      const min = Number(match[1]);
      const sec = Number(match[2]);
      const fracRaw = match[3] || '0';
      const frac = Number(fracRaw.padEnd(3, '0')) / 1000;
      timestamps.push(min * 60 + sec + frac);
    }
    if (!timestamps.length) continue;
    const text = rawLine.replace(tagRegex, '').trim();
    if (!text) continue;
    for (const time of timestamps) {
      lines.push({ time, text });
    }
  }
  lines.sort((a, b) => a.time - b.time);
  return lines;
}

function cleanTrackTitleForLyrics(title) {
  return String(title || '')
    .replace(/\s*[\(\[]\s*(feat\.?|ft\.?|with|official|remaster(?:ed)?|live|ver\.?|version|tv size|anime size)[^\)\]]*[\)\]]/gi, '')
    .replace(/\s*-\s*(remaster(?:ed)?|tv size|anime size|single|radio edit|acoustic).*$/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function pickBestLrclibMatch(items) {
  if (!Array.isArray(items) || !items.length) return null;
  const withSynced = items.find((item) => typeof item?.syncedLyrics === 'string' && item.syncedLyrics.trim());
  if (withSynced) return withSynced;
  const withPlain = items.find((item) => typeof item?.plainLyrics === 'string' && item.plainLyrics.trim());
  if (withPlain) return withPlain;
  return items.find((item) => item?.instrumental) || null;
}

async function fetchJsonSafeTimeout(url, timeoutMs = 10000) {
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'VaNime-Music/1.0 (https://e.oval.my.id)',
      Accept: 'application/json',
    },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) return null;
  return res.json().catch(() => null);
}

export async function fetchTrackLyrics({ title = '', artist = '', album = '', durationMs = 0 } = {}) {
  const cleanTitle = String(title || '').trim();
  const cleanArtist = String(artist || '').trim();
  if (!cleanTitle) {
    throw new Error('Judul lagu wajib diisi untuk mencari lirik.');
  }

  const cacheKey = `${cleanArtist.toLowerCase()}::${cleanTitle.toLowerCase()}`;
  const cached = lyricsCache.get(cacheKey);
  if (cached && Date.now() - cached.createdAt < LYRICS_CACHE_TTL_MS) {
    return cached.data;
  }

  const primaryArtist = cleanArtist.split(',')[0].trim();
  const simplifiedTitle = cleanTrackTitleForLyrics(cleanTitle);
  const durationSec = Number(durationMs) > 0 ? Math.round(Number(durationMs) / 1000) : 0;

  let best = null;

  // 1. Exact lookup via LRCLIB /api/get
  if (primaryArtist) {
    const getParams = new URLSearchParams({
      track_name: cleanTitle,
      artist_name: primaryArtist,
    });
    if (album) getParams.set('album_name', String(album).trim());
    if (durationSec > 0) getParams.set('duration', String(durationSec));
    const exact = await fetchJsonSafeTimeout(`https://lrclib.net/api/get?${getParams.toString()}`);
    if (exact && (exact.syncedLyrics || exact.plainLyrics || exact.instrumental)) {
      best = exact;
    }
  }

  // 2. Search by track_name + artist_name
  if (!best) {
    const searchParams = new URLSearchParams({ track_name: simplifiedTitle || cleanTitle });
    if (primaryArtist) searchParams.set('artist_name', primaryArtist);
    const list = await fetchJsonSafeTimeout(`https://lrclib.net/api/search?${searchParams.toString()}`);
    best = pickBestLrclibMatch(list);
  }

  // 3. Broad query fallback (handles Japanese/Romanized title differences)
  if (!best && (simplifiedTitle || cleanTitle)) {
    const broadQuery = [simplifiedTitle || cleanTitle, primaryArtist].filter(Boolean).join(' ');
    const list = await fetchJsonSafeTimeout(`https://lrclib.net/api/search?q=${encodeURIComponent(broadQuery)}`);
    best = pickBestLrclibMatch(list);
  }

  const syncedLines = best?.syncedLyrics ? parseLrcLines(best.syncedLyrics) : [];
  const plainLyrics = typeof best?.plainLyrics === 'string' ? best.plainLyrics.trim() : '';
  const found = Boolean(syncedLines.length || plainLyrics || best?.instrumental);

  const result = {
    found,
    instrumental: Boolean(best?.instrumental),
    synced: syncedLines.length > 0,
    lines: syncedLines,
    plainLyrics,
    trackName: best?.trackName || cleanTitle,
    artistName: best?.artistName || cleanArtist,
    source: 'lrclib',
  };

  while (lyricsCache.size >= LYRICS_CACHE_MAX_ITEMS) {
    const oldest = lyricsCache.keys().next().value;
    if (!oldest) break;
    lyricsCache.delete(oldest);
  }
  lyricsCache.set(cacheKey, { createdAt: Date.now(), data: result });

  return result;
}
