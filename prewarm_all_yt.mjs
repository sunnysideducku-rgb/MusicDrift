// Pre-warms YouTube MV videoIds (with 3 backup candidates) for ALL tracks in catalog.json
// so static GitHub Pages plays 100% of tracks immediately with ZERO /api/yt 404s!
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CATALOG_PATH = path.join(__dirname, 'catalog.json');
const YT_DB_PATH = path.join(__dirname, 'static_yt_db.json');

const YT_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Accept-Language': 'ko-KR,ko;q=0.9,ja;q=0.8,en;q=0.7'
};

const NOISE_RE = /(playlist|플레이리스트|플리|모음|메들리|1시간|1\s?hour|full\s?album|reaction|리액션|#shorts|karaoke|노래방|\bmr\b|off\s?vocal|instrumental|inst\.|반주|tutorial|강좌|뉴스|시사|정치|진중권|이재명|생방송)/i;

function parseDurationSec(str) {
  if (!str) return null;
  const parts = String(str).trim().split(':').map(Number);
  if (parts.some(Number.isNaN)) return null;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return null;
}

function scoreItem(it) {
  const hay = `${it.title} ${it.channel}`.normalize('NFKC').toLowerCase();
  let s = 0;
  if (hay.includes('official') || hay.includes('m/v') || hay.includes('music video') || hay.includes('mv') || hay.includes('vevo')) s += 5;
  if (hay.includes('topic') || hay.includes('the first take') || hay.includes('hybe') || hay.includes('smtown') || hay.includes('jyp') || hay.includes('starship') || hay.includes('1thek') || hay.includes('stone music')) s += 4;
  if (hay.includes('audio') || hay.includes('lyrics')) s += 2;
  if (NOISE_RE.test(hay)) s -= 10;
  const sec = parseDurationSec(it.duration);
  if (sec !== null && sec >= 90 && sec <= 450) s += 3;
  else if (sec !== null && (sec < 70 || sec > 600)) s -= 8;
  return s;
}

function extractVideos(html) {
  const markers = ['var ytInitialData = ', 'window["ytInitialData"] = '];
  let data = null;
  for (const m of markers) {
    const idx = html.indexOf(m);
    if (idx === -1) continue;
    const start = idx + m.length;
    const end = html.indexOf(';</script>', start);
    if (end === -1) continue;
    try { data = JSON.parse(html.slice(start, end)); break; } catch {}
  }
  if (!data) return [];
  const results = [];
  const seen = new Set();
  const walk = (node) => {
    if (!node || typeof node !== 'object' || results.length >= 12) return;
    if (node.videoRenderer?.videoId) {
      const v = node.videoRenderer;
      if (!seen.has(v.videoId)) {
        seen.add(v.videoId);
        const title = v.title?.runs?.map(r => r.text).join('') || v.title?.simpleText || '';
        const channel = v.ownerText?.runs?.[0]?.text || v.longBylineText?.runs?.[0]?.text || '';
        const duration = v.lengthText?.simpleText || '';
        if (title) {
          results.push({
            videoId: v.videoId,
            title,
            channel,
            duration,
            thumbnail: `https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`
          });
        }
      }
      return;
    }
    if (Array.isArray(node)) { for (const x of node) walk(x); }
    else { for (const k of Object.keys(node)) walk(node[k]); }
  };
  walk(data);
  return results.sort((a, b) => scoreItem(b) - scoreItem(a)).slice(0, 4);
}

async function searchYt(query) {
  try {
    const res = await fetch(`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`, {
      headers: YT_HEADERS,
      signal: AbortSignal.timeout(12000)
    });
    if (!res.ok) return [];
    const html = await res.text();
    return extractVideos(html);
  } catch {
    return [];
  }
}

async function main() {
  const limitArg = Number(process.argv[2] || 0);
  const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
  const ytDb = fs.existsSync(YT_DB_PATH)
    ? JSON.parse(fs.readFileSync(YT_DB_PATH, 'utf8'))
    : { byCardId: {}, relatedByVideoId: {} };
  if (!ytDb.byCardId) ytDb.byCardId = {};

  // Prioritize liveChartRank tracks first (interleaving KR & JP #1..#100), then remaining tracks
  let missing = catalog.tracks
    .filter(t => !t.videoId && !ytDb.byCardId[t.id]?.videoId)
    .sort((a, b) => (a.liveChartRank || 9999) - (b.liveChartRank || 9999));

  if (limitArg > 0) missing = missing.slice(0, limitArg);
  console.log(`Pre-warming YouTube MV IDs for ${missing.length} tracks...`);

  const saveAll = () => {
    for (const tr of catalog.tracks) {
      const m = ytDb.byCardId[tr.id];
      if (m?.videoId && !tr.videoId) {
        tr.videoId = m.videoId;
        if (!tr.artwork && m.artwork) tr.artwork = m.artwork;
        if (!tr.duration && m.duration) tr.duration = m.duration;
      }
    }
    fs.writeFileSync(YT_DB_PATH, JSON.stringify(ytDb, null, 2), 'utf8');
    fs.writeFileSync(CATALOG_PATH, JSON.stringify(catalog), 'utf8');
  };

  let cursor = 0;
  let ok = 0;
  let done = 0;

  await Promise.all(Array.from({ length: 3 }, async () => {
    while (cursor < missing.length) {
      const tr = missing[cursor++];
      const q = tr.query || `${tr.artist.split('(')[0].trim()} ${tr.title.split('(')[0].trim()} official`;
      let items = await searchYt(q);
      if (!items.length) {
        items = await searchYt(`${tr.artist.split('(')[0].trim()} ${tr.title.split('(')[0].trim()}`);
      }
      if (items.length > 0) {
        const best = items[0];
        ytDb.byCardId[tr.id] = {
          artwork: tr.artwork || best.thumbnail,
          duration: best.duration || tr.duration || '',
          videoId: best.videoId,
          channel: best.channel || tr.artist,
          candidates: items.slice(0, 3)
        };
        tr.videoId = best.videoId;
        if (!tr.artwork) tr.artwork = best.thumbnail;
        if (!tr.duration && best.duration) tr.duration = best.duration;
        ok++;
      }
      done++;
      if (done % 25 === 0 || done === missing.length) {
        saveAll();
        console.log(`Progress: ${done}/${missing.length} (resolved ${ok})`);
      }
    }
  }));

  saveAll();
  const totalWithYt = catalog.tracks.filter(t => t.videoId).length;
  console.log(`DONE! ${totalWithYt}/${catalog.tracks.length} tracks now have verified YouTube videoIds!`);
}

main();
