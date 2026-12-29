/**
 * sync_catalog.mjs — Automated MusicDrift Catalog Builder (800–1,100+ songs)
 * Sources:
 *  1) Curated 164 KR/JP landmark songs (preserving Korean notes, YouTube IDs & signature chains)
 *  2) Live Apple Music Official Top 50 Charts (KR & JP) — auto-updates monthly via GitHub Actions!
 *  3) Deezer Public API (Top tracks + exact album release dates) across 115+ KR Pop / JP Band / JP Anime artists
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// -------------------------------------------------------------------------
// 1. EXTRACT EXISTING CURATED TRACKS (164 songs + signature chains)
// -------------------------------------------------------------------------
function loadCuratedBase() {
  // Prefer curated_seed.json if already extracted; otherwise bootstrap from app.js once
  const seedPath = path.join(__dirname, 'curated_seed.json');
  if (fs.existsSync(seedPath)) {
    return JSON.parse(fs.readFileSync(seedPath, 'utf8'));
  }

  const appCode = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
  const s = appCode.indexOf('const YEARS = [');
  const e = appCode.indexOf('// Assign clean default months');
  if (s === -1 || e === -1) return [];

  const T = (id, title, artist, year, genreGroup, note, query, country = 'KR', branches = [], month = null) => ({
    id, title, artist, year, month, genreGroup, note, query, country, branches
  });
  const B = (edgeLabel, edgeClass, card) => ({ edgeLabel, edgeClass, card });
  const YEARS = eval(appCode.slice(s + 14, e));

  const DEFAULT_MONTHS = [11, 8, 5, 2, 10, 6, 3, 1];
  const out = [];
  const seen = new Set();

  const walk = (c, fallbackMonth) => {
    if (seen.has(c.id)) return;
    seen.add(c.id);
    const month = c.month || fallbackMonth;
    const isAnime = c.country === 'JP' && (c.genreGroup === 'anierock' || c.genreGroup === 'vocaloid' || c.genreGroup === 'ost');
    const macro = c.country === 'KR' ? 'kpop' : (isAnime ? 'anime' : 'jband');
    const serializedBranches = (c.branches || []).map(b => {
      walk(b.card, b.card.month || 6);
      return { edgeLabel: b.edgeLabel, edgeClass: b.edgeClass, targetId: b.card.id };
    });
    out.push({
      id: c.id,
      title: c.title,
      artist: c.artist,
      year: c.year,
      month,
      country: c.country,
      macro,
      genreGroup: c.genreGroup,
      isChartTop: true,
      isCurated: true,
      note: c.note,
      query: c.query,
      branches: serializedBranches
    });
  };

  YEARS.forEach(y => {
    y.left.forEach((c, i) => walk(c, DEFAULT_MONTHS[i % DEFAULT_MONTHS.length]));
    y.right.forEach((c, i) => walk(c, DEFAULT_MONTHS[i % DEFAULT_MONTHS.length]));
  });

  fs.writeFileSync(seedPath, JSON.stringify(out, null, 2), 'utf8');
  return out;
}

// -------------------------------------------------------------------------
// 2. AUTO-HARVEST ROSTER (KR 대중가요 + JP 밴드 중심 + JP 애니 별도 분리!)
// -------------------------------------------------------------------------
const ROSTER = [
  // ===== 🇰🇷 한국 대중가요 · 차트 · 한국 밴드 (48팀) =====
  { q: 'IU', display: '아이유 (IU)', country: 'KR', macro: 'kpop', genre: 'ballad', limit: 10 },
  { q: 'BTS', display: 'BTS (방탄소년단)', country: 'KR', macro: 'kpop', genre: 'bg', limit: 9 },
  { q: 'NewJeans', display: 'NewJeans', country: 'KR', macro: 'kpop', genre: 'gg', limit: 8 },
  { q: 'aespa', display: 'aespa', country: 'KR', macro: 'kpop', genre: 'gg', limit: 8 },
  { q: 'IVE', display: 'IVE', country: 'KR', macro: 'kpop', genre: 'gg', limit: 7 },
  { q: 'TWICE', display: 'TWICE', country: 'KR', macro: 'kpop', genre: 'gg', limit: 8 },
  { q: 'BLACKPINK', display: 'BLACKPINK', country: 'KR', macro: 'kpop', genre: 'gg', limit: 7 },
  { q: 'Red Velvet', display: 'Red Velvet', country: 'KR', macro: 'kpop', genre: 'gg', limit: 7 },
  { q: "Girls' Generation", display: '소녀시대', country: 'KR', macro: 'kpop', genre: 'gg', limit: 7 },
  { q: 'KARA', display: '카라 (KARA)', country: 'KR', macro: 'kpop', genre: 'gg', limit: 6 },
  { q: '2NE1', display: '2NE1', country: 'KR', macro: 'kpop', genre: 'gg', limit: 6 },
  { q: 'Wonder Girls', display: '원더걸스', country: 'KR', macro: 'kpop', genre: 'gg', limit: 5 },
  { q: 'LE SSERAFIM', display: 'LE SSERAFIM', country: 'KR', macro: 'kpop', genre: 'gg', limit: 6 },
  { q: 'ILLIT', display: 'ILLIT', country: 'KR', macro: 'kpop', genre: 'gg', limit: 4 },
  { q: 'BIGBANG', display: 'BIGBANG', country: 'KR', macro: 'kpop', genre: 'bg', limit: 8 },
  { q: 'EXO', display: 'EXO', country: 'KR', macro: 'kpop', genre: 'bg', limit: 8 },
  { q: 'SHINee', display: 'SHINee', country: 'KR', macro: 'kpop', genre: 'bg', limit: 7 },
  { q: 'TVXQ!', display: '동방신기', country: 'KR', macro: 'kpop', genre: 'bg', limit: 6 },
  { q: 'SEVENTEEN', display: 'SEVENTEEN', country: 'KR', macro: 'kpop', genre: 'bg', limit: 7 },
  { q: 'G-DRAGON', display: 'G-DRAGON', country: 'KR', macro: 'kpop', genre: 'hiphop', limit: 6 },
  { q: 'DAY6', display: 'DAY6 (데이식스)', country: 'KR', macro: 'kpop', genre: 'kband', limit: 9 },
  { q: 'QWER', display: 'QWER', country: 'KR', macro: 'kpop', genre: 'kband', limit: 5 },
  { q: 'JANNABI', display: '잔나비', country: 'KR', macro: 'kpop', genre: 'indie', limit: 7 },
  { q: 'HYUKOH', display: '혁오 (HYUKOH)', country: 'KR', macro: 'kpop', genre: 'indie', limit: 6 },
  { q: 'Silica Gel', display: '실리카겔', country: 'KR', macro: 'kpop', genre: 'indie', limit: 5 },
  { q: 'NELL', display: '넬 (NELL)', country: 'KR', macro: 'kpop', genre: 'indie', limit: 6 },
  { q: 'Jaurim', display: '자우림', country: 'KR', macro: 'kpop', genre: 'kband', limit: 7 },
  { q: 'CNBLUE', display: 'CNBLUE', country: 'KR', macro: 'kpop', genre: 'kband', limit: 6 },
  { q: 'FTISLAND', display: 'FTISLAND', country: 'KR', macro: 'kpop', genre: 'kband', limit: 6 },
  { q: 'Busker Busker', display: '버스커 버스커', country: 'KR', macro: 'kpop', genre: 'kband', limit: 6 },
  { q: 'Buzz', display: '버즈 (Buzz)', country: 'KR', macro: 'kpop', genre: 'noraebang', limit: 6 },
  { q: 'Park Hyo Shin', display: '박효신', country: 'KR', macro: 'kpop', genre: 'noraebang', limit: 7 },
  { q: 'SG WANNABE', display: 'SG워너비', country: 'KR', macro: 'kpop', genre: 'ballad', limit: 6 },
  { q: 'Sung Si Kyung', display: '성시경', country: 'KR', macro: 'kpop', genre: 'ballad', limit: 6 },
  { q: 'YOUNHA', display: '윤하', country: 'KR', macro: 'kpop', genre: 'noraebang', limit: 7 },
  { q: 'BoA', display: '보아 (BoA)', country: 'KR', macro: 'kpop', genre: 'gg', limit: 7 },
  { q: 'AKMU', display: 'AKMU (악뮤)', country: 'KR', macro: 'kpop', genre: 'indie', limit: 7 },
  { q: 'TAEYEON', display: '태연', country: 'KR', macro: 'kpop', genre: 'ballad', limit: 7 },
  { q: 'Epik High', display: '에픽하이', country: 'KR', macro: 'kpop', genre: 'cyworld', limit: 7 },
  { q: 'ZICO', display: '지코 (ZICO)', country: 'KR', macro: 'kpop', genre: 'hiphop', limit: 6 },
  { q: 'BIBI', display: '비비 (BIBI)', country: 'KR', macro: 'kpop', genre: 'indie', limit: 6 },
  { q: 'YUKIKA', display: '유키카 (YUKIKA)', country: 'KR', macro: 'kpop', genre: 'citypop', limit: 5 },
  { q: 'BOL4', display: '볼빨간사춘기', country: 'KR', macro: 'kpop', genre: 'indie', limit: 6 },
  { q: '10CM', display: '10CM', country: 'KR', macro: 'kpop', genre: 'indie', limit: 6 },
  { q: 'Paul Kim', display: '폴킴', country: 'KR', macro: 'kpop', genre: 'ballad', limit: 5 },
  { q: 'Davichi', display: '다비치', country: 'KR', macro: 'kpop', genre: 'ballad', limit: 6 },
  { q: 'WOODZ', display: 'WOODZ', country: 'KR', macro: 'kpop', genre: 'noraebang', limit: 5 },
  { q: 'DEAN', display: 'DEAN', country: 'KR', macro: 'kpop', genre: 'hiphop', limit: 5 },

  // ===== 🇯🇵 일본 밴드 중심 (J-Band Core — 42팀!) =====
  { q: "L'Arc-en-Ciel", display: "L'Arc-en-Ciel", country: 'JP', macro: 'jband', genre: 'visualrock', limit: 10 },
  { q: 'X JAPAN', display: 'X JAPAN', country: 'JP', macro: 'jband', genre: 'visualrock', limit: 7 },
  { q: 'GLAY', display: 'GLAY', country: 'JP', macro: 'jband', genre: 'visualrock', limit: 6 },
  { q: 'LUNA SEA', display: 'LUNA SEA', country: 'JP', macro: 'jband', genre: 'visualrock', limit: 5 },
  { q: "B'z", display: "B'z", country: 'JP', macro: 'jband', genre: 'visualrock', limit: 7 },
  { q: 'Spitz', display: '스피츠 (Spitz)', country: 'JP', macro: 'jband', genre: 'guitarrock', limit: 8 },
  { q: 'Mr.Children', display: 'Mr.Children', country: 'JP', macro: 'jband', genre: 'guitarrock', limit: 8 },
  { q: 'ZARD', display: 'ZARD', country: 'JP', macro: 'jband', genre: 'guitarrock', limit: 7 },
  { q: 'WANDS', display: 'WANDS', country: 'JP', macro: 'jband', genre: 'visualrock', limit: 5 },
  { q: 'ASIAN KUNG-FU GENERATION', display: 'ASIAN KUNG-FU GENERATION', country: 'JP', macro: 'jband', genre: 'guitarrock', limit: 9 },
  { q: 'ELLEGARDEN', display: 'ELLEGARDEN', country: 'JP', macro: 'jband', genre: 'guitarrock', limit: 9 },
  { q: 'BUMP OF CHICKEN', display: 'BUMP OF CHICKEN', country: 'JP', macro: 'jband', genre: 'guitarrock', limit: 9 },
  { q: 'RADWIMPS', display: 'RADWIMPS', country: 'JP', macro: 'jband', genre: 'guitarrock', limit: 10 },
  { q: 'ONE OK ROCK', display: 'ONE OK ROCK', country: 'JP', macro: 'jband', genre: 'guitarrock', limit: 10 },
  { q: 'SPYAIR', display: 'SPYAIR', country: 'JP', macro: 'jband', genre: 'guitarrock', limit: 9 },
  { q: 'DOES', display: 'DOES', country: 'JP', macro: 'jband', genre: 'guitarrock', limit: 6 },
  { q: 'UVERworld', display: 'UVERworld', country: 'JP', macro: 'jband', genre: 'guitarrock', limit: 7 },
  { q: 'sakanaction', display: '사카낙션 (sakanaction)', country: 'JP', macro: 'jband', genre: 'indie', limit: 7 },
  { q: 'Tokyo Incidents', display: '도쿄지헨 (東京事変)', country: 'JP', macro: 'jband', genre: 'indie', limit: 7 },
  { q: 'Sheena Ringo', display: '시이나 링고', country: 'JP', macro: 'jband', genre: 'indie', limit: 6 },
  { q: 'Official HIGE DANdism', display: 'Official髭男dism', country: 'JP', macro: 'jband', genre: 'guitarrock', limit: 10 },
  { q: 'King Gnu', display: 'King Gnu', country: 'JP', macro: 'jband', genre: 'guitarrock', limit: 9 },
  { q: 'Mrs. GREEN APPLE', display: 'Mrs. GREEN APPLE', country: 'JP', macro: 'jband', genre: 'guitarrock', limit: 10 },
  { q: 'back number', display: 'back number', country: 'JP', macro: 'jband', genre: 'ballad', limit: 9 },
  { q: 'Vaundy', display: 'Vaundy', country: 'JP', macro: 'jband', genre: 'guitarrock', limit: 9 },
  { q: 'SEKAI NO OWARI', display: 'SEKAI NO OWARI', country: 'JP', macro: 'jband', genre: 'indie', limit: 7 },
  { q: 'KANA-BOON', display: 'KANA-BOON', country: 'JP', macro: 'jband', genre: 'guitarrock', limit: 6 },
  { q: 'MY FIRST STORY', display: 'MY FIRST STORY', country: 'JP', macro: 'jband', genre: 'guitarrock', limit: 6 },
  { q: 'MAN WITH A MISSION', display: 'MAN WITH A MISSION', country: 'JP', macro: 'jband', genre: 'guitarrock', limit: 6 },
  { q: '10-FEET', display: '10-FEET', country: 'JP', macro: 'jband', genre: 'guitarrock', limit: 6 },
  { q: 'Novelbright', display: 'Novelbright', country: 'JP', macro: 'jband', genre: 'guitarrock', limit: 6 },
  { q: 'Yorushika', display: '요루시카 (ヨルシカ)', country: 'JP', macro: 'jband', genre: 'indie', limit: 8 },
  { q: 'ZUTOMAYO', display: '즛토마요 (ずっと真夜中でいいのに。)', country: 'JP', macro: 'jband', genre: 'indie', limit: 7 },
  { q: 'Aimyon', display: '아이묭 (あいみょん)', country: 'JP', macro: 'jband', genre: 'indie', limit: 8 },
  { q: 'Kenshi Yonezu', display: '요네즈 켄시 (米津玄師)', country: 'JP', macro: 'jband', genre: 'guitarrock', limit: 10 },
  { q: 'Fujii Kaze', display: '후지이 카제 (Fujii Kaze)', country: 'JP', macro: 'jband', genre: 'citypop', limit: 8 },
  { q: 'Mariya Takeuchi', display: '타케우치 마리야', country: 'JP', macro: 'jband', genre: 'citypop', limit: 5 },
  { q: 'Miki Matsubara', display: '마츠바라 미키', country: 'JP', macro: 'jband', genre: 'citypop', limit: 4 },
  { q: 'Anri', display: '안리 (Anri)', country: 'JP', macro: 'jband', genre: 'citypop', limit: 5 },
  { q: 'Hikaru Utada', display: '우타다 히카루', country: 'JP', macro: 'jband', genre: 'ballad', limit: 8 },
  { q: 'Gen Hoshino', display: '호시노 겐', country: 'JP', macro: 'jband', genre: 'reiwapop', limit: 6 },
  { q: 'YUI', display: 'YUI', country: 'JP', macro: 'jband', genre: 'guitarrock', limit: 6 },

  // ===== 🎬 일본 애니 OP/ED & 보컬로이드 (별도 카테고리 분리 — 20팀!) =====
  { q: 'LiSA', display: 'LiSA', country: 'JP', macro: 'anime', genre: 'anierock', limit: 9 },
  { q: 'Aimer', display: 'Aimer', country: 'JP', macro: 'anime', genre: 'anierock', limit: 8 },
  { q: 'YOASOBI', display: 'YOASOBI', country: 'JP', macro: 'anime', genre: 'anierock', limit: 9 },
  { q: 'Ado', display: 'Ado', country: 'JP', macro: 'anime', genre: 'vocaloid', limit: 9 },
  { q: 'Creepy Nuts', display: 'Creepy Nuts', country: 'JP', macro: 'anime', genre: 'hiphop', limit: 6 },
  { q: 'Eve', display: 'Eve', country: 'JP', macro: 'anime', genre: 'anierock', limit: 7 },
  { q: 'BURNOUT SYNDROMES', display: 'BURNOUT SYNDROMES', country: 'JP', macro: 'anime', genre: 'anierock', limit: 6 },
  { q: 'FLOW', display: 'FLOW', country: 'JP', macro: 'anime', genre: 'anierock', limit: 6 },
  { q: 'Linked Horizon', display: 'Linked Horizon', country: 'JP', macro: 'anime', genre: 'anierock', limit: 5 },
  { q: 'TK from Ling tosite sigure', display: 'TK from 凛として時雨', country: 'JP', macro: 'anime', genre: 'anierock', limit: 5 },
  { q: 'supercell', display: 'supercell', country: 'JP', macro: 'anime', genre: 'anierock', limit: 6 },
  { q: 'UNISON SQUARE GARDEN', display: 'UNISON SQUARE GARDEN', country: 'JP', macro: 'anime', genre: 'anierock', limit: 6 },
  { q: 'Tatsuya Kitani', display: '키타니 타츠야', country: 'JP', macro: 'anime', genre: 'anierock', limit: 6 },
  { q: 'Ikimonogakari', display: '이키모노가카리', country: 'JP', macro: 'anime', genre: 'anierock', limit: 6 },
  { q: 'PORNO GRAFFITTI', display: '포르노그라피티', country: 'JP', macro: 'anime', genre: 'anierock', limit: 6 },
  { q: 'milet', display: 'milet', country: 'JP', macro: 'anime', genre: 'anierock', limit: 6 },
  { q: 'DECO*27', display: 'DECO*27', country: 'JP', macro: 'anime', genre: 'vocaloid', limit: 6 },
  { q: 'Perfume', display: 'Perfume', country: 'JP', macro: 'jband', genre: 'jpidol', limit: 6 },
  { q: 'AKB48', display: 'AKB48', country: 'JP', macro: 'jband', genre: 'jpidol', limit: 5 },
  { q: 'Nogizaka46', display: '노기자카46', country: 'JP', macro: 'jband', genre: 'jpidol', limit: 5 }
];

const ANIME_TITLE_RE =
  /(紅蓮|残響|廻廻|青のすみか|アイドル|idol|オレンジ|orange|サムライハート|samurai heart|曇天|donten|リライト|rewrite|ready steady|driver's high|前前前世|zenzenzense|すずめ|suzume|kick back|unravel|シルエット|silhouette|fly high|ブルーバード|blue bird|again|inferno|cry baby|specialz|bling-bang|otonoke|オトノケ|bow and arrow|iris out|lulu|aizo|新時代|new genesis|第ゼロ感|君の知らない物語|メリッサ|melissa|butter-fly|cruel angel|残酷な天使|世界が終るまでは|勇者|祝福|怪物|群青|ピースサイン|peace sign|シュガーソング|sugar song|gurenge|homura|炎|kaikai kitan|mixed nuts|ミックスナッツ|kaibutsu|colors|go!!!|sign|haruka kanata|遥か彼方)/i;

const SKIP_TRACK_RE = /(instrumental|inst\.|karaoke|off vocal|tv size|tv edit|remix|live at|live ver|sped up|slowed|\bmr\b|메들리|연주곡|commentary)/i;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchJson(url, timeoutMs = 8000) {
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'MusicDrift/2.0' },
      signal: AbortSignal.timeout(timeoutMs)
    });
    if (res.ok) return await res.json();
  } catch {}
  return null;
}

function normKey(artist, title) {
  const a = String(artist || '').split('(')[0].toLowerCase().replace(/[^a-z0-9가-힣ぁ-んァ-ヶ一-龯]/g, '');
  const t = String(title || '').split('(')[0].split(' - ')[0].toLowerCase().replace(/[^a-z0-9가-힣ぁ-んァ-ヶ一-龯]/g, '');
  return `${a}__${t}`;
}

function classifyChartTrack(artistName, title, country, genresText) {
  const isAnime = country === 'JP' && (ANIME_TITLE_RE.test(title) || genresText.includes('anime'));
  if (isAnime) return { macro: 'anime', genreGroup: 'anierock' };

  if (country === 'KR') {
    if (/(day6|데이식스|qwer|잔나비|혁오|실리카겔|넬|nell|검정치마|루시|lucy|터치드|유다빈|버스커|자우림|씨엔블루|cnblue|ftisland|yb|윤도현)/i.test(artistName)) {
      return { macro: 'kpop', genreGroup: /검정치마|넬|nell|잔나비|혁오|실리카겔/i.test(artistName) ? 'indie' : 'kband' };
    }
    if (/(bts|방탄|투모로우바이투게더|txt|에이티즈|ateez|세븐틴|seventeen|exo|엑소|nct|라이즈|riize|tws|투어스|boynextdoor|보이넥스트도어|코르티스|stray kids|스트레이 키즈|enhypen|엔하이픈|zerobaseone|제로베이스원|bigbang|빅뱅|shinee|샤이니|동방신기|몬스타엑스|더보이즈|트레저|갓세븐|정국)/i.test(artistName)) {
      if (/코드 쿤스트|crush|크러쉬/i.test(artistName)) return { macro: 'kpop', genreGroup: 'hiphop' };
      return { macro: 'kpop', genreGroup: 'bg' };
    }
    if (/(코드 쿤스트|식케이|릴 모쉬핏|crush|크러쉬|dpr|지코|zico|박재범|창모|기리보이|이영지|g-dragon|지드래곤|비오|딘|dean|에픽하이|다이나믹듀오|사이먼|로꼬|헤이즈)/i.test(artistName) || genresText.includes('hip-hop') || genresText.includes('rap') || genresText.includes('r&b')) {
      return { macro: 'kpop', genreGroup: 'hiphop' };
    }
    if (/(아일릿|illit|아이브|ive|aespa|에스파|newjeans|뉴진스|le sserafim|르세라핌|twice|트와이스|blackpink|블랙핑크|nmixx|엔믹스|리센느|rescene|hearts2hearts|하츠투하츠|키키|kiiikiii|베스티|babymonster|베이비몬스터|meovv|itzy|있지|stayc|스테이씨|프로미스나인|여자아이들|red velvet|레드벨벳|소녀시대|카라|2ne1|원더걸스|오마이걸|키스오브라이프|kiss of life|a2o|튜이드)/i.test(artistName)) {
      return { macro: 'kpop', genreGroup: 'gg' };
    }
    if (/(머무르|팀|성시경|박효신|아이유|iu|태연|화사|폴킴|임영웅|이무진|로이킴|다비치|최유리|진영|민희|10cm|악뮤|akmu|볼빨간|백예린|윤하|멜로망스|비비|bibi|우즈|woodz|이창섭|김범수|나얼|거미|백지영|에일리)/i.test(artistName) || genresText.includes('ballad')) {
      return { macro: 'kpop', genreGroup: /(10cm|악뮤|akmu|볼빨간|백예린|비비|머무르)/i.test(artistName) ? 'indie' : 'ballad' };
    }
    if (genresText.includes('rock') || genresText.includes('alternative') || genresText.includes('indie')) {
      return { macro: 'kpop', genreGroup: 'indie' };
    }
    return { macro: 'kpop', genreGroup: 'reiwapop' };
  }

  // JP classification
  if (/(mrs\. green apple|vaundy|back number|official髭男|king gnu|one ok rock|マカロニえんぴつ|radwimps|spyair|米津玄師|bump of chicken|ヨルシカ|ずっと真夜中|あいみょん|スピッツ|mr\.children|サカナクション|東京事変|ellegarden|asian kung-fu|l'arc|x japan|glay|uverworld|10-feet|novelbright|sekai no owari|my first story|man with a mission|kana-boon|緑黄色社会|sumika|saucy dog|wurts|imase|藤井 風|fujii kaze|星野源)/i.test(artistName) || genresText.includes('rock') || genresText.includes('alternative')) {
    return { macro: 'jband', genreGroup: /(ヨルシカ|ずっと真夜中|あいみょん|サカナクション|東京事変|マカロニえんぴつ)/i.test(artistName) ? 'indie' : 'guitarrock' };
  }
  if (/(m!lk|sixtones|snow man|timelesz|嵐|arashi|=love|cutie street|fruits zipper|ebidan|超特急|乃木坂|櫻坂|日向坂|akb48|aiscream|なにわ男子|king & prince|travis japan|niziu|illit|tws|ive|aespa|le sserafim|twice|newjeans|hana|be:first|jo1|ini|me:i)/i.test(artistName)) {
    return { macro: 'chart', genreGroup: /(m!lk|sixtones|snow man|timelesz|嵐|ebidan|超特急|なにわ男子|be:first|jo1|ini)/i.test(artistName) ? 'bg' : 'jpidol' };
  }
  if (genresText.includes('hip-hop') || genresText.includes('rap') || /(kvi baba|creepy nuts|awich|ちゃんみな|chanmina|bad hop)/i.test(artistName)) {
    return { macro: 'chart', genreGroup: 'hiphop' };
  }
  if (/(ado|yoasobi|初音|deco\*27|eve|なとり|natori|ツユ|kanaria)/i.test(artistName)) {
    return { macro: 'anime', genreGroup: 'vocaloid' };
  }
  return { macro: 'chart', genreGroup: 'reiwapop' };
}

async function main() {
  const catalog = [];
  const seenKeys = new Map();

  let staticYt = { byCardId: {}, relatedByVideoId: {} };
  const ytDbPath = path.join(__dirname, 'static_yt_db.json');
  if (fs.existsSync(ytDbPath)) {
    try { staticYt = JSON.parse(fs.readFileSync(ytDbPath, 'utf8')); } catch {}
  }

  // 1) Seed curated landmark songs (with pre-warmed YouTube MV IDs & Korean commentary!)
  const curated = loadCuratedBase();
  for (const s of curated) {
    const k = normKey(s.artist, s.title);
    const yt = staticYt.byCardId[s.id];
    const obj = {
      ...s,
      artwork: yt?.artwork || null,
      videoId: yt?.videoId || null,
      duration: yt?.duration || '',
      deezerId: null,
      liveChartRank: null
    };
    seenKeys.set(k, obj);
    catalog.push(obj);
  }
  console.log(`1) Curated landmarks loaded: ${catalog.length}`);

  // 2) Live Official Apple Music Top 100 Charts (KR 100 + JP 100!)
  for (const cfg of [
    { url: 'https://rss.applemarketingtools.com/api/v2/kr/music/most-played/100/songs.json', country: 'KR' },
    { url: 'https://rss.applemarketingtools.com/api/v2/jp/music/most-played/100/songs.json', country: 'JP' }
  ]) {
    const data = await fetchJson(cfg.url, 10000);
    const results = data?.feed?.results || [];
    for (let i = 0; i < results.length; i++) {
      const r = results[i];
      if (!r.name || !r.artistName || SKIP_TRACK_RE.test(r.name)) continue;
      const rank = i + 1;
      const k = normKey(r.artistName, r.name);
      const existing = seenKeys.get(k);
      if (existing) {
        if (!existing.liveChartRank || rank < existing.liveChartRank) {
          existing.liveChartRank = rank;
          existing.liveChartCountry = cfg.country;
          existing.isChartTop = true;
        }
        continue;
      }

      const d = r.releaseDate ? new Date(r.releaseDate) : new Date();
      let year = d.getFullYear();
      let month = d.getMonth() + 1;
      if (Number.isNaN(year) || year < 1978 || year > 2026) { year = 2026; month = 12; }

      const genresText = (r.genres || []).map(g => g.name).join(' ').toLowerCase();
      const { macro, genreGroup } = classifyChartTrack(r.artistName, r.name, cfg.country, genresText);

      const obj = {
        id: `chart-${cfg.country.toLowerCase()}-${r.id}`,
        title: r.name,
        artist: r.artistName,
        year,
        month,
        country: cfg.country,
        macro,
        genreGroup,
        isChartTop: true,
        liveChartRank: rank,
        liveChartCountry: cfg.country,
        note: `🏆 ${cfg.country === 'KR' ? '한국' : '일본'} 실시간 차트 #${rank} (${year}.${String(month).padStart(2, '0')} 발매)`,
        query: `${r.artistName} ${r.name} official MV`,
        artwork: r.artworkUrl100 ? r.artworkUrl100.replace('100x100bb', '600x600bb') : null,
        videoId: null,
        deezerId: null,
        duration: ''
      };
      seenKeys.set(k, obj);
      catalog.push(obj);
    }
  }
  console.log(`2) After live Apple Music KR/JP Top 100 charts: ${catalog.length}`);

  // 3) Automated Deezer Top Tracks + Exact Album Release Date Harvest
  const albumDateCache = new Map();
  async function getAlbumDate(albumId) {
    if (!albumId) return null;
    if (albumDateCache.has(albumId)) return albumDateCache.get(albumId);
    const alb = await fetchJson(`https://api.deezer.com/album/${albumId}`, 6000);
    let parsed = null;
    if (alb && alb.release_date) {
      const m = /^(\d{4})-(\d{2})/.exec(alb.release_date);
      if (m) {
        const y = Number(m[1]);
        const mo = Number(m[2]);
        if (y >= 1978 && y <= 2026) parsed = { year: y, month: Math.min(12, Math.max(1, mo)), albumTitle: alb.title || '' };
      }
    }
    albumDateCache.set(albumId, parsed);
    return parsed;
  }

  let idx = 0;
  let done = 0;
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (idx < ROSTER.length) {
      const entry = ROSTER[idx++];
      try {
        const aRes = await fetchJson(`https://api.deezer.com/search/artist?q=${encodeURIComponent(entry.q)}&limit=1`, 7000);
        const artistObj = aRes?.data?.[0];
        if (!artistObj) { done++; continue; }

        const topRes = await fetchJson(`https://api.deezer.com/artist/${artistObj.id}/top?limit=${entry.limit + 4}`, 7000);
        const tracks = topRes?.data || [];
        let added = 0;

        for (const tr of tracks) {
          if (added >= entry.limit) break;
          if (!tr.title || SKIP_TRACK_RE.test(tr.title)) continue;

          const artistName = entry.display || tr.artist?.name || entry.q;
          const k = normKey(artistName, tr.title);
          if (seenKeys.has(k)) continue;

          const albInfo = await getAlbumDate(tr.album?.id);
          if (!albInfo) continue;

          const isAnime = entry.macro === 'anime' || (entry.country === 'JP' && ANIME_TITLE_RE.test(tr.title));
          const macro = isAnime ? 'anime' : entry.macro;
          const genreGroup = isAnime && entry.genre !== 'vocaloid' && entry.genre !== 'hiphop' ? 'anierock' : entry.genre;

          const dur = tr.duration ? `${Math.floor(tr.duration / 60)}:${String(tr.duration % 60).padStart(2, '0')}` : '';
          const art = tr.album?.cover_big || tr.album?.cover_medium || null;

          const dzObj = {
            id: `dz-${entry.country.toLowerCase()}-${tr.id}`,
            title: tr.title,
            artist: artistName,
            year: albInfo.year,
            month: albInfo.month,
            country: entry.country,
            macro,
            genreGroup,
            isChartTop: added < 2,
            note: albInfo.albumTitle ? `${albInfo.albumTitle} · ${albInfo.year}.${String(albInfo.month).padStart(2, '0')}` : `${albInfo.year}년 인기곡`,
            query: `${entry.q} ${tr.title} official`,
            artwork: art,
            videoId: null,
            deezerId: tr.id,
            duration: dur
          };
          seenKeys.set(k, dzObj);
          catalog.push(dzObj);
          added++;
        }
      } catch {}

      done++;
      if (done % 20 === 0 || done === ROSTER.length) {
        console.log(`3) Harvested ${done}/${ROSTER.length} artists -> total catalog: ${catalog.length} songs`);
      }
      await sleep(90);
    }
  }));

  // 4) Auto-assign rich clickable #hashtags to EVERY song in catalog (preserving curated tags!)
  const SHORTS_RE = /(愛♡スクリ|スクリ～ム|나니가 스키|bling-bang|otonoke|オトノケ|はいよろこんで|night dancer|apt\.|supernova|고민중독|밤양갱|아무노래|plastic love|stay with me|恋愛サーキュレーション|可愛くてごめん|overdose|シカ色|わたしの一番かわいい|アイドル|idol|死ぬのがいいわ|うっせぇわ|サインはb|うまぴょい|もってけ|青い珊瑚礁|ditto|magnetic|love attack)/i;
  const SEIYUU_RE = /(aiscream|러브라이브|μ's|우마무스메|하나자와|花澤|히라노|平野|방과후|放課後|결속밴드|結束バンド|사카모토 마아야|坂本真綾|미나세|水瀬|하야미 사오리|早見沙織|성우|b코마치|b小町|사슴부|らきすた|스즈미야 하루히|케이온)/i;
  const SINGALONG_RE = /(サムライハート|オレンジ|가시|나는 나비|말 달리자|怪獣の花唄|한 페이지|welcome to the show|happy|endless rain|心臓を捧げよ|紅蓮の弓矢|butter-fly|残酷な天使|we are|ウィーアー|go!!!|第ゼロ感|snow halation|うまぴょい|캔디|candy|fantastic baby|벚꽃 엔딩|사건의 지평선|drowning)/i;

  function computeAutoTags(t) {
    const set = new Set(Array.isArray(t.tags) ? t.tags : []);
    const hay = `${t.title || ''} ${t.artist || ''} ${t.note || ''}`;

    if (SHORTS_RE.test(hay)) set.add('#숏츠유행');
    if (SEIYUU_RE.test(hay)) set.add('#성우노래');
    if (SINGALONG_RE.test(hay)) set.add('#떼창근본');

    if (t.macro === 'anime' || t.genreGroup === 'anierock') set.add('#애니OP·ED');
    if (t.macro === 'jband' || t.genreGroup === 'guitarrock' || t.genreGroup === 'visualrock') set.add('#일본밴드');
    if (t.genreGroup === 'gg') set.add('#걸그룹');
    if (t.genreGroup === 'bg') set.add('#보이그룹');
    if (t.genreGroup === 'kband') set.add('#K-청춘밴드');
    if (t.genreGroup === 'noraebang') set.add('#노래방18번');
    if (t.genreGroup === 'ballad') set.add('#감성발라드');
    if (t.genreGroup === 'citypop') set.add('#새벽드라이브');
    if (t.genreGroup === 'vocaloid') set.add('#보컬로이드');
    if (t.genreGroup === 'cyworld') set.add('#싸이월드감성');
    if (t.genreGroup === 'indie') set.add('#인디감성');
    if (t.genreGroup === 'hiphop') set.add('#힙합·그루브');
    if (t.year <= 1999) set.add('#90s레트로');
    if (t.isChartTop && set.size < 3) set.add('#차트상위');

    return Array.from(set).slice(0, 4);
  }

  catalog.forEach(t => { t.tags = computeAutoTags(t); });

  // Sort: newest year -> newest month -> curated first -> chart toppers first
  catalog.sort((a, b) =>
    (b.year - a.year) ||
    (b.month - a.month) ||
    ((b.isCurated ? 1 : 0) - (a.isCurated ? 1 : 0)) ||
    ((b.isChartTop ? 1 : 0) - (a.isChartTop ? 1 : 0))
  );

  const stats = {
    total: catalog.length,
    kr: catalog.filter(c => c.country === 'KR').length,
    jp: catalog.filter(c => c.country === 'JP').length,
    chart: catalog.filter(c => c.isChartTop).length,
    kpop: catalog.filter(c => c.macro === 'kpop' || (c.country === 'KR' && c.macro === 'chart')).length,
    jband: catalog.filter(c => c.macro === 'jband').length,
    anime: catalog.filter(c => c.macro === 'anime').length,
    years: Array.from(new Set(catalog.map(c => c.year))).length
  };

  const outPath = path.join(__dirname, 'catalog.json');
  fs.writeFileSync(outPath, JSON.stringify({ updatedAt: new Date().toISOString(), stats, tracks: catalog }), 'utf8');
  const kb = Math.round(fs.statSync(outPath).size / 1024);
  console.log(`\nSUCCESS! Wrote catalog.json (${kb} KB)`);
  console.log(JSON.stringify(stats, null, 2));
}

main().catch((err) => { console.error(err); process.exit(1); });
