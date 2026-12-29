import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8765);
const CACHE_PATH = path.join(__dirname, 'yt_cache.json');
const RELATED_CACHE_PATH = path.join(__dirname, 'yt_related_cache.json');

// Persistent disk caches
let ytCache = {};
let relatedCache = {};
try {
  if (fs.existsSync(CACHE_PATH)) ytCache = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8')) || {};
} catch { ytCache = {}; }
try {
  if (fs.existsSync(RELATED_CACHE_PATH)) relatedCache = JSON.parse(fs.readFileSync(RELATED_CACHE_PATH, 'utf8')) || {};
} catch { relatedCache = {}; }

let saveTimer = null;
function scheduleSaveCache() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    try { fs.writeFileSync(CACHE_PATH, JSON.stringify(ytCache, null, 2), 'utf8'); } catch {}
    try { fs.writeFileSync(RELATED_CACHE_PATH, JSON.stringify(relatedCache, null, 2), 'utf8'); } catch {}
  }, 900);
}

// Concurrency queue
const MAX_CONCURRENT = 4;
let activeCount = 0;
const queue = [];

function enqueueFetch(fn) {
  return new Promise((resolve, reject) => {
    queue.push({ fn, resolve, reject });
    pumpQueue();
  });
}

function pumpQueue() {
  while (activeCount < MAX_CONCURRENT && queue.length > 0) {
    const task = queue.shift();
    activeCount++;
    task.fn()
      .then(task.resolve, task.reject)
      .finally(() => {
        activeCount--;
        pumpQueue();
      });
  }
}

const YT_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Accept-Language': 'ko-KR,ko;q=0.9,ja;q=0.8,en;q=0.7'
};

function parseDurationSec(str) {
  if (!str) return null;
  const parts = String(str).trim().split(':').map(Number);
  if (parts.some(Number.isNaN)) return null;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return null;
}

const NOISE_RE =
  /(playlist|플레이리스트|플리|모음|메들리|medley|1시간|1\s?hour|2\s?hour|full\s?album|전곡|reaction|리액션|#shorts|shorts|karaoke|노래방|\bmr\b|off\s?vocal|instrumental|inst\.|반주|tutorial|강좌|강의|cover|커버|piano\s?ver|연주|guitar\s?lesson|뉴스|news|시사|정치|진중권|이재명|윤석열|국회|대통령|속보|특보|단독|저널|토론|썰전|김어준|슈카|주식|경제|부동산|생방송|뉴스룸|kbs\s?news|mbcnews|sbs\s?뉴스|jtbc|ytn|tv조선|채널a|mbn|interview|인터뷰|vlog|브이로그|먹방|언박싱|리뷰|해설|직캠\s?모음|top\s?\d+|best\s?\d+|mad\]|\bamv\b)/i;

function normalizeTitleForDedupe(str = '') {
  return String(str)
    .normalize('NFKC')
    .toLowerCase()
    .replace(/\([^)]*\)|\[[^\]]*\]|【[^】]*】|（[^）]*）/g, ' ')
    .replace(/\b(official|music\s?video|m\/v|mv|live|ver\.?|version|short|full|audio|lyrics)\b/gi, ' ')
    .replace(/[^\p{L}\p{N}]+/gu, '');
}

function isCleanMusicVideo(item) {
  if (!item || !item.videoId || !item.title) return false;
  const hay = `${item.title} ${item.channel || ''}`.normalize('NFKC');
  if (NOISE_RE.test(hay)) return false;
  const sec = parseDurationSec(item.duration);
  // STRICT: require a real song duration (1:30 ~ 8:00) — blocks "신규", "LIVE", Shorts, 1hr streams!
  if (sec === null || sec < 90 || sec > 480) return false;
  return true;
}

function scoreSearchItem(it) {
  const hay = `${it.title} ${it.channel}`.toLowerCase();
  let s = 0;
  if (hay.includes('official') || hay.includes('vevo') || hay.includes('m/v') || hay.includes('music video') || hay.includes('mv')) s += 4;
  if (hay.includes('topic') || hay.includes('the first take') || hay.includes('smtown') || hay.includes('jyp') || hay.includes('hybe') || hay.includes('1thek') || hay.includes('stone music')) s += 3;
  if (NOISE_RE.test(hay)) s -= 6;
  return s;
}

