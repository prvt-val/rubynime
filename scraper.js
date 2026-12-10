import dns from 'node:dns/promises';
import net from 'node:net';
import fs from 'node:fs';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';

const MAX_RESPONSE_BYTES = 2_500_000;
const MAX_RAW_PREVIEW_CHARS = 25_000;
const MAX_SELECTOR_ITEMS = 500;
const DEFAULT_TIMEOUT_MS = 20_000;
const CRAWL_TIME_BUDGET_MS = 65_000;
const CRAWL_MAX_PAGES_LIMIT = 50;

const DEFAULT_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  Accept: 'text/html,application/xhtml+xml,application/json,application/xml;q=0.9,*/*;q=0.8',
  'Accept-Language': 'id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7',
};

const NON_HTML_EXT_RE =
  /\.(?:jpg|jpeg|png|gif|webp|svg|ico|bmp|avif|css|js|mjs|map|woff2?|ttf|eot|otf|mp4|webm|m3u8|mpd|mp3|m4a|ogg|wav|pdf|zip|rar|7z|tar|gz|exe|apk|dmg)(?:[?#].*)?$/i;

function isPrivateOrBlockedIp(ip) {
  const clean = String(ip || '').trim().toLowerCase();
  if (!clean) return true;

  if (clean.startsWith('::ffff:')) {
    return isPrivateOrBlockedIp(clean.slice(7));
  }

  if (net.isIPv4(clean)) {
    const parts = clean.split('.').map(Number);
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    return false;
  }

  if (net.isIPv6(clean)) {
    if (clean === '::' || clean === '::1') return true;
    if (clean.startsWith('fc') || clean.startsWith('fd')) return true;
    if (clean.startsWith('fe8') || clean.startsWith('fe9') || clean.startsWith('fea') || clean.startsWith('feb')) {
      return true;
    }
    return false;
  }

  return true;
}

async function assertSafePublicUrl(rawUrl) {
  let parsed;
  try {
    parsed = new URL(String(rawUrl || '').trim());
  } catch {
    throw new Error('URL tidak valid. Pastikan diawali http:// atau https://');
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Hanya protokol http:// dan https:// yang diizinkan.');
  }

  const hostname = parsed.hostname.toLowerCase();
  if (!hostname || hostname === 'localhost' || hostname.endsWith('.local') || hostname.endsWith('.internal')) {
    throw new Error('Hostname lokal/internal tidak diizinkan untuk scraping.');
  }

  if (net.isIP(hostname)) {
    if (isPrivateOrBlockedIp(hostname)) {
      throw new Error('IP privat/loopback tidak diizinkan untuk scraping.');
    }
    return parsed;
  }

  let records;
  try {
    records = await dns.lookup(hostname, { all: true });
  } catch {
    throw new Error(`Domain tidak dapat di-resolve: ${hostname}`);
  }

  if (!records || records.length === 0) {
    throw new Error(`DNS tidak mengembalikan alamat untuk ${hostname}`);
  }

  for (const rec of records) {
    if (isPrivateOrBlockedIp(rec.address)) {
      throw new Error(`Target mengarah ke IP privat/terlarang (${rec.address}).`);
    }
  }

  return parsed;
}

function resolveAbsoluteUrl(candidate, baseUrl) {
  const raw = String(candidate || '').trim();
  if (!raw || raw.startsWith('javascript:') || raw.startsWith('data:') || raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('tel:')) {
    return null;
  }
  try {
    return new URL(raw, baseUrl).href;
  } catch {
    return null;
  }
}

function normalizeCrawlUrl(rawUrl) {
  try {
    const u = new URL(rawUrl);
    u.hash = '';
    return u.href;
  } catch {
    return null;
  }
}

function tryParseJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function normalizeWhitespace(str) {
  return String(str || '').replace(/\s+/g, ' ').trim();
}

function extractMetaTags($, baseUrl) {
  const meta = {
    title: normalizeWhitespace($('title').first().text()),
    description: '',
    canonical: resolveAbsoluteUrl($('link[rel="canonical"]').attr('href'), baseUrl) || '',
    og: {},
    twitter: {},
  };

  $('meta').each((_, el) => {
    const $el = $(el);
    const name = ($el.attr('name') || '').trim().toLowerCase();
    const prop = ($el.attr('property') || '').trim().toLowerCase();
    const content = ($el.attr('content') || '').trim();
    if (!content) return;

    if (name === 'description' && !meta.description) meta.description = content;
    if (prop.startsWith('og:')) {
      meta.og[prop.slice(3)] =
        prop === 'og:image' || prop === 'og:url' || prop === 'og:video'
          ? resolveAbsoluteUrl(content, baseUrl) || content
          : content;
    }
    if (name.startsWith('twitter:')) {
      meta.twitter[name.slice(8)] = content;
    }
  });

  return meta;
}

function extractEmbeddedJson($, html) {
  const embedded = {};

  const nextDataText = $('script#__NEXT_DATA__').first().html();
  if (nextDataText) {
    const parsed = tryParseJson(nextDataText.trim());
    if (parsed !== null) embedded.__NEXT_DATA__ = parsed;
  }

  const universalText = $('script#__UNIVERSAL_DATA_FOR_REHYDRATION__').first().html();
  if (universalText) {
    const parsed = tryParseJson(universalText.trim());
    if (parsed !== null) embedded.__UNIVERSAL_DATA__ = parsed;
  }

  const ldJsonItems = [];
  $('script[type="application/ld+json"]').each((_, el) => {
    const raw = ($(el).html() || '').trim();
    if (!raw) return;
    const parsed = tryParseJson(raw);
    if (parsed !== null) ldJsonItems.push(parsed);
  });
  if (ldJsonItems.length > 0) embedded.jsonLd = ldJsonItems;

  const initialMatch = html.match(/window\.__INITIAL_STATE__\s*=\s*(\{[\s\S]*?\})\s*;\s*(?:<\/script>|window\.)/);
  if (initialMatch?.[1]) {
    const parsed = tryParseJson(initialMatch[1]);
    if (parsed !== null) embedded.__INITIAL_STATE__ = parsed;
  }

  return embedded;
}

function extractTextContent($) {
  const headings = [];
  const seenHeadings = new Set();
  $('h1, h2, h3').each((_, el) => {
    if (headings.length >= 60) return false;
    const text = normalizeWhitespace($(el).text());
    if (text && !seenHeadings.has(text)) {
      seenHeadings.add(text);
      headings.push({ tag: el.tagName?.toLowerCase() || 'h', text });
    }
  });

  const paragraphs = [];
  const seenPara = new Set();
  $('p, article p, main p, li').each((_, el) => {
    if (paragraphs.length >= 80) return false;
    const text = normalizeWhitespace($(el).text());
    if (text.length >= 25 && !seenPara.has(text)) {
      seenPara.add(text);
      paragraphs.push(text);
    }
  });

  return { headings, paragraphs };
}

const VIDEO_EXT_RE = /\.(?:m3u8|mp4|webm|mpd|mov|mkv|ts)(?:[?#].*)?$/i;
const AUDIO_EXT_RE = /\.(?:mp3|m4a|ogg|wav|flac|aac|opus)(?:[?#].*)?$/i;

function extractMediaFromTextBlob(rawBlob, baseUrl, videosSet, audiosSet) {
  if (!rawBlob) return;
  const unescaped = String(rawBlob).replace(/\\\//g, '/');

  const absMediaRegex = /(?:https?:)?\/\/[^\s"'<>\\`]+\.(?:m3u8|mp4|webm|mpd|mov|mkv|mp3|m4a|ogg|wav|flac|aac|opus)(?:\?[^\s"'<>\\`]*)?/gi;
  for (const match of unescaped.matchAll(absMediaRegex)) {
    const abs = resolveAbsoluteUrl(match[0], baseUrl);
    if (!abs) continue;
    if (AUDIO_EXT_RE.test(abs)) {
      if (audiosSet.size < 150) audiosSet.add(abs);
    } else if (VIDEO_EXT_RE.test(abs)) {
      if (videosSet.size < 150) videosSet.add(abs);
    }
  }

  const relMediaRegex = /["']((?:\/|\.\.?\/)[^"'\s<>\\`]+\.(?:m3u8|mp4|webm|mpd|mov|mkv|mp3|m4a|ogg|wav|flac|aac|opus)(?:\?[^"'\s<>\\`]*)?)["']/gi;
  for (const match of unescaped.matchAll(relMediaRegex)) {
    const abs = resolveAbsoluteUrl(match[1], baseUrl);
    if (!abs) continue;
    if (AUDIO_EXT_RE.test(abs)) {
      if (audiosSet.size < 150) audiosSet.add(abs);
    } else if (VIDEO_EXT_RE.test(abs)) {
      if (videosSet.size < 150) videosSet.add(abs);
    }
  }
}

function extractMediaAndHints($, html, baseUrl) {
  const images = new Set();
  const videos = new Set();
  const audios = new Set();
  const iframes = new Set();
  const links = [];
  const seenLinks = new Set();

  $('img').each((_, el) => {
    const src =
      $(el).attr('src') ||
      $(el).attr('data-src') ||
      $(el).attr('data-lazy-src') ||
      $(el).attr('data-original');
    const abs = resolveAbsoluteUrl(src, baseUrl);
    if (abs && images.size < 120) images.add(abs);
  });

  $('video, video source, source[type*="video"], source[type*="mpegURL"], [data-video], [data-mp4]').each((_, el) => {
    const raw = $(el).attr('src') || $(el).attr('data-src') || $(el).attr('data-video') || $(el).attr('data-mp4');
    const abs = resolveAbsoluteUrl(raw, baseUrl);
    if (abs && videos.size < 80) videos.add(abs);
  });

  $('audio, audio source, source[type*="audio"], [data-audio], [data-mp3]').each((_, el) => {
    const raw = $(el).attr('src') || $(el).attr('data-src') || $(el).attr('data-audio') || $(el).attr('data-mp3');
    const abs = resolveAbsoluteUrl(raw, baseUrl);
    if (abs && audios.size < 80) audios.add(abs);
  });

  $('source[src], [data-src]').each((_, el) => {
    const raw = $(el).attr('src') || $(el).attr('data-src');
    const abs = resolveAbsoluteUrl(raw, baseUrl);
    if (!abs) return;
    if (AUDIO_EXT_RE.test(abs) && audios.size < 80) audios.add(abs);
    else if (VIDEO_EXT_RE.test(abs) && videos.size < 80) videos.add(abs);
  });

  $('iframe[src], embed[src], object[data]').each((_, el) => {
    const raw = $(el).attr('src') || $(el).attr('data-src') || $(el).attr('data');
    const abs = resolveAbsoluteUrl(raw, baseUrl);
    if (abs && /^https?:/i.test(abs) && iframes.size < 40) iframes.add(abs);
  });

  extractMediaFromTextBlob(html, baseUrl, videos, audios);

  $('a[href]').each((_, el) => {
    const abs = resolveAbsoluteUrl($(el).attr('href'), baseUrl);
    if (!abs) return;
    if (AUDIO_EXT_RE.test(abs) && audios.size < 120) audios.add(abs);
    if (VIDEO_EXT_RE.test(abs) && videos.size < 120) videos.add(abs);
    if (links.length >= 160 || seenLinks.has(abs)) return;
    seenLinks.add(abs);
    links.push({
      text: normalizeWhitespace($(el).text()).slice(0, 120) || '(tanpa teks)',
      href: abs,
    });
  });

  const apiHints = new Set();
  const apiRegex = /(?:https?:\/\/[^\s"'<>\\]+)?\/(?:api|graphql|v1|v2|wp-json)\/[a-zA-Z0-9_/?=&.%-]+/g;
  for (const match of html.matchAll(apiRegex)) {
    if (apiHints.size >= 60) break;
    const resolved = resolveAbsoluteUrl(match[0], baseUrl) || match[0];
    apiHints.add(resolved);
  }

  return {
    images: [...images],
    videos: [...videos],
    audios: [...audios],
    iframes: [...iframes],
    links,
    apiHints: [...apiHints],
  };
}

function extractPaginationAndInternalLinks($, baseUrl, targetOrigin) {
  const priorityNext = [];
  const internalLinks = [];
  const seen = new Set();

  const pushUnique = (arr, rawHref) => {
    const abs = resolveAbsoluteUrl(rawHref, baseUrl);
    if (!abs) return;
    const norm = normalizeCrawlUrl(abs);
    if (!norm || seen.has(norm) || NON_HTML_EXT_RE.test(norm)) return;
    try {
      const parsed = new URL(norm);
      if (parsed.origin !== targetOrigin) return;
    } catch {
      return;
    }
    seen.add(norm);
    arr.push(norm);
  };

  $('link[rel="next"], a[rel="next"], .next a, a.next, .pagination a, .pager a, a[aria-label*="Next" i], a[title*="Next" i]').each(
    (_, el) => {
      pushUnique(priorityNext, $(el).attr('href'));
    }
  );

  $('a[href]').each((_, el) => {
    const href = $(el).attr('href');
    const txt = normalizeWhitespace($(el).text()).toLowerCase();
    if (/^(next|selanjutnya|berikutnya|more|»|›|>|\d+)$/.test(txt) || /[?&/](?:page|p|hal)=?\d+/i.test(String(href || ''))) {
      pushUnique(priorityNext, href);
    } else {
      pushUnique(internalLinks, href);
    }
  });

  return [...priorityNext, ...internalLinks];
}

function runSelectorExtraction($, selector, attr, baseUrl, pageUrl) {
  const cleanSelector = String(selector || '').trim();
  if (!cleanSelector) return { selector: '', attr: attr || 'text', totalMatched: 0, count: 0, items: [] };

  let matched;
  try {
    matched = $(cleanSelector);
  } catch (err) {
    throw new Error(`CSS Selector tidak valid: ${err.message}`);
  }

  const mode = String(attr || 'text').trim() || 'text';
  const items = [];

  matched.each((idx, el) => {
    if (idx >= MAX_SELECTOR_ITEMS) return false;
    const $el = $(el);
    let value = '';
    if (mode === 'text') {
      value = normalizeWhitespace($el.text());
    } else if (mode === 'html') {
      value = ($el.html() || '').trim();
    } else {
      const rawAttr = $el.attr(mode) || '';
      value =
        mode === 'href' || mode === 'src'
          ? resolveAbsoluteUrl(rawAttr, baseUrl) || rawAttr
          : rawAttr;
    }

    items.push({
      index: idx + 1,
      tag: el.tagName?.toLowerCase() || 'node',
      value,
      href: resolveAbsoluteUrl($el.attr('href'), baseUrl) || undefined,
      src: resolveAbsoluteUrl($el.attr('src') || $el.attr('data-src'), baseUrl) || undefined,
      pageUrl,
    });
  });

  return {
    selector: cleanSelector,
    attr: mode,
    totalMatched: matched.length,
    count: items.length,
    items,
  };
}

function parseScrapeInstruction(rawInstruction, explicitSelector, explicitAttr, explicitCrawlAll, explicitMaxPages) {
  const raw = String(rawInstruction || '').trim();
  const lower = raw.toLowerCase();

  let mode = 'auto';
  let filterKeyword = '';
  let selector = String(explicitSelector || '').trim();
  let attr = String(explicitAttr || 'text').trim() || 'text';

  if (/\b(ambil\s+semuanya|semua\s+data|all\s+data|full|lengkap)\b/.test(lower) || lower === 'semuanya' || lower === 'semua' || lower === 'all') {
    mode = 'all';
  } else if (/\b(ambil\s+gambar|gambar|foto|images?)\b/.test(lower)) {
    mode = 'images';
  } else if (/\b(ambil\s+audio|ambil\s+mp3|audio|mp3|lagu|musik|suara)\b/.test(lower) && !/\b(mp4|video)\b/.test(lower)) {
    mode = 'audios';
  } else if (/\b(ambil\s+video|ambil\s+mp4|video|stream|m3u8|mp4)\b/.test(lower)) {
    mode = 'videos';
  } else if (/\b(ambil\s+api|api|endpoint|json|graphql)\b/.test(lower)) {
    mode = 'api';
  } else if (/\b(ambil\s+link|links?|url|tautan)\b/.test(lower)) {
    mode = 'links';
  } else if (/\b(ambil\s+teks|teks|artikel|heading|judul)\b/.test(lower)) {
    mode = 'text';
  } else if (/\b(raw|html|source)\b/.test(lower)) {
    mode = 'raw';
  }

  const filterMatch = raw.match(/(?:cari|filter)\s+(.+?)(?=\s+(?:semua\s+halaman|max=\d+|\d+\s+halaman)|$)/i);
  if (filterMatch?.[1]) {
    mode = 'filter';
    filterKeyword = filterMatch[1].trim().toLowerCase();
  }

  const selMatch = raw.match(/selector\s+([^\s@]+(?:\s+[^\s@]+)*?)(?:\s+@(text|html|href|src|data-src))?(?=\s+(?:semua\s+halaman|max=\d+|\d+\s+halaman)|$)/i);
  if (selMatch?.[1] && !selector) {
    selector = selMatch[1].trim();
    if (selMatch[2]) attr = selMatch[2].toLowerCase();
    mode = 'selector';
  }

  let maxPages = Number(explicitMaxPages) || 20;
  const maxMatch = raw.match(/(?:max\s*=?\s*(\d+)|(\d+)\s+halaman)/i);
  if (maxMatch) {
    maxPages = Number(maxMatch[1] || maxMatch[2]) || maxPages;
  }
  maxPages = Math.min(CRAWL_MAX_PAGES_LIMIT, Math.max(1, maxPages));

  const wantsSinglePage = /\b(1\s+halaman|single\s+page)\b/.test(lower);
  const instructionWantsCrawl =
    /\b(semua\s+halaman|all\s+pages|crawl|multi\s*page)\b/.test(lower) ||
    (mode === 'all' && !wantsSinglePage);

  const crawlAll = Boolean(explicitCrawlAll || instructionWantsCrawl) && !wantsSinglePage && maxPages > 1;

  return {
    raw,
    mode,
    filterKeyword,
    selector,
    attr,
    crawlAll,
    maxPages: crawlAll ? maxPages : 1,
  };
}

async function fetchSinglePage(targetHref, method, headers, body, timeoutMs) {
  const fetchOpts = {
    method,
    headers,
    redirect: 'follow',
    signal: AbortSignal.timeout(timeoutMs),
  };

  if (method === 'POST' && body !== undefined && body !== null && String(body).trim() !== '') {
    fetchOpts.body = typeof body === 'string' ? body : JSON.stringify(body);
    if (!Object.keys(headers).some((k) => k.toLowerCase() === 'content-type')) {
      headers['Content-Type'] = 'application/json';
    }
  }

  const startedAt = Date.now();
  const res = await fetch(targetHref, fetchOpts);
  const buf = Buffer.from(await res.arrayBuffer());
  const elapsedMs = Date.now() - startedAt;

  if (buf.length > MAX_RESPONSE_BYTES) {
    throw new Error(`Ukuran respons terlalu besar (${(buf.length / 1024 / 1024).toFixed(2)} MB, maks 2.5 MB).`);
  }

  const contentType = res.headers.get('content-type') || '';
  const text = buf.toString('utf-8');
  const finalUrl = res.url || targetHref;
  const responseHeaders = Object.fromEntries(res.headers.entries());

  const directJson = contentType.includes('json') || text.trim().startsWith('{') || text.trim().startsWith('[');
  const parsedJson = directJson ? tryParseJson(text.trim()) : null;

  return {
    ok: res.ok,
    status: res.status,
    statusText: res.statusText,
    finalUrl,
    elapsedMs,
    byteLength: buf.length,
    contentType,
    responseHeaders,
    text,
    parsedJson,
  };
}

async function fetchSitemapUrls(origin, headers, limit = 40) {
  try {
    const res = await fetch(`${origin}/sitemap.xml`, {
      method: 'GET',
      headers,
      redirect: 'follow',
      signal: AbortSignal.timeout(6_000),
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const urls = [];
    const seen = new Set();
    for (const m of xml.matchAll(/<loc>\s*(https?:\/\/[^<\s]+)\s*<\/loc>/gi)) {
      const norm = normalizeCrawlUrl(m[1]);
      if (!norm || seen.has(norm) || NON_HTML_EXT_RE.test(norm)) continue;
      try {
        if (new URL(norm).origin !== origin) continue;
      } catch {
        continue;
      }
      seen.add(norm);
      urls.push(norm);
      if (urls.length >= limit) break;
    }
    return urls;
  } catch {
    return [];
  }
}

/**
 * Scrape target URL (or multi-page crawl across pagination, internal links, and sitemap)
 * with instruction support, JSON/embedded-script detection, metadata parsing, and Cheerio selector.
 */
export async function runAdminScrape(options = {}) {
  const targetParsed = await assertSafePublicUrl(options.url);
  const method = String(options.method || 'GET').toUpperCase() === 'POST' ? 'POST' : 'GET';
  const timeoutMs = Math.min(30_000, Math.max(3_000, Number(options.timeoutMs) || DEFAULT_TIMEOUT_MS));

  const parsedInstr = parseScrapeInstruction(
    options.instruction,
    options.selector,
    options.attr,
    options.crawlAll,
    options.maxPages
  );

  const customHeaders = {};
  if (options.headers && typeof options.headers === 'object' && !Array.isArray(options.headers)) {
    for (const [k, v] of Object.entries(options.headers)) {
      if (k && v !== undefined && v !== null) {
        customHeaders[String(k).trim()] = String(v);
      }
    }
  }

  const headers = {
    ...DEFAULT_HEADERS,
    Referer: `${targetParsed.origin}/`,
    ...customHeaders,
  };
  if (method === 'POST' && !headers.Origin) {
    headers.Origin = targetParsed.origin;
  }

  const crawlStartedAt = Date.now();
  const firstPage = await fetchSinglePage(targetParsed.href, method, headers, options.body, timeoutMs);

  const imagesSet = new Set();
  const videosSet = new Set();
  const audiosSet = new Set();
  const iframesSet = new Set();
  const apiHintsSet = new Set();
  const linksList = [];
  const seenLinks = new Set();
  const headingsList = [];
  const seenHeadings = new Set();
  const paragraphsList = [];
  const seenParagraphs = new Set();
  const selectorItems = [];
  let totalSelectorMatched = 0;

  let firstMeta = null;
  let firstEmbedded = {};
  const crawledPages = [];
  const visited = new Set();
  const queue = [];

  const firstNorm = normalizeCrawlUrl(firstPage.finalUrl) || normalizeCrawlUrl(targetParsed.href);
  if (firstNorm) visited.add(firstNorm);

  const processHtmlPage = (pageRes, pageUrl, isFirst) => {
    const pageMeta = {
      url: pageUrl,
      finalUrl: pageRes.finalUrl,
      status: pageRes.status,
      elapsedMs: pageRes.elapsedMs,
      byteLength: pageRes.byteLength,
      title: '',
    };

    if (pageRes.parsedJson !== null) {
      pageMeta.title = '(JSON Response)';
      extractMediaFromTextBlob(pageRes.text, pageRes.finalUrl, videosSet, audiosSet);
      crawledPages.push(pageMeta);
      return [];
    }

    const $ = cheerio.load(pageRes.text);
    const meta = extractMetaTags($, pageRes.finalUrl);
    pageMeta.title = meta.title || '(tanpa judul)';
    const embedded = extractEmbeddedJson($, pageRes.text);
    const media = extractMediaAndHints($, pageRes.text, pageRes.finalUrl);
    const textExtract = extractTextContent($);

    if (isFirst) {
      firstMeta = meta;
      firstEmbedded = embedded;
    }

    for (const img of media.images) {
      if (imagesSet.size < 500) imagesSet.add(img);
    }
    for (const vid of media.videos) {
      if (videosSet.size < 200) videosSet.add(vid);
    }
    for (const aud of media.audios) {
      if (audiosSet.size < 200) audiosSet.add(aud);
    }
    for (const ifr of media.iframes) {
      if (iframesSet.size < 100) iframesSet.add(ifr);
    }
    for (const api of media.apiHints) {
      if (apiHintsSet.size < 150) apiHintsSet.add(api);
    }
    for (const lnk of media.links) {
      if (linksList.length < 500 && !seenLinks.has(lnk.href)) {
        seenLinks.add(lnk.href);
        linksList.push(lnk);
      }
    }
    for (const h of textExtract.headings) {
      if (headingsList.length < 150 && !seenHeadings.has(h.text)) {
        seenHeadings.add(h.text);
        headingsList.push(h);
      }
    }
    for (const p of textExtract.paragraphs) {
      if (paragraphsList.length < 200 && !seenParagraphs.has(p)) {
        seenParagraphs.add(p);
        paragraphsList.push(p);
      }
    }

    if (parsedInstr.selector) {
      const selRes = runSelectorExtraction($, parsedInstr.selector, parsedInstr.attr, pageRes.finalUrl, pageRes.finalUrl);
      totalSelectorMatched += selRes.totalMatched;
      for (const item of selRes.items) {
        if (selectorItems.length >= MAX_SELECTOR_ITEMS) break;
        selectorItems.push({ ...item, index: selectorItems.length + 1 });
      }
    }

    crawledPages.push(pageMeta);

    if (parsedInstr.crawlAll) {
      return extractPaginationAndInternalLinks($, pageRes.finalUrl, targetParsed.origin);
    }
    return [];
  };

  const initialLinks = processHtmlPage(firstPage, targetParsed.href, true);
  let truncatedByTime = false;

  if (parsedInstr.crawlAll && method === 'GET' && firstPage.parsedJson === null) {
    for (const u of initialLinks) {
      if (!visited.has(u) && !queue.includes(u)) queue.push(u);
    }

    if (queue.length < parsedInstr.maxPages) {
      const sitemapUrls = await fetchSitemapUrls(targetParsed.origin, headers, parsedInstr.maxPages * 2);
      for (const u of sitemapUrls) {
        if (!visited.has(u) && !queue.includes(u)) queue.push(u);
      }
    }

    while (queue.length > 0 && crawledPages.length < parsedInstr.maxPages) {
      if (Date.now() - crawlStartedAt > CRAWL_TIME_BUDGET_MS) {
        truncatedByTime = true;
        break;
      }

      const nextUrl = queue.shift();
      if (!nextUrl || visited.has(nextUrl)) continue;
      visited.add(nextUrl);

      try {
        await new Promise((r) => setTimeout(r, 120));
        const pageRes = await fetchSinglePage(nextUrl, 'GET', headers, undefined, Math.min(timeoutMs, 12_000));
        const finalNorm = normalizeCrawlUrl(pageRes.finalUrl);
        if (finalNorm && finalNorm !== nextUrl && visited.has(finalNorm)) {
          continue;
        }
        if (finalNorm) visited.add(finalNorm);

        const discovered = processHtmlPage(pageRes, nextUrl, false);
        for (const u of discovered) {
          if (!visited.has(u) && !queue.includes(u) && queue.length < 250) {
            queue.push(u);
          }
        }
      } catch (err) {
        crawledPages.push({
          url: nextUrl,
          finalUrl: nextUrl,
          status: 0,
          elapsedMs: 0,
          byteLength: 0,
          title: `(Error: ${err?.message || 'gagal'})`,
        });
      }
    }
  }

  let images = [...imagesSet];
  let videos = [...videosSet];
  let audios = [...audiosSet];
  const iframes = [...iframesSet];
  let links = linksList;
  let apiHints = [...apiHintsSet];
  let headings = headingsList;
  let paragraphs = paragraphsList;

  if (parsedInstr.mode === 'filter' && parsedInstr.filterKeyword) {
    const kw = parsedInstr.filterKeyword;
    images = images.filter((u) => u.toLowerCase().includes(kw));
    videos = videos.filter((u) => u.toLowerCase().includes(kw));
    audios = audios.filter((u) => u.toLowerCase().includes(kw));
    links = links.filter((l) => l.text.toLowerCase().includes(kw) || l.href.toLowerCase().includes(kw));
    headings = headings.filter((h) => h.text.toLowerCase().includes(kw));
    paragraphs = paragraphs.filter((p) => p.toLowerCase().includes(kw));
  }

  const totalBytes = crawledPages.reduce((acc, p) => acc + (p.byteLength || 0), 0) || firstPage.byteLength;
  const totalElapsedMs = Date.now() - crawlStartedAt;

  const blockedHint =
    firstPage.status === 403 ||
    firstPage.status === 429 ||
    /cf-ray|cloudflare|attention required|verify you are human|captcha/i.test(
      `${firstPage.responseHeaders.server || ''} ${firstPage.text.slice(0, 3000)}`
    );

  return {
    ok: firstPage.ok,
    status: firstPage.status,
    statusText: firstPage.statusText,
    method,
    requestedUrl: targetParsed.href,
    finalUrl: firstPage.finalUrl,
    redirected: firstPage.finalUrl !== targetParsed.href,
    elapsedMs: totalElapsedMs,
    byteLength: totalBytes,
    contentType: firstPage.contentType,
    blockedHint,
    responseHeaders: firstPage.responseHeaders,
    isJson: firstPage.parsedJson !== null,
    jsonData: firstPage.parsedJson,
    meta: firstMeta,
    embeddedJson: firstEmbedded,
    media: {
      images,
      videos,
      audios,
      iframes,
      links,
      apiHints,
    },
    textExtract: {
      headings,
      paragraphs,
    },
    selectorResult: {
      selector: parsedInstr.selector,
      attr: parsedInstr.attr,
      totalMatched: totalSelectorMatched,
      count: selectorItems.length,
      items: selectorItems,
    },
    instruction: parsedInstr,
    crawl: {
      enabled: parsedInstr.crawlAll,
      pagesCrawled: crawledPages.length,
      maxPages: parsedInstr.maxPages,
      queuedRemaining: queue.length,
      truncatedByTime,
      pages: crawledPages,
    },
    rawPreview: firstPage.text.slice(0, MAX_RAW_PREVIEW_CHARS),
    rawTruncated: firstPage.text.length > MAX_RAW_PREVIEW_CHARS,
  };
}

const __scraperDir = path.dirname(fileURLToPath(import.meta.url));
const BOT_IDK_DIR = path.resolve(__scraperDir, '../idk');
const ALLOWED_PLUGIN_FOLDERS = new Set([
  'tools',
  'download',
  'info',
  'ai',
  'convert',
  'fun',
  'utilitas',
  'owner',
  'teks',
]);

function normalizeCommandList(rawCmds, fallbackHost = 'webscrape') {
  const arr = Array.isArray(rawCmds)
    ? rawCmds
    : String(rawCmds || '')
        .split(/[,\s]+/)
        .filter(Boolean);
  const cleaned = arr
    .map((c) => String(c || '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, ''))
    .filter(Boolean);
  if (cleaned.length) return [...new Set(cleaned)];
  const base = String(fallbackHost || 'webscrape')
    .toLowerCase()
    .replace(/^www\./, '')
    .split('.')[0]
    .replace(/[^a-z0-9_-]/g, '');
  return [base ? `scrape_${base}` : 'scrape_web'];
}

/**
 * Membangkitkan kode plugin bot WhatsApp format Valen (ESM) dari konfigurasi & hasil scrape.
 */
export function buildValenPluginCode(options = {}) {
  const targetUrl = String(options.url || '').trim();
  if (!targetUrl) {
    throw new Error('Target URL wajib diisi untuk membuat plugin.');
  }
  let parsedTarget;
  try {
    parsedTarget = new URL(targetUrl);
  } catch {
    throw new Error('Format Target URL tidak valid.');
  }

  const parsedInstr = parseScrapeInstruction(
    options.instruction,
    options.selector,
    options.attr,
    options.crawlAll,
    options.maxPages
  );

  const cmds = normalizeCommandList(options.cmds, parsedTarget.hostname);
  const desk = String(options.desk || `Scrape data dari ${parsedTarget.hostname}`).trim().slice(0, 140);
  const ownerOnly = Boolean(options.ownerOnly);
  const method = String(options.method || 'GET').toUpperCase() === 'POST' ? 'POST' : 'GET';
  const selector = parsedInstr.selector;
  const attr = ['text', 'html', 'href', 'src', 'data-src'].includes(parsedInstr.attr) ? parsedInstr.attr : 'text';
  const filterKeyword = parsedInstr.filterKeyword;
  const crawlAll = parsedInstr.crawlAll;
  const maxPages = parsedInstr.maxPages;
  const customHeaders = options.headers && typeof options.headers === 'object' ? options.headers : {};
  const postBody = options.body !== undefined && options.body !== null ? String(options.body) : '';

  const fallbackAudios = Array.isArray(options.fallbackAudios)
    ? options.fallbackAudios.filter((u) => typeof u === 'string' && /^https?:/i.test(u)).slice(0, 30)
    : [];
  const fallbackVideos = Array.isArray(options.fallbackVideos)
    ? options.fallbackVideos.filter((u) => typeof u === 'string' && /^https?:/i.test(u)).slice(0, 30)
    : [];
  const fallbackImages = Array.isArray(options.fallbackImages)
    ? options.fallbackImages.filter((u) => typeof u === 'string' && /^https?:/i.test(u)).slice(0, 30)
    : [];

  let mode = String(options.mode || 'auto').toLowerCase();
  const selectorTargetsAudio =
    Boolean(selector) && /(?:audio|mp3|m4a|ogg|wav|flac|aac|opus)/i.test(selector);
  const selectorTargetsVideo =
    Boolean(selector) && !selectorTargetsAudio && /(?:video|mp4|m3u8|webm|mpd)/i.test(selector);
  if (mode === 'auto') {
    if (options.isJson) mode = 'json';
    else if (parsedInstr.mode && parsedInstr.mode !== 'auto') mode = parsedInstr.mode;
    else if (selectorTargetsAudio) mode = 'audios';
    else if (selectorTargetsVideo) mode = 'videos';
    else if (options.aiMode && fallbackAudios.length && fallbackAudios.length >= fallbackVideos.length) mode = 'audios';
    else if (options.aiMode && fallbackVideos.length > fallbackAudios.length) mode = 'videos';
    else if (selector) mode = 'selector';
    else if (fallbackAudios.length && fallbackAudios.length >= fallbackVideos.length) mode = 'audios';
    else if (fallbackVideos.length > fallbackAudios.length) mode = 'videos';
    else mode = 'text';
  }
  if (mode === 'raw') mode = 'text';

  const isMediaMode = mode === 'audios' || mode === 'videos' || mode === 'images';
  const fallbackList =
    mode === 'audios' ? fallbackAudios : mode === 'videos' ? fallbackVideos : mode === 'images' ? fallbackImages : [];

  const needsCheerio = mode !== 'json';
  const headerObj = {
    'User-Agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    Accept: 'text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8',
    'Accept-Language': 'id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7',
    Referer: `${parsedTarget.origin}/`,
    ...customHeaders,
  };

  const lines = [];
  if (needsCheerio) {
    lines.push('import * as cheerio from "cheerio";');
    lines.push('');
  }
  lines.push(`const DEFAULT_URL = ${JSON.stringify(parsedTarget.href)};`);
  lines.push(`const DEFAULT_METHOD = ${JSON.stringify(method)};`);
  if (selector) lines.push(`const DEFAULT_SELECTOR = ${JSON.stringify(selector)};`);
  if (selector) lines.push(`const DEFAULT_ATTR = ${JSON.stringify(attr)};`);
  if (mode === 'filter' && filterKeyword) {
    lines.push(`const DEFAULT_FILTER = ${JSON.stringify(filterKeyword)};`);
  }
  if (crawlAll || mode === 'crawl') lines.push(`const MAX_CRAWL_PAGES = ${maxPages};`);
  lines.push(`const REQUEST_HEADERS = ${JSON.stringify(headerObj, null, 2)};`);
  if (method === 'POST' && postBody) {
    lines.push(`const DEFAULT_BODY = ${JSON.stringify(postBody)};`);
  }
  if (isMediaMode && fallbackList.length) {
    lines.push(`const FALLBACK_MEDIA = ${JSON.stringify(fallbackList, null, 2)};`);
  }
  lines.push('');

  if (isMediaMode) {
    lines.push('const MAX_MEDIA_BYTES = 50 * 1024 * 1024;');
    lines.push('const MAX_AUDIO_DIRECT_BYTES = 25 * 1024 * 1024;');
    lines.push('');
    lines.push('function pickFileName(mediaUrl, fallbackExt) {');
    lines.push('  try {');
    lines.push('    const p = new URL(mediaUrl).pathname.split("/").filter(Boolean).pop() || "";');
    lines.push('    const clean = decodeURIComponent(p).replace(/[^a-zA-Z0-9._-]/g, "_");');
    lines.push('    if (clean && clean.includes(".")) return clean.slice(0, 80);');
    lines.push('  } catch {}');
    lines.push('  return `media_${Date.now()}.${fallbackExt}`;');
    lines.push('}');
    lines.push('');
    lines.push('function guessMediaMime(mediaUrl, headerMime, kind) {');
    lines.push('  const u = String(mediaUrl || "").toLowerCase();');
    lines.push('  if (kind === "audio") {');
    lines.push('    if (/\\.m4a(?:[?#]|$)/.test(u)) return "audio/mp4";');
    lines.push('    if (/\\.(?:ogg|opus)(?:[?#]|$)/.test(u)) return "audio/ogg; codecs=opus";');
    lines.push('    if (/\\.wav(?:[?#]|$)/.test(u)) return "audio/wav";');
    lines.push('    if (/\\.flac(?:[?#]|$)/.test(u)) return "audio/flac";');
    lines.push('    if (/\\.aac(?:[?#]|$)/.test(u)) return "audio/aac";');
    lines.push('    if (headerMime && headerMime.startsWith("audio/")) return headerMime.split(";")[0];');
    lines.push('    return "audio/mpeg";');
    lines.push('  }');
    lines.push('  if (kind === "video") {');
    lines.push('    if (/\\.webm(?:[?#]|$)/.test(u)) return "video/webm";');
    lines.push('    if (/\\.mov(?:[?#]|$)/.test(u)) return "video/quicktime";');
    lines.push('    if (/\\.mkv(?:[?#]|$)/.test(u)) return "video/x-matroska";');
    lines.push('    if (headerMime && headerMime.startsWith("video/")) return headerMime.split(";")[0];');
    lines.push('    return "video/mp4";');
    lines.push('  }');
    lines.push('  if (headerMime && headerMime.startsWith("image/")) return headerMime.split(";")[0];');
    lines.push('  return "image/jpeg";');
    lines.push('}');
    lines.push('');
    lines.push('async function downloadMediaBuffer(mediaUrl, refererUrl) {');
    lines.push('  const res = await fetch(mediaUrl, {');
    lines.push('    headers: { ...REQUEST_HEADERS, Accept: "*/*", Referer: refererUrl || DEFAULT_URL },');
    lines.push('    redirect: "follow",');
    lines.push('    signal: AbortSignal.timeout(35000),');
    lines.push('  });');
    lines.push('  if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);');
    lines.push('  const len = Number(res.headers.get("content-length") || 0);');
    lines.push('  if (len > MAX_MEDIA_BYTES) throw new Error(`File terlalu besar (${(len / 1048576).toFixed(1)} MB)`);');
    lines.push('  const buf = Buffer.from(await res.arrayBuffer());');
    lines.push('  if (!buf.length) throw new Error("File media kosong");');
    lines.push('  if (buf.length > MAX_MEDIA_BYTES) throw new Error(`File melebihi batas 50 MB (${(buf.length / 1048576).toFixed(1)} MB)`);');
    lines.push('  return { buf, contentType: (res.headers.get("content-type") || "").toLowerCase() };');
    lines.push('}');
    lines.push('');
  }

  lines.push('async function fetchTarget(targetUrl) {');
  lines.push('  const res = await fetch(targetUrl, {');
  lines.push('    method: DEFAULT_METHOD,');
  lines.push('    headers: REQUEST_HEADERS,');
  if (method === 'POST' && postBody) {
    lines.push('    body: DEFAULT_BODY,');
  }
  lines.push('    redirect: "follow",');
  lines.push('    signal: AbortSignal.timeout(20000),');
  lines.push('  });');
  lines.push('  if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);');
  lines.push('  return { finalUrl: res.url || targetUrl, contentType: res.headers.get("content-type") || "", text: await res.text() };');
  lines.push('}');
  lines.push('');

  if (mode === 'json') {
    lines.push('async function scrapeData(targetUrl) {');
    lines.push('  const { finalUrl, text } = await fetchTarget(targetUrl);');
    lines.push('  const data = JSON.parse(text);');
    lines.push('  return { finalUrl, data };');
    lines.push('}');
  } else {
    lines.push('function toAbs(raw, baseUrl) {');
    lines.push('  try { return new URL(String(raw || "").trim(), baseUrl).href; } catch { return ""; }');
    lines.push('}');
    lines.push('');
    lines.push('function collectNextPages($, finalUrl, origin, visited, queue) {');
    lines.push('  const primary = $(\'li.next a[href], a[rel="next"], .pagination a[href], nav[aria-label*="pag" i] a[href]\');');
    lines.push('  const pagLinks = primary.length ? primary : $(\'a[href*="page="], a[href*="/page/"]\');');
    lines.push('  pagLinks.each((_, el) => {');
    lines.push('    const nextUrl = toAbs($(el).attr("href"), finalUrl);');
    lines.push('    if (nextUrl && nextUrl.startsWith(origin) && !visited.has(nextUrl) && !queue.includes(nextUrl)) {');
    lines.push('      queue.push(nextUrl);');
    lines.push('    }');
    lines.push('  });');
    lines.push('}');
    lines.push('');

    const emitExtractor = (indent) => {
      const out = [];
      const push = (s) => out.push(`${indent}${s}`);
      if (mode === 'selector' && selector) {
        push('$(DEFAULT_SELECTOR).each((_, el) => {');
        if (attr === 'html') {
          push('  const val = ($(el).html() || "").trim();');
        } else if (attr === 'href' || attr === 'src') {
          push('  const val = toAbs($(el).attr(DEFAULT_ATTR), finalUrl);');
        } else if (attr === 'data-src') {
          push('  const val = toAbs($(el).attr("data-src") || $(el).attr("src"), finalUrl);');
        } else {
          push('  const val = $(el).text().replace(/\\s+/g, " ").trim();');
        }
        push('  if (val && !seen.has(val)) { seen.add(val); items.push(val); }');
        push('});');
      } else if (mode === 'images') {
        push('$("img").each((_, el) => {');
        push('  const u = toAbs($(el).attr("data-src") || $(el).attr("data-lazy-src") || $(el).attr("data-original") || $(el).attr("src"), finalUrl);');
        push('  if (u && /^https?:/i.test(u) && !seen.has(u)) { seen.add(u); items.push(u); }');
        push('});');
      } else if (mode === 'audios') {
        push('$("audio, audio source, source[type*=\\"audio\\"], [data-audio], [data-mp3]").each((_, el) => {');
        push('  const raw = $(el).attr("src") || $(el).attr("data-src") || $(el).attr("data-audio") || $(el).attr("data-mp3");');
        push('  const u = toAbs(raw, finalUrl);');
        push('  if (u && /^https?:/i.test(u) && !seen.has(u)) { seen.add(u); items.push(u); }');
        push('});');
        push('$("a[href]").each((_, el) => {');
        push('  const u = toAbs($(el).attr("href"), finalUrl);');
        push('  if (u && /\\.(?:mp3|m4a|ogg|wav|flac|aac|opus)(?:[?#].*)?$/i.test(u) && !seen.has(u)) { seen.add(u); items.push(u); }');
        push('});');
        push('const cleanText = text.replace(/\\\\\\//g, "/");');
        push('const matches = cleanText.match(/(?:https?:)?\\/\\/[^"\'\\s<>`]+\\.(?:mp3|m4a|ogg|wav|flac|aac|opus)(?:\\?[^"\'\\s<>`]*)?/gi) || [];');
        push('for (const m of matches) { const u = toAbs(m, finalUrl); if (u && !seen.has(u)) { seen.add(u); items.push(u); } }');
        push('const relMatches = cleanText.match(/["\'`]([^"\'`\\s<>]+\\.(?:mp3|m4a|ogg|wav|flac|aac|opus)(?:\\?[^"\'`\\s<>]*)?)["\'`]/gi) || [];');
        push('for (const rm of relMatches) { const u = toAbs(rm.slice(1, -1), finalUrl); if (u && /^https?:/i.test(u) && !seen.has(u)) { seen.add(u); items.push(u); } }');
      } else if (mode === 'videos') {
        push('$("video, video source, source[type*=\\"video\\"], source[type*=\\"mpegURL\\"], [data-video], [data-mp4], a[href]").each((_, el) => {');
        push('  const raw = $(el).attr("src") || $(el).attr("data-src") || $(el).attr("data-video") || $(el).attr("data-mp4") || $(el).attr("href");');
        push('  const u = toAbs(raw, finalUrl);');
        push('  if (u && /\\.(?:m3u8|mp4|webm|mpd|mov|mkv|mp3|m4a)(?:[?#].*)?$/i.test(u) && !seen.has(u)) { seen.add(u); items.push(u); }');
        push('});');
        push('const cleanText = text.replace(/\\\\\\//g, "/");');
        push('const matches = cleanText.match(/(?:https?:)?\\/\\/[^"\'\\s<>`]+\\.(?:m3u8|mp4|webm|mpd|mov|mkv|mp3|m4a)(?:\\?[^"\'\\s<>`]*)?/gi) || [];');
        push('for (const m of matches) { const u = toAbs(m, finalUrl); if (u && !seen.has(u)) { seen.add(u); items.push(u); } }');
      } else if (mode === 'links') {
        push('$("a[href]").each((_, el) => {');
        push('  const href = toAbs($(el).attr("href"), finalUrl);');
        push('  if (!href || !/^https?:/i.test(href)) return;');
        push('  const label = $(el).text().replace(/\\s+/g, " ").trim() || href;');
        push('  const row = `${label} -> ${href}`;');
        push('  if (!seen.has(row)) { seen.add(row); items.push(row); }');
        push('});');
      } else if (mode === 'api') {
        push('try {');
        push('  const parsed = JSON.parse(text);');
        push('  apiData.push({ url: finalUrl, type: "json", data: parsed });');
        push('} catch {');
        push('  const nextRaw = $("script#__NEXT_DATA__").first().html();');
        push('  if (nextRaw) try { apiData.push({ url: finalUrl, type: "__NEXT_DATA__", data: JSON.parse(nextRaw) }); } catch {}');
        push('  const uniRaw = $("script#__UNIVERSAL_DATA_FOR_REHYDRATION__").first().html();');
        push('  if (uniRaw) try { apiData.push({ url: finalUrl, type: "__UNIVERSAL_DATA__", data: JSON.parse(uniRaw) }); } catch {}');
        push('  $("script[type=\\"application/ld+json\\"]").each((_, el) => {');
        push('    const raw = ($(el).html() || "").trim();');
        push('    if (raw) try { apiData.push({ url: finalUrl, type: "ld+json", data: JSON.parse(raw) }); } catch {}');
        push('  });');
        push('  const hints = text.match(/(?:https?:\\/\\/[^"\'\\s<>]+)?\\/(?:api|graphql|wp-json)\\/[a-zA-Z0-9_\\-./?=&]+/gi) || [];');
        push('  for (const h of hints) {');
        push('    const abs = toAbs(h, finalUrl) || h;');
        push('    if (!seen.has(abs)) { seen.add(abs); items.push(abs); }');
        push('  }');
        push('}');
      } else if (mode === 'all') {
        push('$(".quote").each((_, el) => {');
        push('  const q = $(el).find(".text, blockquote, q, p").first().text().replace(/\\s+/g, " ").trim();');
        push('  const a = $(el).find(".author, cite, small").first().text().replace(/\\s+/g, " ").trim();');
        push('  const line = q ? (a ? `${q} — ${a}` : q) : $(el).text().replace(/\\s+/g, " ").trim();');
        push('  if (line && !seen.has(line)) { seen.add(line); items.push(line); }');
        push('});');
        push('if (!items.length) {');
        push('  $("h1, h2, h3, p, blockquote, article, li").each((_, el) => {');
        push('    const t = $(el).text().replace(/\\s+/g, " ").trim();');
        push('    if (t.length >= 15 && !seen.has(t)) { seen.add(t); items.push(t); }');
        push('  });');
        push('}');
        push('$("img").each((_, el) => {');
        push('  const u = toAbs($(el).attr("data-src") || $(el).attr("src"), finalUrl);');
        push('  if (u && /^https?:/i.test(u) && !allImages.includes(u)) allImages.push(u);');
        push('});');
        push('const vMatches = text.match(/https?:\\/\\/[^"\'\\s<>]+\\.(?:m3u8|mp4|webm|mpd)(?:\\?[^"\'\\s<>]*)?/gi) || [];');
        push('for (const v of vMatches) { if (!allVideos.includes(v)) allVideos.push(v); }');
        push('$("a[href]").each((_, el) => {');
        push('  const href = toAbs($(el).attr("href"), finalUrl);');
        push('  if (href && /^https?:/i.test(href) && !allLinks.includes(href)) allLinks.push(href);');
        push('});');
      } else if (mode === 'filter') {
        push('const kw = (typeof DEFAULT_FILTER !== "undefined" ? DEFAULT_FILTER : "").toLowerCase();');
        push('$(".quote, h1, h2, h3, p, blockquote, a[href], li").each((_, el) => {');
        push('  const t = $(el).text().replace(/\\s+/g, " ").trim();');
        push('  const href = $(el).attr("href") ? toAbs($(el).attr("href"), finalUrl) : "";');
        push('  const row = href ? `${t} -> ${href}` : t;');
        push('  if (row && (!kw || row.toLowerCase().includes(kw)) && !seen.has(row)) { seen.add(row); items.push(row); }');
        push('});');
      } else {
        push('$(".quote").each((_, el) => {');
        push('  const q = $(el).find(".text, blockquote, q, p").first().text().replace(/\\s+/g, " ").trim();');
        push('  const a = $(el).find(".author, cite, small").first().text().replace(/\\s+/g, " ").trim();');
        push('  const line = q ? (a ? `${q} — ${a}` : q) : $(el).text().replace(/\\s+/g, " ").trim();');
        push('  if (line && !seen.has(line)) { seen.add(line); items.push(line); }');
        push('});');
        push('if (!$(".quote").length) {');
        push('  $("h1, h2, h3, p, blockquote, article, li").each((_, el) => {');
        push('    const t = $(el).text().replace(/\\s+/g, " ").trim();');
        push('    if (t.length >= 15 && !seen.has(t)) { seen.add(t); items.push(t); }');
        push('  });');
        push('}');
      }
      return out;
    };

    lines.push('async function scrapeData(startUrl) {');
    lines.push('  const origin = new URL(startUrl).origin;');
    lines.push('  const visited = new Set();');
    lines.push('  const seen = new Set();');
    lines.push('  const items = [];');
    if (mode === 'api') lines.push('  const apiData = [];');
    if (mode === 'all') {
      lines.push('  const allImages = [];');
      lines.push('  const allVideos = [];');
      lines.push('  const allLinks = [];');
    }
    if (crawlAll || mode === 'crawl') {
      lines.push('  const queue = [startUrl];');
      lines.push('  let pages = 0;');
      lines.push('  let firstFinalUrl = startUrl;');
      lines.push('');
      lines.push('  while (queue.length && pages < MAX_CRAWL_PAGES) {');
      lines.push('    const current = queue.shift();');
      lines.push('    if (!current || visited.has(current)) continue;');
      lines.push('    visited.add(current);');
      lines.push('    pages++;');
      lines.push('');
      lines.push('    const { finalUrl, text } = await fetchTarget(current);');
      lines.push('    if (pages === 1) firstFinalUrl = finalUrl;');
      lines.push('    const $ = cheerio.load(text);');
      lines.push(...emitExtractor('    '));
      lines.push('    collectNextPages($, finalUrl, origin, visited, queue);');
      lines.push('  }');
      if (mode === 'api') {
        lines.push('  return { finalUrl: firstFinalUrl, pages, items, apiData };');
      } else if (mode === 'all') {
        lines.push('  return { finalUrl: firstFinalUrl, pages, items, images: allImages, videos: allVideos, links: allLinks };');
      } else {
        lines.push('  return { finalUrl: firstFinalUrl, pages, items };');
      }
    } else {
      lines.push('  const { finalUrl, text } = await fetchTarget(startUrl);');
      lines.push('  const $ = cheerio.load(text);');
      lines.push(...emitExtractor('  '));
      if (mode === 'api') {
        lines.push('  return { finalUrl, pages: 1, items, apiData };');
      } else if (mode === 'all') {
        lines.push('  return { finalUrl, pages: 1, items, images: allImages, videos: allVideos, links: allLinks };');
      } else {
        lines.push('  return { finalUrl, pages: 1, items };');
      }
    }
    lines.push('}');
  }

  lines.push('');
  lines.push('export default {');
  lines.push(`  cmd: ${JSON.stringify(cmds)},`);
  lines.push(`  desk: ${JSON.stringify(desk)},`);
  if (ownerOnly) lines.push('  owner: true,');
  lines.push('  run: async ({ sock, m, jid, text, balas, h }) => {');
  lines.push('    const targetUrl = /^https?:\\/\\//i.test(String(text || "").trim()) ? text.trim() : DEFAULT_URL;');
  lines.push('    await h?.reaksi?.(sock, jid, m, "⏳").catch(() => {});');
  lines.push('    try {');
  lines.push('      const res = await scrapeData(targetUrl);');

  if (mode === 'json') {
    lines.push('      const formatted = JSON.stringify(res.data, null, 2);');
    lines.push('      if (formatted.length > 3500) {');
    lines.push('        await sock.sendMessage(jid, { document: Buffer.from(formatted, "utf8"), mimetype: "application/json", fileName: "scrape-result.json", caption: `✅ Hasil JSON dari ${res.finalUrl}` }, { quoted: m });');
    lines.push('      } else {');
    lines.push('        await balas(`✅ *Hasil JSON*\\n🌐 ${res.finalUrl}\\n\\n\\`\\`\\`json\\n${formatted}\\n\\`\\`\\``);');
    lines.push('      }');
  } else if (mode === 'api') {
    lines.push('      const payload = { url: res.finalUrl, pages: res.pages, apiHints: res.items, embedded: res.apiData };');
    lines.push('      const formatted = JSON.stringify(payload, null, 2);');
    lines.push('      if (!res.items.length && !res.apiData.length) return balas(`⚠️ Tidak ada API/JSON ditemukan dari ${targetUrl}`);');
    lines.push('      if (formatted.length > 3500) {');
    lines.push('        await sock.sendMessage(jid, { document: Buffer.from(formatted, "utf8"), mimetype: "application/json", fileName: "scrape-api.json", caption: `✅ *Hasil API/JSON* (${res.apiData.length} payload, ${res.items.length} hint)\\n🌐 ${res.finalUrl}` }, { quoted: m });');
    lines.push('      } else {');
    lines.push('        await balas(`✅ *Hasil API/JSON*\\n🌐 ${res.finalUrl}\\n\\n\\`\\`\\`json\\n${formatted}\\n\\`\\`\\``);');
    lines.push('      }');
  } else if (mode === 'all') {
    lines.push('      const items = res.items || [];');
    lines.push('      const payload = { url: res.finalUrl, pages: res.pages, texts: items, images: res.images, videos: res.videos, links: res.links };');
    lines.push('      const jsonStr = JSON.stringify(payload, null, 2);');
    lines.push('      const preview = items.slice(0, 15).map((v, i) => `${i + 1}. ${v}`).join("\\n");');
    lines.push('      const caption = `✅ *Hasil Scrape Lengkap* (${res.pages} halaman)\\n🌐 ${res.finalUrl}\\n📝 Teks: ${items.length} | 🖼️ Gambar: ${res.images.length} | 🎬 Video: ${res.videos.length} | 🔗 Link: ${res.links.length}\\n\\n${preview}`;');
    lines.push('      await sock.sendMessage(jid, { document: Buffer.from(jsonStr, "utf8"), mimetype: "application/json", fileName: "scrape-all.json", caption: caption.slice(0, 1000) }, { quoted: m });');
  } else if (mode === 'audios' || mode === 'videos' || mode === 'images') {
    const kind = mode === 'audios' ? 'audio' : mode === 'videos' ? 'video' : 'image';
    const maxSend = mode === 'videos' ? 3 : 5;
    const defaultExt = mode === 'audios' ? 'mp3' : mode === 'videos' ? 'mp4' : 'jpg';
    const labelIndo = mode === 'audios' ? 'Audio' : mode === 'videos' ? 'Video' : 'Gambar';

    lines.push('      let items = res.items || [];');
    if (fallbackList.length) {
      lines.push('      if (!items.length && targetUrl === DEFAULT_URL && Array.isArray(FALLBACK_MEDIA)) {');
      lines.push('        items = FALLBACK_MEDIA.slice();');
      lines.push('      }');
    }
    lines.push(`      if (!items.length) return balas(\`⚠️ Tidak ada ${labelIndo.toLowerCase()} ditemukan dari \${targetUrl}\`);`);
    lines.push('      const argTrim = String(text || "").trim();');
    lines.push('      const idxMatch = /^\\d+$/.test(argTrim) ? Number(argTrim) : 0;');
    lines.push('      const picked = idxMatch >= 1 && idxMatch <= items.length ? [items[idxMatch - 1]] : items.slice(0, ' + maxSend + ');');
    lines.push('      let sentCount = 0;');
    lines.push('      const failed = [];');
    lines.push('      for (let i = 0; i < picked.length; i++) {');
    lines.push('        const mediaUrl = picked[i];');
    if (mode === 'videos') {
      lines.push('        if (/\\.(?:m3u8|mpd)(?:[?#].*)?$/i.test(mediaUrl)) {');
      lines.push('          failed.push(`${mediaUrl} (stream manifest m3u8/mpd)`);');
      lines.push('          continue;');
      lines.push('        }');
    }
    lines.push('        try {');
    lines.push('          const { buf, contentType } = await downloadMediaBuffer(mediaUrl, res.finalUrl || targetUrl);');
    lines.push(`          const mime = guessMediaMime(mediaUrl, contentType, ${JSON.stringify(kind)});`);
    lines.push(`          const fileName = pickFileName(mediaUrl, ${JSON.stringify(defaultExt)});`);
    if (mode === 'audios') {
      lines.push('          if (buf.length > MAX_AUDIO_DIRECT_BYTES) {');
      lines.push('            await sock.sendMessage(jid, { document: buf, mimetype: mime, fileName, caption: `🎵 ${fileName}` }, { quoted: m });');
      lines.push('          } else {');
      lines.push('            await sock.sendMessage(jid, { audio: buf, mimetype: mime, fileName, ptt: false }, { quoted: m });');
      lines.push('          }');
    } else if (mode === 'videos') {
      lines.push('          const cap = i === 0 ? `🎬 *Video Scrape* (${picked.length}/${items.length})\\n🌐 ${res.finalUrl || targetUrl}` : `🎬 ${fileName}`;');
      lines.push('          await sock.sendMessage(jid, { video: buf, mimetype: mime, fileName, caption: cap }, { quoted: m });');
    } else {
      lines.push('          const cap = i === 0 ? `🖼️ *Gambar Scrape* (${picked.length}/${items.length})\\n🌐 ${res.finalUrl || targetUrl}` : "";');
      lines.push('          await sock.sendMessage(jid, { image: buf, ...(cap ? { caption: cap } : {}) }, { quoted: m });');
    }
    lines.push('          sentCount++;');
    lines.push('        } catch (dlErr) {');
    lines.push('          failed.push(`${mediaUrl} (${dlErr?.message || "gagal unduh"})`);');
    lines.push('        }');
    lines.push('      }');
    lines.push(`      if (!sentCount || failed.length || items.length > picked.length) {`);
    lines.push('        const notes = [];');
    lines.push(`        if (items.length > picked.length) notes.push(\`ℹ️ Menampilkan \${sentCount} dari \${items.length} ${labelIndo.toLowerCase()}. Ketik nomor (contoh: 1-\${items.length}) untuk ambil spesifik:\`);`);
    lines.push('        if (items.length > picked.length) notes.push(items.slice(0, 15).map((u, idx) => `${idx + 1}. ${u}`).join("\\n"));');
    lines.push(`        if (failed.length) notes.push(\`⚠️ Gagal kirim langsung (\${failed.length}):\\n\` + failed.slice(0, 10).join("\\n"));`);
    lines.push('        if (notes.length) await balas(notes.join("\\n\\n"));');
    lines.push('      }');
  } else {
    lines.push('      const items = res.items || [];');
    lines.push('      if (!items.length) return balas(`⚠️ Tidak ada data ditemukan dari ${targetUrl}`);');
    lines.push('      const preview = items.slice(0, 30).map((v, i) => `${i + 1}. ${v}`).join("\\n");');
    lines.push('      const header = `✅ *Hasil Scrape (${items.length} item)*${res.pages > 1 ? ` · ${res.pages} halaman` : ""}\\n🌐 ${res.finalUrl || targetUrl}\\n\\n`;');
    lines.push('      if ((header + preview).length > 3500 || items.length > 30) {');
    lines.push('        await sock.sendMessage(jid, { document: Buffer.from(items.join("\\n"), "utf8"), mimetype: "text/plain", fileName: "scrape-result.txt", caption: `${header}${items.slice(0, 10).map((v, i) => `${i + 1}. ${v}`).join("\\n")}` }, { quoted: m });');
    lines.push('      } else {');
    lines.push('        await balas(header + preview);');
    lines.push('      }');
  }

  lines.push('      await h?.reaksi?.(sock, jid, m, "✅").catch(() => {});');
  lines.push('    } catch (err) {');
  lines.push('      await h?.reaksi?.(sock, jid, m, "❌").catch(() => {});');
  lines.push('      return balas(`❌ Gagal scrape: ${err?.message || err}`);');
  lines.push('    }');
  lines.push('  },');
  lines.push('};');
  lines.push('');

  return {
    cmds,
    desk,
    mode,
    suggestedFileName: `${cmds[0]}.valen`,
    code: lines.join('\n'),
  };
}

/**
 * Memvalidasi sintaks ESM dan menyimpan file plugin .valen ke direktori bot (/home/container/idk/<folder>/).
 */
export function saveValenPluginFile({ folder = 'tools', fileName = '', code = '' } = {}) {
  const cleanFolder = String(folder || 'tools').trim().toLowerCase();
  if (!ALLOWED_PLUGIN_FOLDERS.has(cleanFolder)) {
    throw new Error(`Folder plugin tidak diizinkan: ${cleanFolder}`);
  }

  const rawBase = String(fileName || '')
    .trim()
    .toLowerCase()
    .replace(/\.valen$/i, '')
    .replace(/[^a-z0-9_-]/g, '');
  if (!rawBase) {
    throw new Error('Nama file plugin tidak valid (gunakan huruf kecil, angka, - atau _).');
  }

  const source = String(code || '');
  if (!source.trim() || !source.includes('export default')) {
    throw new Error('Kode plugin harus berisi export default format Valen.');
  }

  const check = spawnSync(process.execPath, ['--input-type=module', '-c', '-'], {
    input: source,
    encoding: 'utf8',
    timeout: 8000,
  });
  if (check.status !== 0) {
    throw new Error(`Sintaks JS tidak valid: ${(check.stderr || check.error?.message || 'Error').trim()}`);
  }

  const targetDir = path.join(BOT_IDK_DIR, cleanFolder);
  fs.mkdirSync(targetDir, { recursive: true });
  const finalName = `${rawBase}.valen`;
  const targetPath = path.join(targetDir, finalName);
  fs.writeFileSync(targetPath, source, 'utf8');

  return {
    ok: true,
    folder: cleanFolder,
    fileName: finalName,
    relativePath: `idk/${cleanFolder}/${finalName}`,
    savedPath: targetPath,
  };
}

const AGY_BIN = '/home/container/.local/bin/agy';
const AI_SCRAPE_WORKSPACE = '/home/container';

function spawnAgyScraper(promptInput, effort = 'medium', timeoutMs = 180_000) {
  const safeEffort = ['low', 'medium', 'high'].includes(effort) ? effort : 'medium';
  return new Promise((resolve, reject) => {
    const child = spawn(
      AGY_BIN,
      ['-p', promptInput, '--effort', safeEffort, '--dangerously-skip-permissions'],
      {
        cwd: AI_SCRAPE_WORKSPACE,
        env: {
          ...process.env,
          HOME: AI_SCRAPE_WORKSPACE,
          PATH: `/home/container/.local/bin:${process.env.PATH || ''}`,
        },
      }
    );

    let stdout = '';
    let stderr = '';
    let settled = false;

    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      try {
        child.kill('SIGTERM');
      } catch {}
      reject(new Error('Timeout: Ruby AI Scraper melebihi batas waktu 3 menit.'));
    }, timeoutMs);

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

function extractJsonBlockFromAiOutput(rawOutput) {
  const text = String(rawOutput || '').trim();
  const fenced = text.match(/```json\s*([\s\S]*?)```/i) || text.match(/```\s*([\s\S]*?)```/);
  if (fenced?.[1]) {
    try {
      return JSON.parse(fenced[1].trim());
    } catch {}
  }
  const firstBrace = text.indexOf('{');
  const lastBrace = text.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    try {
      return JSON.parse(text.slice(firstBrace, lastBrace + 1));
    } catch {}
  }
  return null;
}

/**
 * Menjalankan Ruby AI (agy) sebagai mesin Web Scraper & Reverse-Engineer.
 */
export async function runAiAdminScrape(options = {}) {
  const targetParsed = await assertSafePublicUrl(options.url);
  const startedAt = Date.now();
  const method = String(options.method || 'GET').trim().toUpperCase() === 'POST' ? 'POST' : 'GET';
  const instruction = String(options.instruction || '').trim() || 'ambil semuanya termasuk audio mp3, video mp4/m3u8, API, teks, dan link utama';
  const selector = String(options.selector || '').trim();
  const attr = String(options.attr || 'text').trim() || 'text';
  const effort = ['low', 'medium', 'high'].includes(options.effort) ? options.effort : 'medium';

  const prompt = [
    'Kamu adalah Ruby AI Web Scraper & Reverse-Engineer profesional.',
    'Tugasmu: scrape dan reverse-engineer URL target berikut menggunakan Node.js (fetch + cheerio) atau curl, JANGAN mengubah file project apa pun.',
    `Target URL: ${targetParsed.href}`,
    `Method: ${method}`,
    `Instruksi User: ${instruction}`,
    selector ? `CSS Selector: ${selector} (attr: ${attr})` : '',
    options.headers ? `Custom Headers: ${JSON.stringify(options.headers)}` : '',
    options.body ? `POST Body: ${String(options.body).slice(0, 1000)}` : '',
    '',
    'Aturan Penting:',
    '1. Cari endpoint API/JSON internal, __NEXT_DATA__, <audio>, <video>, <source>, link .mp3/.m4a/.mp4/.m3u8/.webm, iframe player, dan data utama sesuai instruksi user.',
    '2. Jika ada URL media (.mp3, .mp4, .m3u8, dll) yang tersembunyi di script, JSON, atau halaman/iframe lain satu domain, ikuti dan ekstrak URL absolutnya.',
    '3. Jangan mengarang URL atau data. Hanya laporkan data yang benar-benar kamu temukan dari hasil fetch.',
    '4. Di akhir jawabanmu, WAJIB sertakan SATU blok ```json ... ``` dengan struktur persis berikut:',
    '```json',
    '{',
    '  "summary": "Ringkasan jelas hasil reverse-engineer & sumber data yang ditemukan",',
    '  "finalUrl": "https://...",',
    '  "title": "Judul halaman",',
    '  "description": "Deskripsi singkat",',
    '  "items": ["item hasil utama..."],',
    '  "audios": ["https://.../audio.mp3"],',
    '  "videos": ["https://.../video.mp4"],',
    '  "images": ["https://.../img.jpg"],',
    '  "iframes": ["https://.../embed"],',
    '  "links": [{"text": "Judul link", "href": "https://..."}],',
    '  "apiHints": ["https://.../api/..."],',
    '  "selectorSuggestion": {"selector": "", "attr": "text"},',
    '  "headings": [{"tag": "h1", "text": "..."}],',
    '  "paragraphs": ["..."],',
    '  "rawSnippet": "Cuplikan source/JSON penting maks 5000 karakter"',
    '}',
    '```',
  ]
    .filter(Boolean)
    .join('\n');

  const aiRawOutput = await spawnAgyScraper(prompt, effort, 180_000);
  const parsed = extractJsonBlockFromAiOutput(aiRawOutput) || {};
  const elapsedMs = Date.now() - startedAt;

  const finalUrl = String(parsed.finalUrl || targetParsed.href).trim() || targetParsed.href;
  const rawItems = Array.isArray(parsed.items) ? parsed.items : [];
  const audios = Array.isArray(parsed.audios) ? parsed.audios.filter((u) => typeof u === 'string' && u.trim()) : [];
  const videos = Array.isArray(parsed.videos) ? parsed.videos.filter((u) => typeof u === 'string' && u.trim()) : [];
  const images = Array.isArray(parsed.images) ? parsed.images.filter((u) => typeof u === 'string' && u.trim()) : [];
  const iframes = Array.isArray(parsed.iframes) ? parsed.iframes.filter((u) => typeof u === 'string' && u.trim()) : [];
  const apiHints = Array.isArray(parsed.apiHints) ? parsed.apiHints.filter((u) => typeof u === 'string' && u.trim()) : [];
  const links = Array.isArray(parsed.links)
    ? parsed.links
        .map((l) =>
          typeof l === 'string'
            ? { text: l, href: l }
            : { text: String(l?.text || l?.href || '(tanpa teks)'), href: String(l?.href || '') }
        )
        .filter((l) => l.href)
    : [];

  const headings = Array.isArray(parsed.headings)
    ? parsed.headings.map((h) =>
        typeof h === 'string' ? { tag: 'h2', text: h } : { tag: String(h?.tag || 'h2'), text: String(h?.text || '') }
      )
    : [];
  const paragraphs = Array.isArray(parsed.paragraphs)
    ? parsed.paragraphs.map((p) => String(p || '')).filter(Boolean)
    : rawItems.map((it) => (typeof it === 'string' ? it : JSON.stringify(it)));

  const selectorItems = rawItems.slice(0, MAX_SELECTOR_ITEMS).map((val, idx) => ({
    index: idx + 1,
    tag: 'ai',
    value: typeof val === 'string' ? val : JSON.stringify(val),
    href: typeof val === 'string' && /^https?:/i.test(val) ? val : undefined,
    pageUrl: finalUrl,
  }));

  const suggestedSel = String(parsed.selectorSuggestion?.selector || selector || '').trim();
  const suggestedAttr = String(parsed.selectorSuggestion?.attr || attr || 'text').trim();
  const rawPreviewText = String(parsed.rawSnippet || aiRawOutput || '').slice(0, MAX_RAW_PREVIEW_CHARS);

  return {
    ok: true,
    aiMode: true,
    aiEffort: effort,
    aiSummary: String(parsed.summary || '').trim() || aiRawOutput.slice(0, 1500),
    status: 200,
    statusText: 'AI OK',
    method,
    requestedUrl: targetParsed.href,
    finalUrl,
    redirected: finalUrl !== targetParsed.href,
    elapsedMs,
    byteLength: Buffer.byteLength(rawPreviewText, 'utf8'),
    contentType: 'application/json (Ruby AI Scraper)',
    blockedHint: false,
    responseHeaders: {},
    isJson: false,
    jsonData: null,
    meta: {
      title: String(parsed.title || '(Hasil Ruby AI Scraper)'),
      description: String(parsed.description || parsed.summary || ''),
      canonical: finalUrl,
      og: {},
      twitter: {},
    },
    embeddedJson: {},
    media: {
      images,
      videos,
      audios,
      iframes,
      links,
      apiHints,
    },
    textExtract: {
      headings,
      paragraphs,
    },
    selectorResult: {
      selector: suggestedSel || '(Ruby AI)',
      attr: suggestedAttr,
      totalMatched: selectorItems.length,
      count: selectorItems.length,
      items: selectorItems,
    },
    instruction: parseScrapeInstruction(instruction, suggestedSel, suggestedAttr, options.crawlAll, options.maxPages),
    crawl: {
      enabled: false,
      pagesCrawled: 1,
      maxPages: 1,
      queuedRemaining: 0,
      truncatedByTime: false,
      pages: [{ url: targetParsed.href, finalUrl, status: 200, elapsedMs, byteLength: Buffer.byteLength(rawPreviewText, 'utf8'), title: String(parsed.title || finalUrl) }],
    },
    rawPreview: rawPreviewText,
    rawTruncated: false,
  };
}

export { assertSafePublicUrl, DEFAULT_HEADERS };
