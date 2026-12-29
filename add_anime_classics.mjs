import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const seedPath = path.join(__dirname, 'curated_seed.json');
const ytDbPath = path.join(__dirname, 'static_yt_db.json');

const ANIME_CLASSICS = [
  // 90s Legendary Anime OP/ED
  { id: 'ani-93-slamdunk-op', title: '君が好きだと叫びたい (너를 좋아한다고 외치고 싶어)', artist: 'BAAD', year: 1993, month: 12, note: '🏀 슬램덩크 1기 OP! 전주 기타 리프만 나와도 강백호가 뛰쳐나오는 전설.', query: 'BAAD 君が好きだと叫びたい' },
  { id: 'ani-95-eva', title: '残酷な天使のテーゼ (잔혹한 천사의 테제)', artist: '타카하시 요코 (高橋洋子)', year: 1995, month: 10, note: '🤖 신세기 에반게리온 OP! 애니송 역사상 가장 위대한 국가급 명곡.', query: '高橋洋子 残酷な天使のテーゼ official' },
  { id: 'ani-96-kenshin', title: 'そばかす (주근깨)', artist: 'JUDY AND MARY', year: 1996, month: 2, note: '⚔️ 바람의 검심 1기 OP! 90년대 일본 팝 펑크 록의 아이콘.', query: 'JUDY AND MARY そばかす' },
  { id: 'ani-97-conan', title: '謎 (수수께끼)', artist: '코마츠 미호 (小松未歩)', year: 1997, month: 5, note: '🔎 명탐정 코난 3기 OP! 한국 더빙판까지 전 세대가 아는 멜로디.', query: '小松未歩 謎' },
  { id: 'ani-98-bebop', title: 'Tank!', artist: 'Seatbelts (칸노 요코)', year: 1998, month: 5, note: '🚀 카우보이 비밥 OP! 3, 2, 1, Let\'s Jam! 빅밴드 재즈의 끝판왕.', query: 'Cowboy Bebop Tank! Seatbelts' },
  { id: 'ani-99-digimon', title: 'Butter-Fly', artist: '와다 코지 (和田光司)', year: 1999, month: 4, note: '🦋 디지몬 어드벤처 OP! 무한한 꿈을 안고 날아오른 90년대생 영원한 명곡.', query: '和田光司 Butter-Fly digimon' },
  { id: 'ani-99-onepiece', title: 'ウィーアー! (We Are!)', artist: '키타다니 히로시 (きただにひろし)', year: 1999, month: 11, note: '🏴‍☠️ 원피스 1기 OP! 대해적 시대의 막을 올린 모험의 찬가.', query: 'きただにひろし ウィーアー We Are' },
  { id: 'ani-99-sakura', title: 'プラチナ (플래티넘)', artist: '사카모토 마아야 (坂本真綾)', year: 1999, month: 10, note: '🌸 카드캡터 사쿠라 3기 OP! 칸노 요코 작곡의 눈부신 청량감.', query: '坂本真綾 プラチナ' },

  // 2000s Legendary Anime OP/ED
  { id: 'ani-00-inuyasha', title: 'CHANGE THE WORLD', artist: 'V6', year: 2000, month: 10, note: '🐕 이누야샤 1기 OP! 전국시대로 타임슬립하던 투니버스 감성.', query: 'V6 CHANGE THE WORLD Inuyasha' },
  { id: 'ani-01-inuyasha-ed', title: '深い森 (깊은 숲)', artist: 'Do As Infinity', year: 2001, month: 6, note: '🌙 이누야샤 2기 ED! 셋쇼마루가 걷던 그 아련한 밤공기.', query: 'Do As Infinity 深い森 MV' },
  { id: 'ani-03-fma-melissa', title: 'メリッサ (멜리사)', artist: '포르노그라피티 (ポルノグラフィティ)', year: 2003, month: 9, note: '⚗️ 강철의 연금술사 1기 OP! 질주하는 베이스와 기타의 근본.', query: 'ポルノグラフィティ メリッサ MV' },
  { id: 'ani-04-naruto-go', title: 'GO!!!', artist: 'FLOW', year: 2004, month: 4, note: '🍥 나루토 4기 OP! We are Fighting Dreamers 떼창 근본.', query: 'FLOW GO!!! MV' },
  { id: 'ani-05-bleach-op1', title: '*~アスタリスク~ (애스터리스크)', artist: 'ORANGE RANGE', year: 2005, month: 2, note: '⚔️ 블리치 1기 OP! 2000년대 중반 최강 스타일리시 애니 오프닝.', query: 'ORANGE RANGE アスタリスク' },
  { id: 'ani-05-bleach-op2', title: 'D-tecnoLife', artist: 'UVERworld', year: 2005, month: 7, note: '🔥 블리치 2기 OP! UVERworld의 전설을 연 폭발적 데뷔 싱글.', query: 'UVERworld D-tecnoLife MV' },
  { id: 'ani-06-geass', title: 'COLORS', artist: 'FLOW', year: 2006, month: 11, note: '♟️ 코드 기아스 1기 OP! Jibun Wo~ 한 소절로 전율 돋는 명곡.', query: 'FLOW COLORS MV' },
  { id: 'ani-06-haruhi', title: 'God knows...', artist: '히라노 아야 (스즈미야 하루히)', year: 2006, month: 6, note: '🎸 스즈미야 하루히의 우울 삽입곡! 밴드부 기타 키즈들의 영원한 로망.', query: 'God knows 涼宮ハルヒ' },
  { id: 'ani-07-gurren', title: '空色デイズ (하늘색 데이즈)', artist: '나카가와 쇼코 (中川翔子)', year: 2007, month: 6, note: '🌀 천원돌파 그렌라간 OP! 하늘을 뚫는 열혈 드릴 감성.', query: '中川翔子 空色デイズ MV' },
  { id: 'ani-09-keion', title: 'Don\'t say "lazy"', artist: '방과후 티타임 (放課後ティータイム)', year: 2009, month: 4, note: '🍰 케이온! 1기 ED! 걸즈 밴드 붐을 일으킨 시크한 록 사운드.', query: 'Dont say lazy K-ON' },
  { id: 'ani-09-railgun', title: 'only my railgun', artist: 'fripSide', year: 2009, month: 11, note: '⚡ 어떤 과학의 초전자포 OP! 신스 록 애니송의 교과서.', query: 'fripSide only my railgun MV' },
  { id: 'ani-09-renai', title: '恋愛サーキュレーション (연애 서큘레이션)', artist: '하나자와 카나 (花澤香菜)', year: 2009, month: 10, note: '🎀 바케모노가타리 4기 OP! 전 세계 밈과 틱톡을 정복한 세노~', query: '恋愛サーキュレーション 花澤香菜' },

  // 2010s Legendary Anime OP/ED
  { id: 'ani-10-naruto-sign', title: 'Sign', artist: 'FLOW', year: 2010, month: 1, note: '🍥 나루토 질풍전 6기 OP! 지라이야·이타치 편을 울린 명곡.', query: 'FLOW Sign MV' },
  { id: 'ani-11-madoka', title: 'コネクト (Connect)', artist: 'ClariS', year: 2011, month: 2, note: '✨ 마법소녀 마도카☆마기카 OP! 밝은 멜로디 뒤 숨겨진 반전의 명곡.', query: 'ClariS コネクト MV' },
  { id: 'ani-12-sao', title: 'crossing field', artist: 'LiSA', year: 2012, month: 8, note: '⚔️ 소드 아트 온라인 1기 OP! LiSA를 애니송 여왕으로 만든 출세작.', query: 'LiSA crossing field MV' },
  { id: 'ani-13-gintama-sakura', title: 'サクラミツツキ (사쿠라미츠츠키)', artist: 'SPYAIR', year: 2013, month: 3, note: '🌸 은혼 일국경성편 OP! 사무라이하트와 함께 스파이에어 2대 명곡.', query: 'SPYAIR サクラミツツキ MV' },
  { id: 'ani-14-haikyu-imagination', title: 'イマジネーション (Imagination)', artist: 'SPYAIR', year: 2014, month: 4, note: '🏐 하이큐!! 1기 OP! 10년 뒤 오렌지까지 이어진 하이큐 인연의 시작.', query: 'SPYAIR イマジネーション MV' },
  { id: 'ani-14-shigatsu', title: '光るなら (빛난다면)', artist: 'Goose house', year: 2014, month: 11, note: '🎹 4월은 너의 거짓말 1기 OP! 봄바람처럼 눈부시고 아련한 합창.', query: 'Goose house 光るなら MV' },
  { id: 'ani-15-kekkai', title: 'シュガーソングとビターステップ', artist: 'UNISON SQUARE GARDEN', year: 2015, month: 5, note: '🕺 혈계전선 ED! 엔딩 댄스와 현란한 베이스로 전설이 된 곡.', query: 'UNISON SQUARE GARDEN シュガーソングとビターステップ MV' },
  { id: 'ani-15-onepunch', title: 'THE HERO !! ~怒れる拳に火をつけろ~', artist: 'JAM Project', year: 2015, month: 10, note: '👊 원펀맨 1기 OP! 원펀치 한 방에 모든 스트레스를 날리는 헤비메탈.', query: 'JAM Project THE HERO One Punch Man' },
  { id: 'ani-16-sparkle', title: 'スパークル (Sparkle)', artist: 'RADWIMPS', year: 2016, month: 8, note: '☄️ 너의 이름은. 혜성 낙하 씬 삽입곡! 전전전세와 쌍벽을 이루는 감동.', query: 'RADWIMPS スパークル MV' },
  { id: 'ani-17-aot-shinzou', title: '心臓を捧げよ! (심장을 바쳐라!)', artist: 'Linked Horizon', year: 2017, month: 5, note: '🛡️ 진격의 거인 2기 OP! 사사게요! 전 세계 애니 팬 대통합 떼창.', query: 'Linked Horizon 心臓を捧げよ' },
  { id: 'ani-17-mha-peace', title: 'ピースサイン (피스 사인)', artist: '요네즈 켄시 (米津玄師)', year: 2017, month: 6, note: '💥 나의 히어로 아카데미아 2기 OP! 청춘 질주감의 교과서.', query: '米津玄師 ピースサイン MV' },
  { id: 'ani-19-fireforce', title: 'インフェルノ (Inferno)', artist: 'Mrs. GREEN APPLE', year: 2019, month: 7, note: '🔥 불꽃 소방대 1기 OP! 미세스 그린 애플의 폭발적 하이톤 록.', query: 'Mrs GREEN APPLE インフェルノ MV' },

  // 2020s Legendary Anime OP/ED
  { id: 'ani-20-jjk-kaikai', title: '廻廻奇譚 (회회기담)', artist: 'Eve', year: 2020, month: 10, note: '👁️ 주술회전 1기 OP! 속도감 있는 보컬과 기타로 글로벌 대히트.', query: 'Eve 廻廻奇譚 MV' },
  { id: 'ani-20-kimetsu-homura', title: '炎 (불꽃)', artist: 'LiSA', year: 2020, month: 10, note: '🔥 귀멸의 칼날 무한열차편 주제가! 일본 레코드 대상 수상작.', query: 'LiSA 炎 MV' },
  { id: 'ani-21-kimetsu-zankyo', title: '残響散歌 (잔향산가)', artist: 'Aimer', year: 2021, month: 12, note: '🎆 귀멸의 칼날 환락의 거리편 OP! 2022 빌보드 재팬 연간 1위.', query: 'Aimer 残響散歌 MV' },
  { id: 'ani-22-spyxfamily', title: 'ミックスナッツ (Mixed Nuts)', artist: 'Official髭男dism', year: 2022, month: 4, note: '🥜 스파이 패밀리 1기 OP! 재즈·스윙과 록이 뒤섞인 천재적 편곡.', query: 'Official髭男dism ミックスナッツ MV' },
  { id: 'ani-22-bocchi-op', title: '青春コンプレックス (청춘 콤플렉스)', artist: '결속밴드 (結束バンド)', year: 2022, month: 10, note: '🎸 봇치 더 록! OP! 진짜 인디 기타록 퀄리티로 록 팬들까지 사로잡음.', query: '結束バンド 青春コンプレックス' },
  { id: 'ani-22-bocchi-seiza', title: '星座になれたら (별자리가 될 수 있다면)', artist: '결속밴드 (結束バンド)', year: 2022, month: 12, note: '🌟 봇치 더 록! 최종화 라이브 곡! 기타 솔로가 가슴을 울리는 명곡.', query: '結束バンド 星座になれたら' },
  { id: 'ani-22-slamdunk-movie', title: '第ゼロ感 (제0감)', artist: '10-FEET', year: 2022, month: 11, note: '🏀 더 퍼스트 슬램덩크 ED! 한국 극장가까지 휩쓴 뜨거운 밴드 록.', query: '10-FEET 第ゼロ感 MV' },
  { id: 'ani-23-jjk-ao', title: '青のすみか (푸른 거처)', artist: '키타니 타츠야 (キタニタツヤ)', year: 2023, month: 7, note: '💙 주술회전 회옥·옥절 OP! 고죠와 게토의 푸른 여름을 담은 명곡.', query: 'キタニタツヤ 青のすみか MV' },
  { id: 'ani-23-frieren-yuusha', title: '勇者 (용사)', artist: 'YOASOBI', year: 2023, month: 9, note: '🧙 장송의 프리렌 1기 OP! 힘멜과의 기억을 노래한 웅장한 신스 팝.', query: 'YOASOBI 勇者 MV' },
  { id: 'ani-24-frieren-haru', title: '晴る (맑음)', artist: '요루시카 (ヨルシカ)', year: 2024, month: 1, note: '☀️ 장송의 프리렌 2쿨 OP! 비 갠 뒤의 맑은 하늘 같은 밴드 록.', query: 'ヨルシカ 晴る MV' }
];