function parseYtInitialData(html) {
  const markers = ['var ytInitialData = ', 'window["ytInitialData"] = '];
  for (const marker of markers) {
    const idx = html.indexOf(marker);
    if (idx === -1) continue;
    const start = idx + marker.length;
    const end = html.indexOf(';</script>', start);
    if (end === -1) continue;
    try {
      return JSON.parse(html.slice(start, end));
    } catch {}
  }
  return null;
}

function extractVideosFromSearchHtml(html, limit = 8) {
  const results = [];
  const seen = new Set();
  const data = parseYtInitialData(html);

  if (data) {
    const walk = (node) => {
      if (!node || typeof node !== 'object' || results.length >= limit * 2) return;
      if (node.videoRenderer && node.videoRenderer.videoId) {
        const v = node.videoRenderer;
        const id = v.videoId;
        if (!seen.has(id)) {
          seen.add(id);
          const title = v.title?.runs?.map((r) => r.text).join('') || v.title?.simpleText || '';
          const channel = v.ownerText?.runs?.[0]?.text || v.longBylineText?.runs?.[0]?.text || '';
          const duration = v.lengthText?.simpleText || '';
          results.push({
            videoId: id,
            title,
            channel,
            duration,
            thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
          });
        }
        return;
      }
      if (Array.isArray(node)) {
        for (const item of node) walk(item);
      } else {
        for (const key of Object.keys(node)) walk(node[key]);
      }
    };
    walk(data);
  }

  results.sort((a, b) => scoreSearchItem(b) - scoreSearchItem(a));
  return results.slice(0, limit);
}

// Extract related Up-Next music videos directly from a YouTube watch page!
function extractRelatedFromWatchHtml(html, sourceVideoId, limit = 14) {
  const results = [];
  const seen = new Set([sourceVideoId]);
  const data = parseYtInitialData(html);

  if (data) {
    const walk = (node) => {
      if (!node || typeof node !== 'object' || results.length >= limit * 2) return;
      // YouTube uses compactVideoRenderer OR lockupViewModel in secondaryResults
      if (node.compactVideoRenderer && node.compactVideoRenderer.videoId) {
        const v = node.compactVideoRenderer;
        const id = v.videoId;
        if (!seen.has(id)) {
          seen.add(id);
          const title = v.title?.simpleText || v.title?.runs?.map((r) => r.text).join('') || '';
          const channel = v.longBylineText?.runs?.[0]?.text || v.shortBylineText?.runs?.[0]?.text || '';
          const duration = v.lengthText?.simpleText || '';
          results.push({
            videoId: id,
            title,
            channel,
            duration,
            thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
          });
        }
        return;
      }
      if (node.lockupViewModel && node.lockupViewModel.contentId && /^[a-zA-Z0-9_-]{11}$/.test(node.lockupViewModel.contentId)) {
        const lv = node.lockupViewModel;
        const id = lv.contentId;
        if (!seen.has(id)) {
          seen.add(id);
          const title = lv.metadata?.lockupMetadataViewModel?.title?.content || '';
          const channel =
            lv.metadata?.lockupMetadataViewModel?.metadata?.contentMetadataViewModel?.metadataRows?.[0]?.metadataParts?.[0]?.text?.content || '';
          const duration =
            lv.contentImage?.thumbnailViewModel?.overlays?.find((o) => o.thumbnailOverlayBadgeViewModel)
              ?.thumbnailOverlayBadgeViewModel?.thumbnailBadges?.[0]?.thumbnailBadgeViewModel?.text || '';
          if (title) {
            results.push({
              videoId: id,
              title,
              channel,
              duration,
              thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
            });
          }
        }
        return;
      }
      if (Array.isArray(node)) {
        for (const item of node) walk(item);
      } else {
        for (const key of Object.keys(node)) walk(node[key]);
      }
    };
    walk(data);
  }

  return results;
}

