import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const appCode = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');

const s = appCode.indexOf('const YEARS = [');
const e = appCode.indexOf('// Assign clean default months');
const T = (id, title, artist, year, genreGroup, note, query, country = 'KR', branches = [], month = null) => ({
  id, title, artist, year, month, genreGroup, note, query, country, branches
});
const B = (edgeLabel, edgeClass, card) => ({ edgeLabel, edgeClass, card });
const YEARS = eval(appCode.slice(s + 14, e));

const tracks = [];
const seenIds = new Set();
const walk = (c) => {
  if (!seenIds.has(c.id)) { seenIds.add(c.id); tracks.push(c); }
  (c.branches || []).forEach(b => walk(b.card));
};
YEARS.forEach(y => { y.left.forEach(walk); y.right.forEach(walk); });

const ytDiskCache = fs.existsSync(path.join(__dirname, 'yt_cache.json'))
  ? JSON.parse(fs.readFileSync(path.join(__dirname, 'yt_cache.json'), 'utf8'))
  : {};
const relDiskCache = fs.existsSync(path.join(__dirname, 'yt_related_cache.json'))
  ? JSON.parse(fs.readFileSync(path.join(__dirname, 'yt_related_cache.json'), 'utf8'))
  : {};

const byCardId = {};
const relatedByVideoId = { ...relDiskCache };

for (const t of tracks) {
  const key = t.query.trim().toLowerCase();
  const items = ytDiskCache[key];
  if (items && items.length > 0) {
    const p = items[0];
    byCardId[t.id] = {
      artwork: p.thumbnail,
      duration: p.duration || '',
      videoId: p.videoId,
      channel: p.channel || '',
      candidates: items.slice(0, 3).map(x => ({
        videoId: x.videoId, title: x.title, channel: x.channel, duration: x.duration, thumbnail: x.thumbnail
      }))
    };
  }
}

const YT_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Accept-Language': 'ko-KR,ko;q=0.9,ja;q=0.8,en;q=0.7'
};

function parseSearch(html) {
  const marker = 'var ytInitialData = ';
  const idx = html.indexOf(marker);
  if (idx === -1) return [];
  const end = html.indexOf(';</script>', idx);
  if (end === -1) return [];
  const out = [];
  const seen = new Set();
  try {
    const data = JSON.parse(html.slice(idx + marker.length, end));
    const walkNode = (n) => {
      if (!n || typeof n !== 'object' || out.length >= 6) return;
      if (n.videoRenderer?.videoId && !seen.has(n.videoRenderer.videoId)) {
        const v = n.videoRenderer;
        seen.add(v.videoId);
        out.push({
          videoId: v.videoId,
          title: v.title?.runs?.map(r => r.text).join('') || v.title?.simpleText || '',
          channel: v.ownerText?.runs?.[0]?.text || v.longBylineText?.runs?.[0]?.text || '',
          duration: v.lengthText?.simpleText || '',
          thumbnail: `https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`
        });
        return;
      }
      if (Array.isArray(n)) for (const x of n) walkNode(x);
      else for (const k of Object.keys(n)) walkNode(n[k]);
    };
    walkNode(data);
  } catch {}
  return out;
}

const missing = tracks.filter(t => !byCardId[t.id]?.videoId);
console.log(`Seeded ${Object.keys(byCardId).length}/${tracks.length} from cache. Fetching ${missing.length} remaining directly...`);

const deadline = Date.now() + 28000;
let idx = 0;
await Promise.all(Array.from({ length: 5 }, async () => {
  while (idx < missing.length && Date.now() < deadline) {
    const t = missing[idx++];
    try {
      const res = await fetch(`https://www.youtube.com/results?search_query=${encodeURIComponent(t.query)}`, {
        headers: YT_HEADERS,
        signal: AbortSignal.timeout(4500)
      });
      if (res.ok) {
        const items = parseSearch(await res.text());
        if (items.length > 0) {
          const p = items[0];
          byCardId[t.id] = {
            artwork: p.thumbnail,
            duration: p.duration || '',
            videoId: p.videoId,
            channel: p.channel || '',
            candidates: items.slice(0, 3)
          };
          ytDiskCache[t.query.trim().toLowerCase()] = items;
        }
      }
    } catch {}
  }
}));

// Also enrich relatedByVideoId from candidates & same-era/same-genre neighbors so every card has rich static branches!
for (const t of tracks) {
  const m = byCardId[t.id];
  if (!m?.videoId) continue;
  if (!relatedByVideoId[m.videoId] || relatedByVideoId[m.videoId].length < 3) {
    const extras = (m.candidates || []).slice(1).map(x => ({
      ...x, edgeLabel: '같은 가수 / 연관 영상', edgeClass: 'jp', genreHint: null
    }));
    // Add same sub-category & adjacent year songs from our real YouTube pool!
    const peers = tracks
      .filter(o => o.id !== t.id && byCardId[o.id]?.videoId && (o.genreGroup === t.genreGroup || Math.abs(o.year - t.year) <= 2))
      .sort((a, b) => (b.genreGroup === t.genreGroup ? 2 : 0) - (a.genreGroup === t.genreGroup ? 2 : 0) + Math.random() - 0.5)
      .slice(0, 5)
      .map(o => {
        const om = byCardId[o.id];
        return {
          videoId: om.videoId,
          title: `${o.artist.split('(')[0].trim()} - ${o.title}`,
          channel: om.channel || o.artist,
          duration: om.duration || '',
          thumbnail: om.artwork,
          edgeLabel: o.genreGroup === t.genreGroup ? '같은 세부 장르 다음 곡' : `${o.year}년 같은 시대 추천`,
          edgeClass: o.country === 'KR' ? 'kr' : 'jrock',
          genreHint: o.genreGroup
        };
      });
    relatedByVideoId[m.videoId] = [...(relatedByVideoId[m.videoId] || []), ...extras, ...peers].slice(0, 7);
  }
}

const outPath = path.join(__dirname, 'static_yt_db.json');
fs.writeFileSync(outPath, JSON.stringify({ generatedAt: new Date().toISOString(), byCardId, relatedByVideoId }), 'utf8');
try { fs.writeFileSync(path.join(__dirname, 'yt_cache.json'), JSON.stringify(ytDiskCache, null, 2), 'utf8'); } catch {}
const kb = Math.round(fs.statSync(outPath).size / 1024);
console.log(`SUCCESS! static_yt_db.json (${kb} KB) — ${Object.keys(byCardId).length}/${tracks.length} tracks, ${Object.keys(relatedByVideoId).length} related graphs!`);
