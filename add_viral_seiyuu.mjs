import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const seedPath = path.join(__dirname, 'curated_seed.json');
const ytDbPath = path.join(__dirname, 'static_yt_db.json');

const VIRAL_SEIYUU_HITS = [
  {
    id: 'vir-25-aiscream',
    title: '愛♡スクリ～ム! (나니가 스키~)',
    artist: 'AiScReam (러브라이브 성우 유닛)',
    year: 2025, month: 1, country: 'JP', macro: 'anime', genreGroup: 'jpidol',
    isChartTop: true, isCurated: true,
    tags: ['#숏츠유행', '#성우노래', '#애니OP·ED', '#차트1위'],
    note: '🍨 "루비짱~ 하이! 나니가 스키?" 2025~26 한·일 숏츠·릴스를 초토화한 러브라이브 성우 유닛 대유행곡!',
    query: 'AiScReam 愛♡スクリ～ム official'
  },
  {
    id: 'vir-26-aiscream-rev',
    title: '愛♡スクリ～ム! (Live / 숏츠 챌린지)',
    artist: 'AiScReam (후리하타 아이·오오니시 아구리·오오쿠마 와카나)',
    year: 2026, month: 2, country: 'JP', macro: 'anime', genreGroup: 'jpidol',
    isChartTop: true, isCurated: true,
    tags: ['#숏츠유행', '#성우노래', '#떼창근본'],
    note: '🎤 K-Pop 아이돌들까지 전부 따라한 2025~26 최강 밈! 성우 라이브 콜 떼창의 정수.',
    query: 'AiScReam 愛スクリ～ム live'
  },
  {
    id: 'sei-10-snowhalation',
    title: 'Snow halation',
    artist: "μ's (러브라이브! 성우 유닛)",
    year: 2010, month: 12, country: 'JP', macro: 'anime', genreGroup: 'jpidol',
    isChartTop: true, isCurated: true,
    tags: ['#성우노래', '#애니OP·ED', '#떼창근본', '#도쿄돔'],
    note: '❄️ 러브라이브 성우 아이돌 신화의 정점! 도쿄돔이 주황빛으로 물드는 전설의 후렴.',
    query: 'Snow halation Love Live'
  },
  {
    id: 'sei-16-umapyoi',
    title: 'うまぴょい伝説 (우마뾰이 전설)',
    artist: '우마무스메 프리티 더비 성우진',
    year: 2016, month: 11, country: 'JP', macro: 'anime', genreGroup: 'jpidol',
    isChartTop: true, isCurated: true,
    tags: ['#성우노래', '#숏츠유행', '#떼창근본', '#애니OP·ED'],
    note: '🐴 우마무스메 성우들이 부르는 미친 텐션의 콜앤리스폰스 전설!',
    query: 'うまぴょい伝説 ウマ娘'
  },
  {
    id: 'vir-22-kawaikute',
    title: '可愛くてごめん (귀여워서 미안해)',
    artist: 'HoneyWorks feat. 츄땅 (CV: 하야미 사오리)',
    year: 2022, month: 11, country: 'JP', macro: 'anime', genreGroup: 'jpidol',
    isChartTop: true, isCurated: true,
    tags: ['#숏츠유행', '#성우노래', '#차트1위'],
    note: '🎀 성우 하야미 사오리 보컬! "츄~ 카와이쿠테 고멘" 한국까지 강타한 숏츠 챌린지 원조.',
    query: 'HoneyWorks 可愛くてごめん MV'
  },
  {
    id: 'vir-22-overdose',
    title: 'Overdose',
    artist: '나토리 (なとり)',
    year: 2022, month: 9, country: 'JP', macro: 'jband', genreGroup: 'reiwapop',
    isChartTop: true, isCurated: true,
    tags: ['#숏츠유행', '#새벽드라이브', '#차트1위'],
    note: '🎧 틱톡·숏츠 30초 공개만으로 전 세계 4억 스트리밍을 돌파한 시티 펑크 팝.',
    query: 'なとり Overdose MV'
  },
  {
    id: 'vir-24-shikanoko',
    title: 'シカ色デイズ (사슴색 데이즈)',
    artist: '사슴부 성우진 (한 메구미·후지타 사키 등)',
    year: 2024, month: 7, country: 'JP', macro: 'anime', genreGroup: 'anierock',
    isChartTop: true, isCurated: true,
    tags: ['#숏츠유행', '#성우노래', '#애니OP·ED'],
    note: '🦌 "시카노코노코노코 코시탄탄!" 2024년 여름 전 세계 숏츠를 세뇌시킨 성우 오프닝.',
    query: 'シカ色デイズ official'
  },
  {
    id: 'sei-13-minase-ready',
    title: 'Starlight Museum',
    artist: '미나세 이노리 (水瀬いのり)',
    year: 2020, month: 12, country: 'JP', macro: 'anime', genreGroup: 'jpidol',
    isChartTop: false, isCurated: true,
    tags: ['#성우노래', '#애니OP·ED'],
    note: '🌟 리제로 렘·오등분의 신부 성우 미나세 이노리의 대표 아티스트 곡.',
    query: '水瀬いのり Starlight Museum MV'
  },
  {
    id: 'sei-07-luckystar',
    title: 'もってけ!セーラーふく (가져가! 세일러복)',
    artist: '히라노 아야 외 (러키☆스타 성우진)',
    year: 2007, month: 5, country: 'JP', macro: 'anime', genreGroup: 'anierock',
    isChartTop: true, isCurated: true,
    tags: ['#성우노래', '#숏츠유행', '#애니OP·ED'],
    note: '⭐ 2000년대 오타쿠 댄스 밈의 시초! 성우 4인방의 중독성 최강 랩 팝.',
    query: 'もってけ!セーラーふく らきすた'
  },
  {
    id: 'vir-23-idol-oshinoko-b',
    title: 'サインはB (사인은 B)',
    artist: 'B코마치 (타카하시 리에 등 최애의 아이 성우진)',
    year: 2023, month: 6, country: 'JP', macro: 'anime', genreGroup: 'jpidol',
    isChartTop: true, isCurated: true,
    tags: ['#성우노래', '#숏츠유행', '#애니OP·ED', '#떼창근본'],
    note: '⭐ 최애의 아이 성우 유닛 B코마치의 떼창 아이돌송!',
    query: 'B小町 サインはB'
  }
];