function classifyRelation(item, sourceArtist, sourceChannel) {
  const hay = `${item.title} ${item.channel}`.toLowerCase();
  const artistClean = (sourceArtist || '').split('(')[0].trim().toLowerCase();
  const chanClean = (sourceChannel || '').replace(/\s*-\s*topic/i, '').trim().toLowerCase();

  if ((artistClean && artistClean.length >= 2 && hay.includes(artistClean)) || (chanClean && chanClean.length >= 2 && hay.includes(chanClean))) {
    return { edgeLabel: '같은 아티스트 다른 곡', edgeClass: 'jp', genreHint: null };
  }
  if (/(ost|op|ed|opening|ending|anime|애니|극장판|드라마|주제가|主題歌)/i.test(hay)) {
    return { edgeLabel: '연관 OST · 애니 결', edgeClass: 'jrock', genreHint: 'anime' };
  }
  if (/(band|rock|live|밴드|록|the first take|페스)/i.test(hay)) {
    return { edgeLabel: '비슷한 밴드 · 라이브', edgeClass: 'jrock', genreHint: 'band' };
  }
  if (/(city pop|시티팝|80s|90s|retro|레트로)/i.test(hay)) {
    return { edgeLabel: '비슷한 레트로 무드', edgeClass: 'gold', genreHint: 'citypop' };
  }
  if (/(hiphop|rap|r&b|힙합|쇼미|cypher)/i.test(hay)) {
    return { edgeLabel: '이어 듣는 힙합 · R&B', edgeClass: 'purple', genreHint: 'hiphop' };
  }
  if (/(vocaloid|보컬로이드|miku|미쿠|初音|ado|yoasobi)/i.test(hay)) {
    return { edgeLabel: '보컬로이드 · J-Pop 결', edgeClass: 'cyan', genreHint: 'vocaloid' };
  }
  return { edgeLabel: '유튜브 알고리즘 연관곡', edgeClass: 'mint', genreHint: null };
}