const existing = JSON.parse(fs.readFileSync(seedPath, 'utf8'));
const existingIds = new Set(existing.map(x => x.id));
let added = 0;

for (const a of ANIME_CLASSICS) {
  if (existingIds.has(a.id)) continue;
  existing.push({
    ...a,
    country: 'JP',
    macro: 'anime',
    genreGroup: 'anierock',
    isChartTop: true,
    isCurated: true,
    branches: []
  });
  added++;
}

fs.writeFileSync(seedPath, JSON.stringify(existing, null, 2), 'utf8');
console.log(`Added ${added} iconic anime OP/ED classics to curated_seed.json (total curated: ${existing.length})`);

// Pre-warm YouTube MV IDs & thumbnails directly for the newly added anime songs!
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

const needYt = ANIME_CLASSICS.filter(a => !ytDb.byCardId[a.id]?.videoId);
console.log(`Pre-warming YouTube IDs for ${needYt.length} anime classics...`);

let idx = 0;
let okCount = 0;
await Promise.all(Array.from({ length: 5 }, async () => {
  while (idx < needYt.length) {
    const t = needYt[idx++];
    try {
      const res = await fetch(`https://www.youtube.com/results?search_query=${encodeURIComponent(t.query)}`, {
        headers: YT_HEADERS,
        signal: AbortSignal.timeout(5000)
      });
      if (res.ok) {
        const items = parseSearch(await res.text());
        if (items.length > 0) {
          const p = items[0];
          ytDb.byCardId[t.id] = {
            artwork: p.thumbnail,
            duration: p.duration || '',
            videoId: p.videoId,
            channel: p.channel || '',
            candidates: items.slice(0, 3)
          };
          okCount++;
        }
      }
    } catch {}
  }
}));

fs.writeFileSync(ytDbPath, JSON.stringify(ytDb), 'utf8');
console.log(`Pre-warmed ${okCount}/${needYt.length} anime classics into static_yt_db.json!`);