const existing = JSON.parse(fs.readFileSync(seedPath, 'utf8'));
const existingIds = new Set(existing.map(x => x.id));
let added = 0;

for (const item of VIRAL_SEIYUU_HITS) {
  if (existingIds.has(item.id)) continue;
  existing.unshift({ ...item, branches: [] });
  added++;
}
fs.writeFileSync(seedPath, JSON.stringify(existing, null, 2), 'utf8');
console.log(`Added ${added} viral/seiyuu hits (including AiScReam 나니가 스키~) to curated_seed.json!`);

// Pre-warm YouTube MV IDs for these new viral/seiyuu songs!
const ytDb = fs.existsSync(ytDbPath)
  ? JSON.parse(fs.readFileSync(ytDbPath, 'utf8'))
  : { byCardId: {}, relatedByVideoId: {} };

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
    const walk = (n) => {
      if (!n || typeof n !== 'object' || out.length >= 5) return;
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
      if (Array.isArray(n)) for (const x of n) walk(x);
      else for (const k of Object.keys(n)) walk(n[k]);
    };
    walk(data);
  } catch {}
  return out;
}

const needYt = VIRAL_SEIYUU_HITS.filter(x => !ytDb.byCardId[x.id]?.videoId);
let ok = 0;
await Promise.all(needYt.map(async (t) => {
  try {
    const res = await fetch(`https://www.youtube.com/results?search_query=${encodeURIComponent(t.query)}`, {
      headers: YT_HEADERS,
      signal: AbortSignal.timeout(6000)
    });
    if (res.ok) {
      const items = parseSearch(await res.text());
      if (items.length > 0) {
        const p = items[0];
        ytDb.byCardId[t.id] = { artwork: p.thumbnail, duration: p.duration || '', videoId: p.videoId, channel: p.channel || '', candidates: items.slice(0, 3) };
        ok++;
      }
    }
  } catch {}
}));

fs.writeFileSync(ytDbPath, JSON.stringify(ytDb), 'utf8');
console.log(`Pre-warmed ${ok}/${needYt.length} viral/seiyuu YouTube IDs!`);