const inflightSearch = new Map();
async function searchYouTube(query, limit = 6) {
  const key = query.trim().toLowerCase();
  if (ytCache[key] && ytCache[key].length > 0) return ytCache[key].slice(0, limit);
  if (inflightSearch.has(key)) return (await inflightSearch.get(key)).slice(0, limit);

  const p = enqueueFetch(async () => {
    const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
    const res = await fetch(url, { headers: YT_HEADERS, signal: AbortSignal.timeout(7000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const html = await res.text();
    const videos = extractVideosFromSearchHtml(html, 10);
    if (videos.length > 0) {
      ytCache[key] = videos;
      scheduleSaveCache();
    }
    return videos;
  }).finally(() => inflightSearch.delete(key));

  inflightSearch.set(key, p);
  return (await p).slice(0, limit);
}

const inflightRelated = new Map();
async function fetchRelatedYouTube(videoId, artist = '', title = '', channel = '') {
  if (relatedCache[videoId] && relatedCache[videoId].length >= 4) {
    return relatedCache[videoId];
  }
  if (inflightRelated.has(videoId)) return inflightRelated.get(videoId);

  const p = enqueueFetch(async () => {
    let raw = [];
    try {
      const res = await fetch(`https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`, {
        headers: YT_HEADERS,
        signal: AbortSignal.timeout(7000)
      });
      if (res.ok) {
        const html = await res.text();
        raw = extractRelatedFromWatchHtml(html, videoId, 18);
      }
    } catch {}

    let clean = raw.filter(isCleanMusicVideo);
    const srcNorm = normalizeTitleForDedupe(title);
    if (srcNorm && srcNorm.length >= 4) {
      clean = clean.filter((it) => {
        const tNorm = normalizeTitleForDedupe(it.title);
        return !(tNorm === srcNorm || (tNorm.length >= 4 && (tNorm.includes(srcNorm) || srcNorm.includes(tNorm))));
      });
    }

    // Fallback: if watch page returned too few clean tracks, search related artist/songs
    if (clean.length < 4 && (artist || title)) {
      const fallbackQ = `${artist.split('(')[0].trim()} ${title.split('(')[0].trim()} MV`.trim();
      const extra = await searchYouTube(fallbackQ, 10);
      const seen = new Set([videoId, ...clean.map((x) => x.videoId)]);
      for (const item of extra) {
        if (!seen.has(item.videoId) && isCleanMusicVideo(item)) {
          seen.add(item.videoId);
          clean.push(item);
        }
      }
    }

    const enriched = clean.slice(0, 12).map((item) => ({
      ...item,
      ...classifyRelation(item, artist, channel)
    }));

    if (enriched.length > 0) {
      relatedCache[videoId] = enriched;
      scheduleSaveCache();
    }
    return enriched;
  }).finally(() => inflightRelated.delete(videoId));

  inflightRelated.set(videoId, p);
  return p;
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://localhost:${PORT}`);

  if (urlObj.pathname === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, searchCached: Object.keys(ytCache).length, relatedCached: Object.keys(relatedCache).length }));
    return;
  }

  if (urlObj.pathname === '/api/yt') {
    const q = (urlObj.searchParams.get('q') || '').trim();
    const limit = Math.min(10, Math.max(1, Number(urlObj.searchParams.get('limit') || 6)));
    if (!q) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Missing q' }));
      return;
    }
    try {
      const items = await searchYouTube(q, limit);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*' });
      res.end(JSON.stringify({ query: q, items }));
    } catch (err) {
      res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: String(err.message || err), items: [] }));
    }
    return;
  }

  if (urlObj.pathname === '/api/yt-related') {
    const v = (urlObj.searchParams.get('v') || '').trim();
    const artist = (urlObj.searchParams.get('artist') || '').trim();
    const title = (urlObj.searchParams.get('title') || '').trim();
    const channel = (urlObj.searchParams.get('channel') || '').trim();
    const excludeSet = new Set((urlObj.searchParams.get('exclude') || '').split(',').filter(Boolean));
    const count = Math.min(6, Math.max(1, Number(urlObj.searchParams.get('count') || 3)));
    const offset = Math.max(0, Number(urlObj.searchParams.get('offset') || 0));

    if (!v) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Missing v' }));
      return;
    }
    try {
      const all = await fetchRelatedYouTube(v, artist, title, channel);
      const filtered = all.filter((it) => !excludeSet.has(it.videoId));

      // Curate 3 diverse angles for sideways card progression:
      // 1) Same artist/channel different track (if available)
      // 2) Different artist related scene track
      // 3) Another distinct related track
      const sameArtist = filtered.filter((it) => it.edgeLabel === '같은 아티스트 다른 곡');
      const diffArtist = filtered.filter((it) => it.edgeLabel !== '같은 아티스트 다른 곡');

      const ordered = [];
      if (sameArtist.length > 0) {
        ordered.push(sameArtist[offset % sameArtist.length]);
      }
      for (let i = 0; i < diffArtist.length && ordered.length < count; i++) {
        const cand = diffArtist[(offset + i) % diffArtist.length];
        if (!ordered.some((x) => x.videoId === cand.videoId)) ordered.push(cand);
      }
      for (let i = 0; i < filtered.length && ordered.length < count; i++) {
        const cand = filtered[(offset + i) % filtered.length];
        if (!ordered.some((x) => x.videoId === cand.videoId)) ordered.push(cand);
      }

      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*' });
      res.end(JSON.stringify({ videoId: v, totalAvailable: filtered.length, items: ordered }));
    } catch (err) {
      res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: String(err.message || err), items: [] }));
    }
    return;
  }

  let filePath = urlObj.pathname === '/' ? '/index.html' : urlObj.pathname;
  const safePath = path.normalize(filePath).replace(/^(\.\.[/\\])+/, '');
  const fullPath = path.join(__dirname, safePath);

  if (!fullPath.startsWith(__dirname) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
    return;
  }

  const ext = path.extname(fullPath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(fullPath).pipe(res);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`MusicDrift server running at http://localhost:${PORT}`);
});
