// =========================================================================
// MusicDrift v4 — Dynamic 400+ Song Catalog Engine (1980–2026.12)
// - Loads ./catalog.json (auto-updated monthly via GitHub Actions!) + ./static_yt_db.json
// - Macro Category Lenses: 전체 / 🏆 차트 상위 / 🇰🇷 대중가요 / 🎸 일본 밴드 / 🎬 일본 애니
// - Click any Year on vertical spine -> Accordion-expands into Monthly sub-nodes (12월 ↓ 1월)
// - Hybrid Playback: Full YouTube MV Embed + Live Deezer JSONP 30s MP3 Preview Fallback
// - Infinite Sideways Multi-Depth Cascading (1단계 -> 2단계 -> 3단계 -> 4단계 ... ∞)
// =========================================================================
const GENRE_META = {
  gg:         { label: '🎀 걸그룹',              colorClass: 'kr',     theme: 'kr'     },
  bg:         { label: '🔥 보이그룹',            colorClass: 'kr',     theme: 'kr'     },
  anierock:   { label: '🎬 애니 록(OP/ED)',      colorClass: 'jp',     theme: 'jp'     },
  guitarrock: { label: '🎸 청춘 기타록',         colorClass: 'jrock',  theme: 'jrock'  },
  visualrock: { label: '⚡ 비주얼·하드록',       colorClass: 'jrock',  theme: 'jrock'  },
  kband:      { label: '🥁 K-청춘밴드',          colorClass: 'jrock',  theme: 'jrock'  },
  noraebang:  { label: '🎤 노래방 록발라드',     colorClass: 'mint',   theme: 'mint'   },
  ballad:     { label: '💧 감성 발라드',         colorClass: 'mint',   theme: 'mint'   },
  ost:        { label: '🎞️ 드라마·영화 OST',     colorClass: 'jp',     theme: 'jp'     },
  hiphop:     { label: '🎧 국힙·J-힙합',         colorClass: 'purple', theme: 'purple' },
  cyworld:    { label: '🌰 싸이월드 BGM',        colorClass: 'gold',   theme: 'gold'   },
  indie:      { label: '🌿 홍대·시부야 인디',    colorClass: 'teal',   theme: 'teal'   },
  vocaloid:   { label: '💎 보컬로이드·우타이테', colorClass: 'cyan',   theme: 'cyan'   },
  citypop:    { label: '🌃 도쿄·서울 시티팝',    colorClass: 'gold',   theme: 'gold'   },
  jpidol:     { label: '⭐ 일본 아이돌',         colorClass: 'kr',     theme: 'kr'     },
  reiwapop:   { label: '✨ 차트·트렌드 팝',      colorClass: 'jp',     theme: 'jp'     }
};

const YEAR_SUBTITLES = {
  2026: '2026.12 현재 · 완전체 컴백 & 애니송 최전성기',
  2025: 'G-DRAGON 귀환 · IVE · 요네즈 켄시',
  2024: 'APT. · 하이큐 오렌지 · K-밴드 붐',
  2023: '최애의 아이 · 아이브 · 킹누',
  2022: '뉴진스 Ditto · 사건의 지평선 · 스즈메',
  2021: '아이유 라일락 · back number 수평선',
  2020: '괴수의 꽃노래 · 후지이 카제 · 다이너마이트',
  2019: 'DAY6 · YOASOBI · 히게단 · 킹누 원년',
  2018: '블랙핑크 · 요네즈 켄시 Lemon · 아이묭',
  2016: '트와이스 · 너의 이름은. · 코이 댄스',
  2014: '혁오 위잉위잉 · 썸 · 나루토 실루엣',
  2012: '벚꽃 엔딩 · 원오크락 · 빅뱅',
  2011: 'SPYAIR 사무라이하트 · 2NE1 · 천본앵',
  2010: '아이유 좋은 날 · AKB48 · CNBLUE',
  2009: '소녀시대 Gee · 카라 미스터 · YUI Again',
  2008: '동방신기 주문 · DOES 돈텐 · 원더걸스',
  2005: '버즈 가시 · SG워너비 · 00s 노래방 국룰',
  2004: '라르크 READY STEADY GO · 아지캉 · 눈의 꽃',
  2000: '밀레니엄 · 포지션 · 모닝구무스메 · 우타다',
  1996: 'H.O.T. 캔디 · 스피츠 체리 · 1세대 개막',
  1992: '서태지와 아이들 · 슬램덩크 WANDS · ZARD',
  1985: '유재하 · 들국화 · 도쿄 시티팝 · X JAPAN'
};

const SPINE_X = 6400;

// Dynamic catalog storage
let ALL_TRACKS = [];
let TRACK_BY_ID = new Map();
let ERAS = [];

let staticDb = { byCardId: {}, relatedByVideoId: {}, flatPool: [] };

const state = {
  panX: 0,
  panY: 0,
  scale: 0.78,
  overviewScale: 0.78,
  focusedCardId: null,
  isFocusZoomed: false,
  macroFilter: 'all',               // 'all' | 'chart' | 'kpop' | 'jband' | 'anime'
  activeSlotId: null,
  activeCatFilter: 'all',
  expandedMonthYears: new Set(),
  stackIndex: {},
  lastPlayedSlotCard: {},
  savedSpurs: {},
  expandedIds: new Set(),
  dynamicBranches: {},
  dynamicOffsets: {},
  tagBoosts: {},                    // '#성우노래' -> weight (boosts matching tracks across board!)
  loadingBranchIds: new Set(),
  customBranches: {},
  playingCardId: null,
  playingMode: null,                // 'youtube' | 'audio' | 'popout'
  autoDriftEnabled: (function () {
    try { const v = localStorage.getItem('md_auto_drift'); return v === null ? true : v === 'true'; } catch { return true; }
  })(),                             // Default ON!
  playedHistory: new Set(),
  customNextChoice: {},             // fromCardId -> toCardId override
  preferredPlayMode: (function () {
    try { return localStorage.getItem('md_play_mode') || 'embed'; } catch { return 'embed'; }
  })(),                             // 'embed' | 'preview' | 'popout'
  isPlaying: false,
  mediaCache: {},
  hydratingIds: new Set(),
  modalTargetCard: null,
  modalTargetSide: 'right'
};

// HTML5 Audio fallback (for instant 30s Deezer MP3 previews on GitHub Pages without crossOrigin block!)
const previewAudio = new Audio();
previewAudio.preload = 'auto';
previewAudio.volume = 0.85;

// DOM refs
const viewport = document.getElementById('viewport');
const world = document.getElementById('world');
const edgesLayer = document.getElementById('edgesLayer');
const edgeLabelsLayer = document.getElementById('edgeLabelsLayer');
const nodesLayer = document.getElementById('nodesLayer');
const jumpYearInput = document.getElementById('jumpYearInput');
const toastEl = document.getElementById('toast');
const boostBar = document.getElementById('boostBar');
const fileBanner = document.getElementById('fileBanner');
if (window.location.protocol === 'file:') fileBanner.classList.add('show');

const trackStrip = document.getElementById('trackStrip');
const stripSlotLabel = document.getElementById('stripSlotLabel');
const stripCountBadge = document.getElementById('stripCountBadge');
const catPillsEl = document.getElementById('catPills');

const ytFloatPlayer = document.getElementById('ytFloatPlayer');
const ytFloatTitle = document.getElementById('ytFloatTitle');
const playerArt = document.getElementById('playerArt');
const playerTitle = document.getElementById('playerTitle');
const playerArtist = document.getElementById('playerArtist');
const ctrlPlayBtn = document.getElementById('ctrlPlayBtn');
const ctrlNextBtn = document.getElementById('ctrlNextBtn');
const btnAutoDrift = document.getElementById('btnAutoDrift');
const autoDriftText = document.getElementById('autoDriftText');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');
const timeCur = document.getElementById('timeCur');
const timeDur = document.getElementById('timeDur');
const playerSourceBadge = document.getElementById('playerSourceBadge');
const playerYtLink = document.getElementById('playerYtLink');

const searchModal = document.getElementById('searchModal');
const customSearchInput = document.getElementById('customSearchInput');
const searchResults = document.getElementById('searchResults');
const modalTitle = document.getElementById('modalTitle');

let renderedCardsMap = new Map();
let eraYPositions = new Map();

// =========================================================================
// 1. DYNAMIC ERAS BUILDER FROM CATALOG.JSON + MACRO CATEGORY LENS
// =========================================================================
function matchesMacro(track, macro) {
  if (macro === 'all') return true;
  if (macro === 'chart') return Boolean(track.isChartTop);
  if (macro === 'kpop') return track.country === 'KR';
  if (macro === 'jband') return track.country === 'JP' && track.macro === 'jband';
  if (macro === 'anime') return track.macro === 'anime' || track.genreGroup === 'anierock' || track.genreGroup === 'vocaloid';
  return true;
}

function buildErasFromCatalog() {
  const filtered = ALL_TRACKS.filter(t => matchesMacro(t, state.macroFilter));
  const byYear = new Map();

  filtered.forEach(t => {
    if (!byYear.has(t.year)) byYear.set(t.year, { left: [], right: [] });
    if (t.country === 'KR') byYear.get(t.year).left.push(t);
    else byYear.get(t.year).right.push(t);
  });

  // Sort each year's tracks so curated landmarks lead the Year overview (avoiding repeating 🔥 지금 차트's #1 card right below it!)
  const sortYearTracks = (arr) => arr.sort((a, b) => {
    const aCur = a.isCurated ? 0 : 1;
    const bCur = b.isCurated ? 0 : 1;
    if (aCur !== bCur) return aCur - bCur;
    const ar = a.liveChartRank || 999;
    const br = b.liveChartRank || 999;
    if (ar !== br) return ar - br;
    return (b.month || 6) - (a.month || 6);
  });

  const sortedYears = Array.from(byYear.keys()).sort((a, b) => b - a);

  const yearEras = sortedYears.map((yr) => {
    const bucket = byYear.get(yr);
    sortYearTracks(bucket.left);
    sortYearTracks(bucket.right);

    const monthSet = new Set();
    bucket.left.forEach(c => monthSet.add(c.month || 6));
    bucket.right.forEach(c => monthSet.add(c.month || 6));
    const sortedMonths = Array.from(monthSet).sort((a, b) => b - a);

    const monthRows = sortedMonths.map((m) => {
      const mm = String(m).padStart(2, '0');
      const lCards = bucket.left.filter(c => (c.month || 6) === m);
      const rCards = bucket.right.filter(c => (c.month || 6) === m);
      return {
        month: m,
        label: `${yr}.${mm}`,
        leftStack: lCards.length ? { slotId: `stack-kr-${yr}-m${m}`, title: `🇰🇷 ${yr}년 ${m}월 한국`, side: 'left', cards: lCards } : null,
        rightStack: rCards.length ? { slotId: `stack-jp-${yr}-m${m}`, title: `🇯🇵 ${yr}년 ${m}월 일본`, side: 'right', cards: rCards } : null
      };
    });

    const totalCount = bucket.left.length + bucket.right.length;
    const sub = YEAR_SUBTITLES[yr] || `${yr}년 대표곡 ${totalCount}곡 (한국 ${bucket.left.length} · 일본 ${bucket.right.length})`;

    return {
      id: `y-${yr}`,
      year: yr,
      label: String(yr),
      sub,
      isNow: false,
      leftStack: bucket.left.length ? { slotId: `stack-kr-${yr}`, title: `🇰🇷 ${yr} 한국 (${bucket.left.length}곡)`, side: 'left', cards: bucket.left } : null,
      rightStack: bucket.right.length ? { slotId: `stack-jp-${yr}`, title: `🇯🇵 ${yr} 일본 (${bucket.right.length}곡)`, side: 'right', cards: bucket.right } : null,
      monthRows
    };
  });

  // Top-most "🔥 지금 차트 (2026.12)" node — actual live charting Top 100 KR & JP tracks right now!
  const liveKR = filtered
    .filter(t => t.country === 'KR' && t.liveChartRank)
    .sort((a, b) => a.liveChartRank - b.liveChartRank);
  const liveJP = filtered
    .filter(t => t.country === 'JP' && t.liveChartRank)
    .sort((a, b) => a.liveChartRank - b.liveChartRank);

  // Put recent 2026 hits (like 아일릿 체포하겠어!) right at the very front of 지금 차트, keeping retro chart-climbers right behind
  const prioritizeRecentChart = (arr) => arr.slice().sort((a, b) => {
    const aRecent = a.year >= 2025 ? 0 : 1;
    const bRecent = b.year >= 2025 ? 0 : 1;
    if (aRecent !== bRecent) return aRecent - bRecent;
    return (a.liveChartRank || 999) - (b.liveChartRank || 999);
  });

  const liveKRSorted = prioritizeRecentChart(liveKR);
  const liveJPSorted = prioritizeRecentChart(liveJP);

  if (liveKRSorted.length || liveJPSorted.length) {
    ERAS = [
      {
        id: 'now-chart',
        year: 2026,
        isLiveChart: true,
        isNow: true,
        label: '🔥 지금 차트',
        sub: `2026.12 실시간 인기 (한국 ${liveKRSorted.length}곡 · 일본 ${liveJPSorted.length}곡)`,
        leftStack: liveKRSorted.length ? { slotId: 'stack-kr-now', title: `🔥 지금 한국 차트 (${liveKRSorted.length}곡)`, side: 'left', cards: liveKRSorted } : null,
        rightStack: liveJPSorted.length ? { slotId: 'stack-jp-now', title: `🔥 지금 일본 차트 (${liveJPSorted.length}곡)`, side: 'right', cards: liveJPSorted } : null,
        monthRows: []
      },
      ...yearEras
    ];
  } else {
    if (yearEras[0]) yearEras[0].isNow = true;
    ERAS = yearEras;
  }
}

function updateMacroCounts() {
  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setTxt('cnt-all', ALL_TRACKS.length);
  setTxt('cnt-chart', ALL_TRACKS.filter(t => matchesMacro(t, 'chart')).length);
  setTxt('cnt-kpop', ALL_TRACKS.filter(t => matchesMacro(t, 'kpop')).length);
  setTxt('cnt-jband', ALL_TRACKS.filter(t => matchesMacro(t, 'jband')).length);
  setTxt('cnt-anime', ALL_TRACKS.filter(t => matchesMacro(t, 'anime')).length);
}

// =========================================================================
// 2. HELPERS & SFX
// =========================================================================
function findStackBySlotId(slotId) {
  for (const era of ERAS) {
    if (era.leftStack && era.leftStack.slotId === slotId) return { era, stack: era.leftStack };
    if (era.rightStack && era.rightStack.slotId === slotId) return { era, stack: era.rightStack };
    for (const mr of era.monthRows || []) {
      if (mr.leftStack && mr.leftStack.slotId === slotId) return { era, stack: mr.leftStack };
      if (mr.rightStack && mr.rightStack.slotId === slotId) return { era, stack: mr.rightStack };
    }
  }
  return null;
}

function toggleYearMonths(era) {
  playCascadeSfx([480, 640]);
  if (state.expandedMonthYears.has(era.year)) {
    state.expandedMonthYears.delete(era.year);
    const fallback = era.rightStack || era.leftStack;
    if (fallback) state.activeSlotId = fallback.slotId;
    showToast(`${era.year}년 월별 타임라인을 접었어요.`);
  } else {
    state.expandedMonthYears.add(era.year);
    const firstRow = era.monthRows[0];
    if (firstRow) state.activeSlotId = (firstRow.rightStack || firstRow.leftStack).slotId;
    showToast(`📅 ${era.year}년 월별(${era.monthRows.length}개월) 타임라인을 펼쳤어요!`);
  }
  renderWorld();
  renderFloatingStrip();
  clearFocusStateOnly();
  const pos = eraYPositions.get(era.id);
  if (pos) smoothPanToWorldPoint(SPINE_X, pos.headerY + 120, Math.min(state.scale, 0.80));
}

let sfxCtx = null;
function playCascadeSfx(notes = [480, 620, 740]) {
  try {
    if (!sfxCtx) sfxCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (sfxCtx.state === 'suspended') sfxCtx.resume();
    notes.forEach((f, idx) => {
      const t = sfxCtx.currentTime + idx * 0.045;
      const osc = sfxCtx.createOscillator();
      const gain = sfxCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);
      gain.gain.setValueAtTime(0.032, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
      osc.connect(gain);
      gain.connect(sfxCtx.destination);
      osc.start(t);
      osc.stop(t + 0.08);
    });
  } catch {}
}

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
}

function formatTime(sec) {
  const s = Math.floor(sec || 0);
  return `${Math.floor(s / 60)}:${(s % 60) < 10 ? '0' : ''}${s % 60}`;
}

function getAllDisplayedIds() {
  const vids = new Set();
  const cids = new Set();
  renderedCardsMap.forEach((info, cid) => {
    cids.add(cid);
    const m = state.mediaCache[cid];
    if (m?.videoId) vids.add(m.videoId);
    if (info.card?.videoId) vids.add(info.card.videoId);
  });
  return { vids, cids };
}

// =========================================================================
// 3. HYBRID PLAYBACK ENGINE (YOUTUBE MV EMBED + LIVE DEEZER JSONP 30s MP3)
// =========================================================================
let ytPlayer = null;
let pendingVideoId = null;
let currentCardCandidates = [];
let currentCandidateIndex = 0;
let ytProgressTimer = null;

(function loadYouTubeIframeApi() {
  const tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(tag);
})();

window.onYouTubeIframeAPIReady = function () {
  ytPlayer = new YT.Player('ytPlayerMount', {
    width: '100%',
    height: '100%',
    playerVars: { autoplay: 1, playsinline: 1, rel: 0, modestbranding: 1, origin: window.location.origin },
    events: {
      onReady: () => {
        if (pendingVideoId) {
          ytPlayer.loadVideoById(pendingVideoId);
          pendingVideoId = null;
        }
      },
      onStateChange: (ev) => {
        if (state.playingMode !== 'youtube') return;
        if (ev.data === YT.PlayerState.PLAYING) {
          state.isPlaying = true;
          playerSourceBadge.textContent = 'YouTube MV 재생 중';
          startYtProgressLoop();
          updatePlayingUI();
        } else if (ev.data === YT.PlayerState.PAUSED) {
          state.isPlaying = false;
          playerSourceBadge.textContent = '일시정지';
          updatePlayingUI();
        } else if (ev.data === YT.PlayerState.ENDED) {
          state.isPlaying = false;
          playerSourceBadge.textContent = state.autoDriftEnabled ? '⚡ 다음 가지로 이동 중...' : '재생 완료';
          updatePlayingUI();
          if (state.autoDriftEnabled) scheduleAutoDriftAdvance(650);
        }
      },
      onError: () => {
        if (state.playingMode !== 'youtube') return;
        if (currentCandidateIndex + 1 < currentCardCandidates.length) {
          currentCandidateIndex++;
          loadYouTubeVideo(currentCardCandidates[currentCandidateIndex]);
        } else {
          // Try seamless audio preview fallback first; keep ytFloatPlayer visible if no audio preview exists!
          const curCard = TRACK_BY_ID.get(state.playingCardId) || renderedCardsMap.get(state.playingCardId)?.card;
          if (curCard) {
            playAudioPreviewFallback(curCard, '임베드 제한 → 30s 음원 자동 전환', true);
          } else {
            state.isPlaying = false;
            playerSourceBadge.textContent = '임베드 제한 → 새 탭';
            updatePlayingUI();
          }
        }
      }
    }
  });
};

function stopAllPlayback() {
  try { previewAudio.pause(); } catch {}
  try { if (ytPlayer && typeof ytPlayer.pauseVideo === 'function') ytPlayer.pauseVideo(); } catch {}
}

function loadYouTubeVideo(item) {
  if (!item || !item.videoId) return;
  previewAudio.pause();
  state.playingMode = 'youtube';
  ytFloatPlayer.classList.remove('hidden-empty');
  ytFloatTitle.textContent = item.title || playerTitle.textContent;
  if (item.thumbnail) playerArt.src = item.thumbnail;
  playerYtLink.href = `https://www.youtube.com/watch?v=${item.videoId}`;
  if (ytPlayer && typeof ytPlayer.loadVideoById === 'function') {
    ytPlayer.loadVideoById(item.videoId);
  } else {
    pendingVideoId = item.videoId;
  }
}

function startYtProgressLoop() {
  if (ytProgressTimer) return;
  ytProgressTimer = setInterval(() => {
    if (state.playingMode !== 'youtube' || !ytPlayer || typeof ytPlayer.getCurrentTime !== 'function' || !state.isPlaying) return;
    const cur = ytPlayer.getCurrentTime() || 0;
    const dur = ytPlayer.getDuration() || 0;
    if (dur > 0) {
      progressFill.style.width = `${Math.min(100, (cur / dur) * 100)}%`;
      timeCur.textContent = formatTime(cur);
      timeDur.textContent = formatTime(dur);
    }
  }, 400);
}

// Deezer JSONP helper (CORS-free fresh 30s MP3 preview URL on static GitHub Pages!)
function fetchDeezerJSONP(url) {
  return new Promise((resolve) => {
    const cb = 'dz_cb_' + Math.random().toString(36).slice(2);
    const script = document.createElement('script');
    const timer = setTimeout(() => { cleanup(); resolve(null); }, 5500);
    function cleanup() {
      clearTimeout(timer);
      delete window[cb];
      if (script.parentNode) script.parentNode.removeChild(script);
    }
    window[cb] = (data) => { cleanup(); resolve(data); };
    script.onerror = () => { cleanup(); resolve(null); };
    const sep = url.includes('?') ? '&' : '?';
    script.src = `${url}${sep}output=jsonp&callback=${cb}`;
    document.body.appendChild(script);
  });
}

// Apple iTunes Search JSONP helper (supports Korean & Japanese native track names + instant 30s M4A preview!)
function fetchItunesJSONP(term, country = 'KR') {
  return new Promise((resolve) => {
    const cb = 'it_cb_' + Math.random().toString(36).slice(2);
    const script = document.createElement('script');
    const timer = setTimeout(() => { cleanup(); resolve(null); }, 5500);
    function cleanup() {
      clearTimeout(timer);
      delete window[cb];
      if (script.parentNode) script.parentNode.removeChild(script);
    }
    window[cb] = (data) => { cleanup(); resolve(data); };
    script.onerror = () => { cleanup(); resolve(null); };
    script.src = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&country=${country}&media=music&entity=song&limit=3&callback=${cb}`;
    document.body.appendChild(script);
  });
}

const KR_ARTIST_ALIAS = {
  '아일릿': 'ILLIT', '아이브': 'IVE', '에스파': 'aespa', '뉴진스': 'NewJeans',
  '르세라핌': 'LE SSERAFIM', '트와이스': 'TWICE', '블랙핑크': 'BLACKPINK',
  '리센느': 'RESCENE', '투모로우바이투게더': 'TOMORROW X TOGETHER', '에이티즈': 'ATEEZ',
  '세븐틴': 'SEVENTEEN', '방탄소년단': 'BTS', '정국': 'Jung Kook', '아이유': 'IU',
  '코드 쿤스트': 'CODE KUNST', '식케이': 'Sik-K', '검정치마': 'The Black Skirts',
  '넬': 'NELL', '베스티': 'BESTie', '키키': 'KiiiKiii', '하츠투하츠': 'Hearts2Hearts',
  '요네즈 켄시': 'Kenshi Yonezu', '아이묭': 'Aimyon', '요루시카': 'Yorushika'
};

async function findAudioPreviewUrl(card) {
  // 1) Direct Deezer ID
  if (card.deezerId) {
    const dz = await fetchDeezerJSONP(`https://api.deezer.com/track/${card.deezerId}`);
    if (dz?.preview) return { url: dz.preview, art: dz.album?.cover_big || null, source: 'Deezer' };
  }
  // 2) Apple iTunes JSONP (best for Korean/Japanese native names like "아일릿 체포하겠어"!)
  const rawArtist = card.artist.split('(')[0].trim();
  const rawTitle = card.title.split('(')[0].trim();
  const itCountry = card.country === 'JP' ? 'JP' : 'KR';
  const itRes = await fetchItunesJSONP(`${rawArtist} ${rawTitle}`, itCountry);
  const itHit = (itRes?.results || []).find(r => r.previewUrl);
  if (itHit?.previewUrl) {
    return {
      url: itHit.previewUrl,
      art: itHit.artworkUrl100 ? itHit.artworkUrl100.replace('100x100bb', '600x600bb') : null,
      source: 'Apple 30s'
    };
  }
  // 3) Deezer search with Korean->English artist alias fallback
  const mappedArtist = KR_ARTIST_ALIAS[rawArtist] || rawArtist;
  const dzSearch = await fetchDeezerJSONP(`https://api.deezer.com/search?q=${encodeURIComponent(`${mappedArtist} ${rawTitle}`)}&limit=2`);
  const dzHit = (dzSearch?.data || []).find(d => d.preview);
  if (dzHit?.preview) {
    return { url: dzHit.preview, art: dzHit.album?.cover_big || null, source: 'Deezer 30s' };
  }
  return null;
}

async function playAudioPreviewFallback(card, reasonLabel = '', keepYtOnFail = false) {
  if (state.playingCardId !== card.id) return false;
  playerSourceBadge.textContent = '🎧 무광고 음원 불러오는 중...';
  const hit = await findAudioPreviewUrl(card);
  if (state.playingCardId !== card.id) return false;
  if (hit?.url) {
    ytFloatPlayer.classList.add('hidden-empty');
    state.playingMode = 'audio';
    if (hit.art && !card.artwork) playerArt.src = hit.art;
    try {
      previewAudio.src = hit.url;
      previewAudio.load();
      await previewAudio.play();
      state.isPlaying = true;
      playerSourceBadge.textContent = reasonLabel || `🎧 ${hit.source} 재생 중`;
      updatePlayingUI();
      return true;
    } catch {
      state.isPlaying = false;
      playerSourceBadge.textContent = '▶ 클릭해서 재생';
      updatePlayingUI();
      return true;
    }
  }
  if (!keepYtOnFail) ytFloatPlayer.classList.add('hidden-empty');
  state.isPlaying = false;
  playerSourceBadge.textContent = keepYtOnFail ? '임베드 제한 → 새 탭' : '↗ 새 탭에서 YouTube 듣기';
  updatePlayingUI();
  return false;
}

previewAudio.addEventListener('timeupdate', () => {
  if (state.playingMode !== 'audio' || !previewAudio.duration) return;
  progressFill.style.width = `${(previewAudio.currentTime / previewAudio.duration) * 100}%`;
  timeCur.textContent = formatTime(previewAudio.currentTime);
  timeDur.textContent = formatTime(previewAudio.duration);
});
previewAudio.addEventListener('ended', () => {
  if (state.playingMode !== 'audio') return;
  state.isPlaying = false;
  updatePlayingUI();
  applyFocusSpotlightClasses();
  if (state.autoDriftEnabled) scheduleAutoDriftAdvance(500);
});

document.getElementById('btnYtSwap').addEventListener('click', () => {
  if (currentCardCandidates.length <= 1) { showToast('전환할 다른 유튜브 후보 영상이 없어요.'); return; }
  currentCandidateIndex = (currentCandidateIndex + 1) % currentCardCandidates.length;
  loadYouTubeVideo(currentCardCandidates[currentCandidateIndex]);
});
document.getElementById('btnYtAudioOnly').addEventListener('click', (e) => {
  const collapsed = ytFloatPlayer.classList.toggle('audio-only');
  e.target.textContent = collapsed ? '영상보기' : '접기';
});
document.getElementById('btnYtSize').addEventListener('click', () => ytFloatPlayer.classList.toggle('expanded-size'));

async function searchYouTubeBackend(query, limit = 6) {
  try {
    const res = await fetch(`./api/yt?q=${encodeURIComponent(query)}&limit=${limit}`);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.items) && data.items.length > 0) return data.items;
    }
  } catch {}
  return [];
}

async function resolveCardMedia(card, allowLiveLookup = true) {
  if (state.mediaCache[card.id]?.videoId) return state.mediaCache[card.id];
  if (card.prefetchedMedia?.videoId) {
    state.mediaCache[card.id] = card.prefetchedMedia;
    return card.prefetchedMedia;
  }
  if (staticDb.byCardId[card.id]?.videoId) {
    state.mediaCache[card.id] = staticDb.byCardId[card.id];
    return staticDb.byCardId[card.id];
  }
  if (card.videoId) {
    const m = { artwork: card.artwork || `https://i.ytimg.com/vi/${card.videoId}/hqdefault.jpg`, duration: card.duration || '', videoId: card.videoId, channel: card.artist, candidates: [] };
    state.mediaCache[card.id] = m;
    return m;
  }

  // If on localhost with live server, resolve YouTube MV on demand
  if (allowLiveLookup && !state.hydratingIds.has(card.id)) {
    state.hydratingIds.add(card.id);
    try {
      const items = await searchYouTubeBackend(card.query, 4);
      if (items.length > 0) {
        const p = items[0];
        const media = { artwork: p.thumbnail, duration: p.duration || card.duration || '', videoId: p.videoId, channel: p.channel || '', candidates: items };
        state.mediaCache[card.id] = media;
        return media;
      }
    } finally {
      state.hydratingIds.delete(card.id);
    }
  }

  // Return catalog artwork/metadata even without videoId
  return { artwork: card.artwork || null, duration: card.duration || '', videoId: card.videoId || null, channel: card.artist, candidates: [] };
}

function getYouTubeUrl(card) {
  const m = state.mediaCache[card.id];
  if (m?.videoId) return `https://www.youtube.com/watch?v=${m.videoId}`;
  if (card.videoId) return `https://www.youtube.com/watch?v=${card.videoId}`;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(card.query || `${card.artist} ${card.title}`)}`;
}

// =========================================================================
// 4. CLICKABLE #TAG BRANCHING + TASTE BOOST + LIVE ON-DEMAND DEEZER GRAPH
// =========================================================================
const TAG_LIVE_QUERIES = {
  '#숏츠유행': ['AiScReam', 'FRUITS ZIPPER', 'CUTIE STREET', 'natori Overdose', 'Creepy Nuts', 'imase'],
  '#성우노래': ['Love Live', '花澤香菜', '水瀬いのり', '結束バンド', '早見沙織', '坂本真綾', 'ウマ娘'],
  '#애니OP·ED': ['LiSA anime', 'Aimer anime', 'FLOW', 'Linked Horizon', 'Eve', 'UNISON SQUARE GARDEN'],
  '#일본밴드': ['Official HIGE DANdism', 'King Gnu', 'Mrs GREEN APPLE', 'ONE OK ROCK', 'Vaundy', 'RADWIMPS', 'SPYAIR'],
  '#떼창근본': ['SPYAIR', 'ONE OK ROCK', 'DAY6', 'YB', 'Mrs GREEN APPLE', 'Vaundy'],
  '#노래방18번': ['Park Hyo Shin', 'Buzz', 'SG WANNABE', 'YOUNHA', 'Yuuri', 'back number'],
  '#새벽드라이브': ['Mariya Takeuchi', 'Miki Matsubara', 'Anri', 'Fujii Kaze', 'YUKIKA', 'Tatsuro Yamashita'],
  '#걸그룹': ['NewJeans', 'aespa', 'IVE', 'TWICE', 'Girls Generation', 'LE SSERAFIM', 'ILLIT'],
  '#보이그룹': ['BTS', 'EXO', 'SHINee', 'SEVENTEEN', 'BIGBANG', 'TVXQ', 'NCT DREAM'],
  '#K-청춘밴드': ['DAY6', 'QWER', 'Silica Gel', 'JANNABI', 'HYUKOH', 'LUCY', 'CNBLUE'],
  '#보컬로이드': ['Ado', 'DECO*27', 'YOASOBI', 'Hatsune Miku', 'Kenshi Yonezu'],
  '#싸이월드감성': ['Epik High', 'Freestyle', 'SG WANNABE', 'NELL', 'Buzz', 'Davichi'],
  '#인디감성': ['HYUKOH', 'JANNABI', 'Silica Gel', 'AKMU', 'Yorushika', 'Aimyon', 'ZUTOMAYO'],
  '#90s레트로': ['H.O.T.', 'Spitz', 'ZARD', 'X JAPAN', 'L Arc en Ciel', 'Mr Children', 'Seo Taiji'],
  '#힙합·그루브': ['ZICO', 'Creepy Nuts', 'Epik High', 'DEAN', 'CHANGMO', 'G-DRAGON']
};

function renderBoostBar() {
  const entries = Object.entries(state.tagBoosts).filter(([, w]) => w > 0).sort((a, b) => b[1] - a[1]);
  if (!entries.length) {
    boostBar.classList.remove('show');
    boostBar.innerHTML = '';
    return;
  }
  boostBar.classList.add('show');
  boostBar.innerHTML = '<span class="boost-label">🔥 취향 부스트:</span>';
  entries.forEach(([tag, weight]) => {
    const pill = document.createElement('span');
    pill.className = 'boost-pill';
    pill.innerHTML = `<span>${tag} ×${weight}</span><button title="이 태그 부스트 해제">✕</button>`;
    pill.querySelector('button').addEventListener('click', () => {
      delete state.tagBoosts[tag];
      renderBoostBar();
      renderWorld();
    });
    boostBar.appendChild(pill);
  });
  const resetBtn = document.createElement('button');
  resetBtn.className = 'tag-chip-btn';
  resetBtn.textContent = '초기화';
  resetBtn.addEventListener('click', () => {
    state.tagBoosts = {};
    renderBoostBar();
    renderWorld();
  });
  boostBar.appendChild(resetBtn);
}

function scoreTasteBoost(track) {
  let score = 0;
  const tags = track.tags || [];
  tags.forEach(t => { if (state.tagBoosts[t]) score += state.tagBoosts[t] * 5; });
  return score;
}

function makeLiveCardFromDeezerTrack(tr, parentCard, nextDepth, extraTags = []) {
  const dur = tr.duration ? `${Math.floor(tr.duration / 60)}:${String(tr.duration % 60).padStart(2, '0')}` : '';
  const art = tr.album?.cover_big || tr.album?.cover_medium || '';
  const cid = `live-dz-${tr.id}`;
  const artistName = tr.artist?.name || 'Artist';
  const tags = Array.from(new Set([...(extraTags || []), ...(parentCard.tags || []).slice(0, 2)])).slice(0, 3);
  const originYear = typeof parentCard.year === 'number' ? parentCard.year : (parentCard.originYear || 2025);
  return {
    id: cid,
    title: tr.title,
    artist: artistName,
    year: `${nextDepth}단계`,
    originYear,
    month: null,
    genreGroup: parentCard.genreGroup || 'reiwapop',
    macro: parentCard.macro || 'jband',
    tags: tags.length ? tags : ['#실시간탐색'],
    note: tr.album?.title ? `⚡ 실시간 불러옴 · ${tr.album.title}` : '⚡ Deezer 실시간 탐색 곡',
    query: `${artistName} ${tr.title} official`,
    country: parentCard.country || 'JP',
    artwork: art,
    videoId: null,
    deezerId: tr.id,
    duration: dur,
    branches: []
  };
}

// =========================================================================
// STRICT MUSIC-ONLY & NORMALIZED SONG DEDUPLICATION HELPERS
// =========================================================================
const NON_MUSIC_OR_JUNK_RE = /(off\s?vocal|instrumental|\binst\.?\b|karaoke|노래방|반주|tv\s?size|game\s?size|short\s?ver|playlist|플레이리스트|플리|모음|메들리|medley|1시간|1\s?hour|2\s?hour|full\s?album|전곡|reaction|리액션|tutorial|강좌|강의|시사|정치|뉴스|진중권|이재명|윤석열|국회|대통령|속보|특보|단독|저널|토론|썰전|김어준|슈카|주식|경제|부동산|생방송|뉴스룸|먹방|브이로그|vlog|언박싱|리뷰|해설|mad\]|amv\b)/i;

function isJunkTrackTitle(title, artist = '') {
  const s = `${title || ''} ${artist || ''}`.normalize('NFKC');
  return NON_MUSIC_OR_JUNK_RE.test(s);
}

function normalizeSongCore(rawTitle = '') {
  let s = String(rawTitle).normalize('NFKC').toLowerCase();
  // If format is "Artist - Title" or "Artist 『Title』", extract the song part
  const quoted = s.match(/[『「]([^』」]{2,})[』」]/);
  if (quoted) s = quoted[1];
  else if (s.includes(' - ')) s = s.split(' - ').slice(1).join(' ');
  // Strip parenthetical/bracketed edition markers
  s = s.replace(/\([^)]*\)|\[[^\]]*\]|【[^】]*】|（[^）]*）/g, ' ');
  s = s.replace(/\b(official|music\s?video|m\/v|mv|live|ver\.?|version|short|full|remaster(ed)?|acoustic|remix|audio|lyrics|the\s?first\s?take|single|edit|radio)\b/gi, ' ');
  s = s.replace(/(공식|뮤직비디오|뮤비|라이브|챌린지|숏츠|한글자막|자막|가사|풀버전)/g, ' ');
  return s.replace(/[^\p{L}\p{N}]+/gu, '');
}

function normalizeArtistCore(rawArtist = '') {
  let s = String(rawArtist).normalize('NFKC').toLowerCase();
  s = s.replace(/\([^)]*\)|（[^）]*）|\[[^\]]*\]/g, ' ');
  s = s.replace(/\b(feat\.?|ft\.?|official|vevo|topic|channel)\b.*/gi, '');
  return s.replace(/[^\p{L}\p{N}]+/gu, '');
}

function canonicalAliasGroup(title = '', artist = '') {
  const hay = `${title} ${artist}`.normalize('NFKC').toLowerCase();
  if (/aiscream|愛.?スクリ|애.?스크림|나니가\s?스키/i.test(hay)) return 'alias:aiscream-main';
  return null;
}

function isDuplicateSong(candidate, existingCards) {
  if (!candidate || !candidate.title) return true;
  if (isJunkTrackTitle(candidate.title, candidate.artist)) return true;

  const cCore = normalizeSongCore(candidate.title);
  const cArt = normalizeArtistCore(candidate.artist);
  const cAlias = canonicalAliasGroup(candidate.title, candidate.artist);

  for (const ex of existingCards) {
    if (!ex) continue;
    if (candidate.id && ex.id && candidate.id === ex.id) return true;
    if (candidate.videoId && ex.videoId && candidate.videoId === ex.videoId) return true;
    if (candidate.deezerId && ex.deezerId && candidate.deezerId === ex.deezerId) return true;

    const eAlias = canonicalAliasGroup(ex.title, ex.artist);
    if (cAlias && eAlias && cAlias === eAlias) return true;

    const eCore = normalizeSongCore(ex.title);
    if (cCore && eCore) {
      if (cCore === eCore) return true;
      const minLen = Math.min(cCore.length, eCore.length);
      if (minLen >= 4 && (cCore.includes(eCore) || eCore.includes(cCore))) return true;
    }

    // Same artist + same raw title without punctuation (catches "Ai♡SCREAM!" vs "Ai-SCREAM")
    const eArt = normalizeArtistCore(ex.artist);
    if (cArt && eArt && (cArt === eArt || (Math.min(cArt.length, eArt.length) >= 4 && (cArt.includes(eArt) || eArt.includes(cArt))))) {
      const cRaw = String(candidate.title).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
      const eRaw = String(ex.title).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
      if (cRaw && eRaw && Math.min(cRaw.length, eRaw.length) >= 4 && (cRaw.includes(eRaw) || eRaw.includes(cRaw))) return true;
    }
  }
  return false;
}

function getArtistTokens(rawArtist = '') {
  const s = String(rawArtist).normalize('NFKC').toLowerCase();
  const parts = [];
  const main = s.replace(/\([^)]*\)|（[^）]*）|\[[^\]]*\]/g, ' ').replace(/\b(feat\.?|ft\.?|official|vevo|topic|channel)\b.*/gi, '');
  const cleanMain = main.replace(/[^\p{L}\p{N}]+/gu, '');
  if (cleanMain.length >= 2) parts.push(cleanMain);
  const parenMatches = s.matchAll(/[(（]([^)）]+)[)）]/g);
  for (const m of parenMatches) {
    const cleanP = m[1].replace(/\b(feat\.?|ft\.?|cv\.?|러브라이브|성우|유닛)\b/gi, '').replace(/[^\p{L}\p{N}]+/gu, '');
    if (cleanP.length >= 2) parts.push(cleanP);
  }
  return Array.from(new Set(parts));
}

function isSameArtist(a, b) {
  const ta = getArtistTokens(a);
  const tb = getArtistTokens(b);
  for (const x of ta) {
    for (const y of tb) {
      if (x === y) return true;
      const minLen = Math.min(x.length, y.length);
      if (minLen >= 3 && (x.includes(y) || y.includes(x))) return true;
    }
  }
  return false;
}

function getBranchLineageCards(anchorCard) {
  const list = [];
  if (anchorCard) list.push(anchorCard);
  // Dedupe against all currently open branch nodes (depth >= 2), dynamic/custom children, and played history
  renderedCardsMap.forEach((info) => {
    if (info?.card && (info.depth || 1) >= 2) list.push(info.card);
  });
  Object.values(state.dynamicBranches).forEach(arr => {
    (arr || []).forEach(b => { if (b?.card) list.push(b.card); });
  });
  Object.values(state.customBranches).forEach(arr => {
    (arr || []).forEach(b => { if (b?.card) list.push(b.card); });
  });
  state.playedHistory.forEach(id => {
    const t = TRACK_BY_ID.get(id);
    if (t) list.push(t);
  });
  return list;
}

function getAllDisplayedCards(extra = []) {
  const list = [...extra];
  renderedCardsMap.forEach((info) => { if (info?.card) list.push(info.card); });
  return list;
}

// TRUE ON-DEMAND LIVE EXPANSION (100% PURE LICENSED MUSIC via Deezer /artist/{id}/related -> /top!)
async function fetchLiveDeezerRelatedCards(card, existingCards, offset = 0) {
  const artistClean = card.artist.split('(')[0].trim();
  if (!artistClean) return [];
  const aRes = await fetchDeezerJSONP(`https://api.deezer.com/search/artist?q=${encodeURIComponent(artistClean)}&limit=1`);
  const artistObj = aRes?.data?.[0];
  if (!artistObj) return [];

  const relRes = await fetchDeezerJSONP(`https://api.deezer.com/artist/${artistObj.id}/related?limit=12`);
  const relArtists = relRes?.data || [];
  const out = [];
  const seenCards = [...existingCards];

  const picks = [];
  for (let i = 0; i < relArtists.length && picks.length < 3; i++) {
    picks.push(relArtists[(offset + i) % relArtists.length]);
  }

  const [sameTop, ...relTops] = await Promise.all([
    fetchDeezerJSONP(`https://api.deezer.com/artist/${artistObj.id}/top?limit=10`),
    ...picks.map(ra => fetchDeezerJSONP(`https://api.deezer.com/artist/${ra.id}/top?limit=5`))
  ]);

  for (const tr of (sameTop?.data || [])) {
    if (!tr.title || (tr.duration && (tr.duration < 85 || tr.duration > 480))) continue;
    const liveCard = makeLiveCardFromDeezerTrack(tr, card, 0, card.tags || []);
    if (isDuplicateSong(liveCard, seenCards)) continue;
    seenCards.push(liveCard);
    out.push({ kind: 'same_artist', edgeLabel: `🎤 ${artistClean}\n다른 인기곡`, edgeClass: 'jp', card: liveCard });
    break;
  }

  relTops.forEach((rt, idx) => {
    for (const tr of (rt?.data || [])) {
      if (!tr.title || (tr.duration && (tr.duration < 85 || tr.duration > 480))) continue;
      const liveCard = makeLiveCardFromDeezerTrack(tr, card, 0, card.tags || []);
      if (isDuplicateSong(liveCard, seenCards)) continue;
      seenCards.push(liveCard);
      const rName = picks[idx]?.name || tr.artist?.name || '연관 아티스트';
      out.push({ kind: 'related_artist', edgeLabel: `⚡ 유사 아티스트\n${rName}`, edgeClass: 'mint', card: liveCard });
      break;
    }
  });

  return out;
}

// CLICK A #TAG ON ANY CARD -> BOOST TASTE + SPROUT A DEDICATED #TAG BRANCH (LOCAL + LIVE DEEZER)!
async function sproutTagBranch(card, tag, side, depth) {
  state.tagBoosts[tag] = (state.tagBoosts[tag] || 0) + 1;
  renderBoostBar();

  if (state.loadingBranchIds.has(card.id)) return;
  state.loadingBranchIds.add(card.id);
  renderWorld();

  const offsetKey = `${card.id}__${tag}`;
  const offset = state.dynamicOffsets[offsetKey] || 0;
  state.dynamicOffsets[offsetKey] = offset + 3;

  const existingCards = getAllDisplayedCards([card]);

  // 1) Local 400+ music catalog matches for this exact #tag (weighted by taste boost, strict dedupe!)
  const localMatches = ALL_TRACKS
    .filter(t => (t.tags || []).includes(tag) && !isDuplicateSong(t, existingCards))
    .sort((a, b) => (scoreTasteBoost(b) + (b.isCurated ? 3 : 0)) - (scoreTasteBoost(a) + (a.isCurated ? 3 : 0)));

  const spawned = [];
  for (let i = 0; i < localMatches.length && spawned.length < 3; i++) {
    const picked = localMatches[(offset + i) % localMatches.length];
    if (!isDuplicateSong(picked, existingCards)) {
      existingCards.push(picked);
      spawned.push({ edgeLabel: `${tag} 추천`, edgeClass: 'kr', card: picked });
    }
  }

  // 2) If local matches < 3, LIVE-FETCH on demand from Deezer Music API for this #tag!
  if (spawned.length < 3) {
    const queries = TAG_LIVE_QUERIES[tag] || [tag.replace('#', '')];
    const q = queries[(offset / 3 | 0) % queries.length];
    const dz = await fetchDeezerJSONP(`https://api.deezer.com/search?q=${encodeURIComponent(q)}&limit=12`);
    for (const tr of (dz?.data || [])) {
      if (spawned.length >= 3) break;
      if (tr.duration && (tr.duration < 85 || tr.duration > 480)) continue;
      const liveCard = makeLiveCardFromDeezerTrack(tr, card, depth + 1, [tag]);
      if (isDuplicateSong(liveCard, existingCards)) continue;
      existingCards.push(liveCard);
      spawned.push({ edgeLabel: `⚡ ${tag} 실시간`, edgeClass: 'kr', card: liveCard });
    }
  }

  state.loadingBranchIds.delete(card.id);

  if (!spawned.length) {
    renderWorld();
    showToast(`${tag} 태그의 추가 곡을 찾지 못했어요.`);
    return;
  }

  state.dynamicBranches[card.id] = spawned.slice(0, 3);
  state.expandedIds.add(card.id);
  playCascadeSfx([540, 680, 840]);
  renderWorld(card.id);
  focusOnCard(card, side);
  showToast(`🔥 ${tag} 가지 ${spawned.length}곡 펼침! (앞으로 ${tag} 비중이 더 높아집니다)`);
}

function getPresetBranches(card) {
  if (!card.branches || !card.branches.length) return [];
  return card.branches
    .map(b => {
      if (b.card) return b;
      const target = TRACK_BY_ID.get(b.targetId);
      if (!target) return null;
      return { edgeLabel: b.edgeLabel, edgeClass: b.edgeClass, card: target };
    })
    .filter(Boolean);
}

function getAllBranches(card) {
  return [
    ...getPresetBranches(card),
    ...(state.dynamicBranches[card.id] || []),
    ...(state.customBranches[card.id] || [])
  ];
}

function mapHintToSubCategory(hint, fallback) {
  if (hint && GENRE_META[hint]) return hint;
  if (hint === 'anime') return 'anierock';
  if (hint === 'band') return 'guitarrock';
  if (hint === 'citypop') return 'citypop';
  if (hint === 'hiphop') return 'hiphop';
  if (hint === 'vocaloid') return 'vocaloid';
  return fallback || 'reiwapop';
}

async function sproutNextDepthCards(card, side, depth, reroll = false) {
  if (state.loadingBranchIds.has(card.id)) return;
  state.loadingBranchIds.add(card.id);
  renderWorld();

  const prevOffset = state.dynamicOffsets[card.id] || 0;
  const offset = reroll ? prevOffset + 1 : prevOffset;
  state.dynamicOffsets[card.id] = offset;

  const nextDepth = depth + 1;
  const baseYear = (typeof card.year === 'number' ? card.year : card.originYear) || 2025;
  // Dedupe against active branch lineage (NOT distant spine root cards!) so same-artist / same-era classics can always sprout!
  const existingCards = getBranchLineageCards(card);
  const spawned = [];

  const pushCard = (t, edgeLabel, edgeClass) => {
    if (!t || isDuplicateSong(t, existingCards)) return false;
    existingCards.push(t);
    spawned.push({ edgeLabel, edgeClass, card: t });
    return true;
  };

  // Fetch live Deezer music relations when needed (same artist missing locally, deeper hops, or reroll)
  const localSameArtist = ALL_TRACKS.filter(t =>
    isSameArtist(t.artist, card.artist) && !isDuplicateSong(t, existingCards)
  ).sort((a, b) => (b.isCurated ? 3 : 0) - (a.isCurated ? 3 : 0) || Math.abs((a.year || 2020) - baseYear) - Math.abs((b.year || 2020) - baseYear));

  let liveDz = [];
  if (localSameArtist.length === 0 || depth >= 2 || reroll || !ALL_TRACKS.some(t => t.id === card.id)) {
    liveDz = await fetchLiveDeezerRelatedCards(card, existingCards, offset);
    liveDz.forEach(item => { item.card.year = `${nextDepth}단계`; });
  }
  const liveSameArtist = liveDz.find(x => x.kind === 'same_artist');
  const liveRelatedArtists = liveDz.filter(x => x.kind === 'related_artist');

  // =========================================================================
  // BALANCED 3-AXIS DRIFT (NEVER 3 IDENTICAL "같은 계열" CARDS!)
  //   Slot 1: 🎤 같은 가수 다른 곡 (local catalog or live Deezer top track)
  //   Slot 2: 📅 같은 시기 인기곡 (deliberately different genre from same era!)
  //   Slot 3: 🎧 같은 계열 · 유사 아티스트 (or 🔥 user-boosted #tag!)
  // =========================================================================

  // AXIS 1: 🎤 같은 가수 다른 곡
  if (depth >= 2 && liveSameArtist) {
    pushCard(liveSameArtist.card, liveSameArtist.edgeLabel, 'jp');
  } else if (localSameArtist.length > 0) {
    const t = localSameArtist[offset % localSameArtist.length];
    const lbl = t.year > baseYear
      ? `🎤 같은 가수\n${t.year}년 이후 신곡`
      : `🎤 같은 가수\n${t.year}년 대표곡`;
    pushCard(t, lbl, 'jp');
  } else if (liveSameArtist) {
    pushCard(liveSameArtist.card, liveSameArtist.edgeLabel, 'jp');
  }

  // AXIS 2: 📅 같은 시기 인기곡 (prefer DIFFERENT genre in same country & ±2 years!)
  const sameEraPool = ALL_TRACKS.filter(t =>
    !isSameArtist(t.artist, card.artist) &&
    !isDuplicateSong(t, existingCards) &&
    t.country === (card.country || 'KR') &&
    typeof t.year === 'number' &&
    Math.abs(t.year - baseYear) <= 2
  ).sort((a, b) => {
    const score = (t) => {
      let s = 0;
      const yd = Math.abs(t.year - baseYear);
      if (yd === 0) s += 8;
      else if (yd === 1) s += 4;
      if (t.genreGroup !== card.genreGroup) s += 7; // Deliberate genre variety for same era!
      if (t.isCurated) s += 4;
      if (t.isChartTop) s += 2;
      s += scoreTasteBoost(t) * 0.6;
      return s;
    };
    return score(b) - score(a);
  });

  if (sameEraPool.length > 0) {
    const t = sameEraPool[offset % sameEraPool.length];
    const gShort = (GENRE_META[t.genreGroup] || GENRE_META.reiwapop).label.replace(/^[^ ]+ /, '');
    const lbl = t.year === baseYear
      ? `📅 ${t.year}년 같은 시기\n${gShort}`
      : `📅 ${t.year}년 동시대\n${gShort}`;
    pushCard(t, lbl, 'gold');
  }

  // AXIS 3: 🎧 같은 계열 · 유사 아티스트 / 취향 부스트
  const sameScenePool = ALL_TRACKS.filter(t =>
    !isSameArtist(t.artist, card.artist) &&
    !isDuplicateSong(t, existingCards) &&
    (t.genreGroup === card.genreGroup || scoreTasteBoost(t) > 0 || t.macro === card.macro)
  ).sort((a, b) => {
    const sa = scoreTasteBoost(a) + (a.genreGroup === card.genreGroup ? 6 : 0) + (a.country === card.country ? 3 : 0) + (a.isCurated ? 2 : 0);
    const sb = scoreTasteBoost(b) + (b.genreGroup === card.genreGroup ? 6 : 0) + (b.country === card.country ? 3 : 0) + (b.isCurated ? 2 : 0);
    return sb - sa;
  });

  if ((depth >= 2 || reroll) && liveRelatedArtists.length > 0 && spawned.length < 3) {
    const ra = liveRelatedArtists[offset % liveRelatedArtists.length];
    pushCard(ra.card, ra.edgeLabel, ra.edgeClass);
  }
  if (spawned.length < 3 && sameScenePool.length > 0) {
    const t = sameScenePool[offset % sameScenePool.length];
    const gMeta = GENRE_META[t.genreGroup] || GENRE_META.reiwapop;
    const gShort = gMeta.label.replace(/^[^ ]+ /, '');
    const boostedTag = (t.tags || []).find(tg => state.tagBoosts[tg] > 0);
    const lbl = boostedTag && t.genreGroup !== card.genreGroup
      ? `🔥 ${boostedTag}\n취향 반영`
      : `🎧 같은 ${gShort}\n계보`;
    pushCard(t, lbl, boostedTag ? 'kr' : gMeta.colorClass);
  }

  // Fill any remaining slot up to 3 using distinct remaining angles (live related -> same era -> same scene)
  for (const ra of liveRelatedArtists) {
    if (spawned.length >= 3) break;
    pushCard(ra.card, ra.edgeLabel, ra.edgeClass);
  }
  for (let i = 0; i < sameEraPool.length && spawned.length < 3; i++) {
    const t = sameEraPool[(offset + i + 1) % sameEraPool.length];
    const gShort = (GENRE_META[t.genreGroup] || GENRE_META.reiwapop).label.replace(/^[^ ]+ /, '');
    pushCard(t, `📅 ${t.year}년 같은 시기\n${gShort}`, 'gold');
  }
  for (let i = 0; i < sameScenePool.length && spawned.length < 3; i++) {
    const t = sameScenePool[(offset + i + 1) % sameScenePool.length];
    const gMeta = GENRE_META[t.genreGroup] || GENRE_META.reiwapop;
    const gShort = gMeta.label.replace(/^[^ ]+ /, '');
    pushCard(t, `🎧 같은 ${gShort}\n계보`, gMeta.colorClass);
  }

  // Final fallback: live Deezer search by primary tag if still < 3
  if (spawned.length < 3) {
    const fallbackTag = (card.tags && card.tags[0]) || '#애니OP·ED';
    const queries = TAG_LIVE_QUERIES[fallbackTag] || [card.artist.split('(')[0].trim()];
    const q = queries[(offset / 3 | 0) % queries.length];
    const dz = await fetchDeezerJSONP(`https://api.deezer.com/search?q=${encodeURIComponent(q)}&limit=10`);
    for (const tr of (dz?.data || [])) {
      if (spawned.length >= 3) break;
      if (tr.duration && (tr.duration < 85 || tr.duration > 480)) continue;
      const liveCard = makeLiveCardFromDeezerTrack(tr, card, nextDepth, [fallbackTag]);
      pushCard(liveCard, `⚡ ${fallbackTag}\n연관 신곡`, 'mint');
    }
  }

  state.loadingBranchIds.delete(card.id);

  if (!spawned.length) {
    renderWorld();
    showToast('더 이상 새로운 파생 곡이 없어요. [+ 검색]으로 직접 붙여보세요!');
    return;
  }

  state.dynamicBranches[card.id] = spawned.slice(0, 3);
  state.expandedIds.add(card.id);
  playCascadeSfx([500, 640, 790]);
  renderWorld(card.id);
  focusOnCard(card, side);
  showToast(`🌿 ${depth + 1}단계 파생 (같은 가수 · 같은 시기 · 같은 계열) 3장을 펼쳤어요!`);
}

function makeDynamicChildFromYt(it, parentCard, nextDepth) {
  const subGenre = mapHintToSubCategory(it.genreHint, parentCard.genreGroup);
  const cid = `d${nextDepth}-${it.videoId}`;
  const childCard = {
    id: cid,
    title: it.title,
    artist: it.channel || 'YouTube',
    year: `${nextDepth}단계`,
    month: null,
    genreGroup: subGenre,
    macro: parentCard.macro,
    note: it.duration ? `클릭하면 ${nextDepth + 1}단계로 계속 확장 · ${it.duration}` : `클릭하면 ${nextDepth + 1}단계로 계속 확장`,
    query: `${it.title} ${it.channel || ''}`.trim(),
    country: parentCard.country || 'JP',
    artwork: it.thumbnail,
    videoId: it.videoId,
    duration: it.duration || '',
    prefetchedMedia: { artwork: it.thumbnail, duration: it.duration || '', videoId: it.videoId, channel: it.channel || '', candidates: [it] },
    branches: []
  };
  state.mediaCache[cid] = childCard.prefetchedMedia;
  return { edgeLabel: it.edgeLabel || `${nextDepth}단계 파생`, edgeClass: it.edgeClass || 'mint', card: childCard };
}

// =========================================================================
// 5. CARD ACTIVATION, GENRE SPUR FORKING & HYBRID AUDIO/MV PLAYBACK
// =========================================================================
async function activateCardAndCascade(card, { slotId = null, side = 'right', depth = 1, autoPan = true } = {}) {
  if (slotId) {
    state.activeSlotId = slotId;
    const prev = state.lastPlayedSlotCard[slotId];
    if (prev && prev.id !== card.id && prev.genreGroup !== card.genreGroup && state.expandedIds.has(prev.id)) {
      if (!state.savedSpurs[slotId]) state.savedSpurs[slotId] = [];
      if (!state.savedSpurs[slotId].some(s => s.rootCard.id === prev.id)) {
        state.savedSpurs[slotId].push({ spurId: 'spur-' + prev.id + '-' + Date.now(), genreGroup: prev.genreGroup, rootCard: prev });
        const prevG = (GENRE_META[prev.genreGroup] || GENRE_META.reiwapop).label;
        const newG = (GENRE_META[card.genreGroup] || GENRE_META.reiwapop).label;
        showToast(`${prevG} 흐름은 별도 가지로 남기고, ${newG} 파생을 펼쳤어요!`);
      }
    }
    state.lastPlayedSlotCard[slotId] = card;
  }

  playCardMedia(card);
  renderFloatingStrip();

  const existing = getAllBranches(card);
  if (existing.length > 0) {
    state.expandedIds.add(card.id);
    playCascadeSfx([460, 580, 720]);
    renderWorld(card.id);
    if (autoPan) focusOnCard(card, side);
  } else {
    renderWorld();
    if (autoPan) focusOnCard(card, side);
    await sproutNextDepthCards(card, side, depth, false);
  }
}

let ytPopoutWin = null;
function openPopoutYouTube(url) {
  const w = 460;
  const h = 330;
  const left = Math.max(20, (window.screen?.availWidth || 1280) - w - 24);
  const top = Math.max(40, (window.screen?.availHeight || 800) - h - 64);
  const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes`;
  ytPopoutWin = window.open(url, 'musicdrift_yt_popout', features);
  if (!ytPopoutWin) {
    showToast('브라우저 주소창 우측에서 [팝업 허용]을 켜면 프리미엄 미니 창이 열려요!');
    return false;
  }
  try { ytPopoutWin.focus(); } catch {}
  return true;
}

function syncPlayModeButtons() {
  document.querySelectorAll('.play-mode-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === state.preferredPlayMode);
  });
}

document.querySelectorAll('.play-mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.mode;
    state.preferredPlayMode = mode;
    try { localStorage.setItem('md_play_mode', mode); } catch {}
    syncPlayModeButtons();

    if (mode === 'embed') showToast('▶ 인앱 유튜브 플레이어 모드로 전환했어요.');
    else if (mode === 'preview') showToast('🎧 광고 없는 30초 빠른 미리듣기 모드로 전환했어요!');
    else if (mode === 'popout') showToast('🪟 프리미엄 미니 팝아웃 창 모드! 카드를 누르면 작은 유튜브 창 1개에서 무광고 풀곡이 바뀝니다.');

    // Immediately switch currently selected song to the newly chosen playback mode!
    if (state.playingCardId) {
      const curCard = TRACK_BY_ID.get(state.playingCardId) || renderedCardsMap.get(state.playingCardId)?.card;
      if (curCard) {
        state.playingCardId = null; // Force replay in new mode
        playCardMedia(curCard);
      }
    }
  });
});
syncPlayModeButtons();

async function playCardMedia(card) {
  if (state.playingCardId === card.id && state.isPlaying && state.preferredPlayMode !== 'popout') return;

  clearAutoDriftTimer();
  stopAllPlayback();
  state.playingCardId = card.id;
  state.playedHistory.add(card.id);
  state.isPlaying = false;

  const dateText = card.month && typeof card.year === 'number' ? `${card.year}.${String(card.month).padStart(2, '0')}` : card.year;
  playerTitle.textContent = card.title;
  playerArtist.textContent = `${card.artist} · ${dateText}`;
  if (card.artwork) playerArt.src = card.artwork;
  playerYtLink.href = getYouTubeUrl(card);
  progressFill.style.width = '0%';
  timeCur.textContent = '0:00';
  timeDur.textContent = card.duration || '--:--';
  updatePlayingUI();
  updateElectricFlowOverlay();

  // MODE A: 🪟 YouTube Premium Mini Popout Window (1st-party youtube.com -> 0% ads with user's YouTube Premium!)
  if (state.preferredPlayMode === 'popout') {
    ytFloatPlayer.classList.add('hidden-empty');
    state.playingMode = 'popout';
    const knownVid = state.mediaCache[card.id]?.videoId || card.videoId;
    const directUrl = knownVid
      ? `https://www.youtube.com/watch?v=${knownVid}`
      : `https://www.youtube.com/results?search_query=${encodeURIComponent(card.query || `${card.artist} ${card.title}`)}`;
    const opened = openPopoutYouTube(directUrl);
    if (opened) {
      state.isPlaying = true;
      playerSourceBadge.textContent = '🪟 프리미엄 창 재생 중';
    } else {
      playerSourceBadge.textContent = '팝업 허용 필요';
    }
    updatePlayingUI();
    // If we didn't have videoId yet on localhost, resolve & update popout to exact watch URL
    if (!knownVid && opened) {
      const m = await resolveCardMedia(card, true);
      if (m?.videoId && state.playingCardId === card.id && ytPopoutWin && !ytPopoutWin.closed) {
        ytPopoutWin.location.href = `https://www.youtube.com/watch?v=${m.videoId}`;
        playerYtLink.href = `https://www.youtube.com/watch?v=${m.videoId}`;
      }
    }
    return;
  }

  // MODE B: 🎧 Ad-Free Fast 30s Preview (iTunes + Deezer JSONP — zero YouTube ads!)
  if (state.preferredPlayMode === 'preview') {
    ytFloatPlayer.classList.add('hidden-empty');
    const ok = await playAudioPreviewFallback(card, '🎧 무광고 30s 재생 중');
    if (ok || state.playingCardId !== card.id) return;
    showToast('이 곡은 30초 미리듣기가 없어 인앱 YouTube로 재생합니다.');
  }

  // MODE C (Default): ▶ In-App YouTube MV Embed + automatic iTunes/Deezer 30s fallback
  playerSourceBadge.textContent = 'YouTube 불러오는 중...';
  const media = await resolveCardMedia(card, true);
  if (state.playingCardId !== card.id) return;

  if (media?.artwork) {
    playerArt.src = media.artwork;
    document.querySelectorAll(`[data-cover-id="${card.id}"]`).forEach(img => { img.src = media.artwork; img.style.opacity = '1'; });
  }

  if (media?.videoId) {
    currentCardCandidates = media.candidates?.length ? media.candidates : [{ videoId: media.videoId, title: card.title, thumbnail: media.artwork }];
    currentCandidateIndex = 0;
    loadYouTubeVideo(currentCardCandidates[0]);
    return;
  }

  // Fallback to iTunes/Deezer 30s preview if no YouTube videoId on static host
  ytFloatPlayer.classList.add('hidden-empty');
  await playAudioPreviewFallback(card);
}

function updatePlayingUI() {
  ctrlPlayBtn.textContent = state.isPlaying ? '❚❚' : '▶';
  document.querySelectorAll('.music-card').forEach(el => {
    const cid = el.dataset.cardId;
    const isThis = cid === state.playingCardId && state.isPlaying;
    el.classList.toggle('is-playing', isThis);
    el.classList.toggle('electric-active', isThis && state.autoDriftEnabled);
    const slot = el.closest('.card-slot');
    if (slot) slot.classList.toggle('playing-slot', cid === state.playingCardId);
    const pc = el.querySelector('.play-circle');
    if (pc) pc.innerHTML = isThis ? '<div class="eq-bars"><span></span><span></span><span></span></div>' : '▶';
  });
}

// =========================================================================
// 5B. ELECTRIC AUTO-DRIFT ENGINE (BRANCH AUTO-PLAY + LIVE CURRENT OVERLAY)
// =========================================================================
let autoDriftTimer = null;
function clearAutoDriftTimer() {
  if (autoDriftTimer) { clearTimeout(autoDriftTimer); autoDriftTimer = null; }
}

function syncAutoDriftButton() {
  if (!btnAutoDrift) return;
  btnAutoDrift.classList.toggle('active', state.autoDriftEnabled);
  if (autoDriftText) autoDriftText.textContent = state.autoDriftEnabled ? '자동재생 ON' : '자동재생 OFF';
}

function computeNextAutoTarget() {
  if (!state.playingCardId) return null;
  const curInfo = renderedCardsMap.get(state.playingCardId);
  if (!curInfo?.card) return null;
  if (!state.expandedIds.has(curInfo.card.id)) return null;

  const branches = getAllBranches(curInfo.card).filter(b => b.card && renderedCardsMap.has(b.card.id));
  if (!branches.length) return null;

  const overrideId = state.customNextChoice[curInfo.card.id];
  let chosen = overrideId ? branches.find(b => b.card.id === overrideId) : null;
  if (!chosen) {
    const unplayed = branches.filter(b => !state.playedHistory.has(b.card.id));
    const pool = unplayed.length ? unplayed : branches;
    chosen = pool.slice().sort((a, b) => scoreTasteBoost(b.card) - scoreTasteBoost(a.card))[0];
  }
  if (!chosen) return null;

  return {
    fromId: curInfo.card.id,
    toId: chosen.card.id,
    card: chosen.card,
    side: curInfo.side || 'right',
    depth: (curInfo.depth || 1) + 1,
    siblings: branches
  };
}

function cycleNextBranchChoice(fromCardId) {
  const curInfo = renderedCardsMap.get(fromCardId);
  if (!curInfo?.card) return;
  const branches = getAllBranches(curInfo.card).filter(b => b.card && renderedCardsMap.has(b.card.id));
  if (branches.length <= 1) return;
  const curTarget = computeNextAutoTarget();
  const curIdx = curTarget ? branches.findIndex(b => b.card.id === curTarget.toId) : 0;
  const nextB = branches[(curIdx + 1) % branches.length];
  state.customNextChoice[fromCardId] = nextB.card.id;
  playCascadeSfx([620, 780]);
  updateElectricFlowOverlay();
  showToast(`⚡ 다음 자동재생 대상을 "${nextB.card.title}"(으)로 바꿨어요!`);
}

function updateElectricFlowOverlay() {
  edgesLayer.querySelectorAll('.electric-overlay-group').forEach(n => n.remove());
  edgeLabelsLayer.querySelectorAll('.edge-label.electric-next-label').forEach(n => {
    n.classList.remove('electric-next-label');
    n.onclick = null;
    n.title = '';
  });
  nodesLayer.querySelectorAll('.card-slot.is-next-up').forEach(n => n.classList.remove('is-next-up'));
  nodesLayer.querySelectorAll('.now-playing-badge').forEach(n => n.remove());

  if (!state.playingCardId) return;

  // 0) Always give the NOW PLAYING card the unmistakable hero badge!
  nodesLayer.querySelectorAll(`.music-card[data-card-id="${CSS.escape(state.playingCardId)}"]`).forEach(playingEl => {
    const pSlot = playingEl.closest('.card-slot');
    if (pSlot) {
      const np = document.createElement('div');
      np.className = 'now-playing-badge';
      np.innerHTML = `<span class="np-bars"><span></span><span></span><span></span></span><span>재생 중</span>`;
      pSlot.appendChild(np);
    }
  });

  if (!state.autoDriftEnabled) return;

  const group = createSvgEl('g', { class: 'electric-overlay-group' });

  // 1) Calm warm hairline flowing into currently playing card (if depth >= 2)
  edgesLayer.querySelectorAll(`.drift-curve[data-child-id="${CSS.escape(state.playingCardId)}"]`).forEach(incomingCurve => {
    const dIn = incomingCurve.getAttribute('d');
    if (dIn) {
      group.appendChild(createSvgEl('path', { d: dIn, fill: 'none', class: 'flow-live-in' }));
    }
  });

  // 2) Trendy minimalist light-stream gliding from NOW PLAYING -> NEXT branch (no loud badge on next card!)
  const target = computeNextAutoTarget();
  if (target) {
    edgesLayer.querySelectorAll(
      `.drift-curve[data-parent-id="${CSS.escape(target.fromId)}"][data-child-id="${CSS.escape(target.toId)}"]`
    ).forEach(outCurve => {
      const d = outCurve.getAttribute('d');
      if (d) {
        group.appendChild(createSvgEl('path', { d, fill: 'none', class: 'flow-track-glow' }));
        group.appendChild(createSvgEl('path', { d, fill: 'none', class: 'flow-pulse-stream' }));

        // Sleek single luminous pearl/comet gliding smoothly along the curve
        const comet = createSvgEl('g', {});
        comet.appendChild(createSvgEl('circle', { r: 5.5, class: 'flow-comet-halo' }));
        comet.appendChild(createSvgEl('circle', { r: 2.5, class: 'flow-comet-core' }));
        comet.appendChild(createSvgEl('animateMotion', {
          dur: '2.1s',
          repeatCount: 'indefinite',
          calcMode: 'spline',
          keyTimes: '0;1',
          keySplines: '0.42 0 0.58 1',
          path: d
        }));
        group.appendChild(comet);
      }
    });

    // Edge label softly tinted; clicking it cycles next sibling branch unobtrusively
    edgeLabelsLayer.querySelectorAll(
      `.edge-label[data-parent-id="${CSS.escape(target.fromId)}"][data-child-id="${CSS.escape(target.toId)}"]`
    ).forEach(outLabel => {
      outLabel.classList.add('electric-next-label');
      if (target.siblings.length > 1) {
        outLabel.title = '클릭하면 다음 자동재생 가지를 바꿀 수 있어요';
        outLabel.onclick = (e) => {
          e.stopPropagation();
          cycleNextBranchChoice(target.fromId);
        };
      }
    });

    // Next card stays calm and subtle — only gentle hairline border, zero loud badge!
    nodesLayer.querySelectorAll(`.music-card[data-card-id="${CSS.escape(target.toId)}"]`).forEach(nextCardEl => {
      const nextSlot = nextCardEl.closest('.card-slot');
      if (nextSlot) nextSlot.classList.add('is-next-up');
    });
  }

  edgesLayer.appendChild(group);
}

function scheduleAutoDriftAdvance(delayMs = 600) {
  clearAutoDriftTimer();
  autoDriftTimer = setTimeout(() => {
    autoDriftTimer = null;
    advanceAutoDrift(false);
  }, delayMs);
}

async function advanceAutoDrift(manualSkip = false) {
  clearAutoDriftTimer();
  if (!state.playingCardId) {
    const found = findStackBySlotId(state.activeSlotId);
    if (found) activateCardAndCascade(found.stack.cards[state.stackIndex[state.activeSlotId] || 0], { slotId: state.activeSlotId, side: found.stack.side, depth: 1, autoPan: true });
    return;
  }

  let target = computeNextAutoTarget();
  if (!target) {
    const curInfo = renderedCardsMap.get(state.playingCardId);
    if (curInfo?.card) {
      await sproutNextDepthCards(curInfo.card, curInfo.side || 'right', curInfo.depth || 1, false);
      target = computeNextAutoTarget();
    }
  }

  if (target?.card) {
    showToast(`⚡ ${manualSkip ? '다음 가지로 이동' : '가지따라 자동 재생'}: ${target.card.title}`);
    await activateCardAndCascade(target.card, {
      slotId: null,
      side: target.side,
      depth: target.depth,
      autoPan: true
    });
  } else if (manualSkip) {
    showToast('이동할 다음 가지 곡이 아직 없어요.');
  }
}

if (btnAutoDrift) {
  btnAutoDrift.addEventListener('click', () => {
    state.autoDriftEnabled = !state.autoDriftEnabled;
    try { localStorage.setItem('md_auto_drift', String(state.autoDriftEnabled)); } catch {}
    syncAutoDriftButton();
    updatePlayingUI();
    updateElectricFlowOverlay();
    showToast(state.autoDriftEnabled
      ? '⚡ 가지따라 자동재생 ON — 전류가 흐르는 다음 가지로 이어집니다!'
      : '자동재생을 껐어요. (원할 때 다시 켤 수 있어요)');
  });
}

if (ctrlNextBtn) {
  ctrlNextBtn.addEventListener('click', () => advanceAutoDrift(true));
}
syncAutoDriftButton();

ctrlPlayBtn.addEventListener('click', () => {
  if (!state.playingCardId) {
    const found = findStackBySlotId(state.activeSlotId);
    if (found) activateCardAndCascade(found.stack.cards[state.stackIndex[state.activeSlotId] || 0], { slotId: state.activeSlotId, side: found.stack.side, depth: 1 });
    return;
  }
  if (state.playingMode === 'youtube' && ytPlayer && typeof ytPlayer.pauseVideo === 'function') {
    if (state.isPlaying) { ytPlayer.pauseVideo(); state.isPlaying = false; }
    else { ytPlayer.playVideo(); state.isPlaying = true; }
    updatePlayingUI();
  } else if (state.playingMode === 'audio' && previewAudio.src) {
    if (state.isPlaying) { previewAudio.pause(); state.isPlaying = false; }
    else { previewAudio.play().catch(() => {}); state.isPlaying = true; }
    updatePlayingUI();
  }
});

progressBar.addEventListener('click', (e) => {
  const rect = progressBar.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  if (state.playingMode === 'youtube' && ytPlayer && typeof ytPlayer.getDuration === 'function') {
    const dur = ytPlayer.getDuration();
    if (dur) ytPlayer.seekTo(ratio * dur, true);
  } else if (state.playingMode === 'audio' && previewAudio.duration) {
    previewAudio.currentTime = ratio * previewAudio.duration;
  }
});

// =========================================================================
// 6. FLOATING BOTTOM TRACK STRIP + SUB-CATEGORY PILLS
// =========================================================================
let stripScrollSettleTimer = null;
let suppressStripScrollEvent = false;

function getFilteredCardsForStack(stack) {
  if (state.activeCatFilter === 'all') return stack.cards.map((card, realIdx) => ({ card, realIdx }));
  const filtered = stack.cards.map((card, realIdx) => ({ card, realIdx })).filter(x => x.card.genreGroup === state.activeCatFilter);
  return filtered.length ? filtered : stack.cards.map((card, realIdx) => ({ card, realIdx }));
}

function renderFloatingStrip() {
  let found = findStackBySlotId(state.activeSlotId);
  if (!found && ERAS.length > 0) {
    const e0 = ERAS[0];
    const fallback = (state.expandedMonthYears.has(e0.year) && e0.monthRows[0])
      ? (e0.monthRows[0].rightStack || e0.monthRows[0].leftStack)
      : (e0.rightStack || e0.leftStack);
    if (fallback) {
      state.activeSlotId = fallback.slotId;
      found = { era: e0, stack: fallback };
    }
  }
  if (!found) return;
  const { stack } = found;
  const curRealIdx = Math.min(stack.cards.length - 1, state.stackIndex[stack.slotId] || 0);
  state.stackIndex[stack.slotId] = curRealIdx;

  const genresPresent = Array.from(new Set(stack.cards.map(c => c.genreGroup)));
  if (state.activeCatFilter !== 'all' && !genresPresent.includes(state.activeCatFilter)) state.activeCatFilter = 'all';

  catPillsEl.innerHTML = '';
  const allBtn = document.createElement('button');
  allBtn.className = `cat-pill${state.activeCatFilter === 'all' ? ' active' : ''}`;
  allBtn.textContent = `전체 (${stack.cards.length})`;
  allBtn.addEventListener('click', () => { state.activeCatFilter = 'all'; renderFloatingStrip(); });
  catPillsEl.appendChild(allBtn);

  genresPresent.forEach(gk => {
    const g = GENRE_META[gk] || GENRE_META.reiwapop;
    const b = document.createElement('button');
    b.className = `cat-pill${state.activeCatFilter === gk ? ' active' : ''}`;
    b.textContent = g.label;
    b.addEventListener('click', () => {
      state.activeCatFilter = gk;
      const list = getFilteredCardsForStack(stack);
      if (list.length) selectTrackInActiveStrip(list[0].realIdx, true);
      else renderFloatingStrip();
    });
    catPillsEl.appendChild(b);
  });

  const visibleList = getFilteredCardsForStack(stack);
  const posInVisible = Math.max(0, visibleList.findIndex(x => x.realIdx === curRealIdx));

  stripSlotLabel.textContent = stack.title;
  stripCountBadge.textContent = `${posInVisible + 1} / ${visibleList.length}곡`;

  trackStrip.innerHTML = '';
  visibleList.forEach(({ card, realIdx }) => {
    const g = GENRE_META[card.genreGroup] || GENRE_META.reiwapop;
    const art = state.mediaCache[card.id]?.artwork || card.artwork || '';
    const item = document.createElement('div');
    item.className = `mini-track-card genre-${card.genreGroup}${realIdx === curRealIdx ? ' selected' : ''}`;
    item.dataset.realIdx = realIdx;
    item.innerHTML = `
      <div class="mini-track-thumb">
        ♪
        <img data-cover-id="${card.id}" src="${art}" style="opacity:${art ? 1 : 0};" alt="" />
      </div>
      <div class="mini-track-info">
        <div class="mini-track-name">${card.title}</div>
        <div class="mini-track-sub">
          <span class="genre-dot">${g.label}</span>
          <span>${card.artist.split('(')[0].trim()}</span>
        </div>
      </div>
    `;
    item.addEventListener('click', () => selectTrackInActiveStrip(realIdx, true));
    trackStrip.appendChild(item);
  });

  // Live On-Demand "+ 곡 더 불러오기" button right at the end of the scrollable strip!
  const moreBtn = document.createElement('button');
  moreBtn.className = 'mini-load-more-card';
  moreBtn.textContent = '⚡ 이 시대 곡 더 불러오기';
  moreBtn.title = 'Deezer에서 이 시대/분위기의 노래를 실시간으로 더 불러옵니다';
  moreBtn.addEventListener('click', () => loadMoreLiveTracksIntoStack(stack, found.era, moreBtn));
  trackStrip.appendChild(moreBtn);

  const selEl = trackStrip.children[posInVisible];
  if (selEl) {
    suppressStripScrollEvent = true;
    const targetLeft = selEl.offsetLeft - trackStrip.clientWidth / 2 + selEl.clientWidth / 2;
    trackStrip.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    setTimeout(() => { suppressStripScrollEvent = false; }, 380);
  }
}

async function loadMoreLiveTracksIntoStack(stack, era, btnEl) {
  if (!stack || !stack.cards.length) return;
  btnEl.textContent = '⏳ 불러오는 중...';
  btnEl.disabled = true;

  const anchor = stack.cards[state.stackIndex[stack.slotId] || 0];
  const existingCards = getAllDisplayedCards(stack.cards);

  // Use live Deezer related artists of the current track to pull fresh songs right into this stack!
  const liveItems = await fetchLiveDeezerRelatedCards(anchor, existingCards, stack.cards.length);
  let added = 0;
  for (const li of liveItems) {
    if (isDuplicateSong(li.card, existingCards)) continue;
    li.card.year = era.year;
    li.card.month = anchor.month || 6;
    stack.cards.push(li.card);
    ALL_TRACKS.push(li.card);
    TRACK_BY_ID.set(li.card.id, li.card);
    existingCards.push(li.card);
    added++;
  }

  // Fallback: direct Deezer search by top boosted tag or artist/year
  if (added === 0) {
    const topBoost = Object.keys(state.tagBoosts)[0];
    const q = topBoost ? (TAG_LIVE_QUERIES[topBoost]?.[0] || anchor.artist) : `${anchor.artist.split('(')[0].trim()}`;
    const dz = await fetchDeezerJSONP(`https://api.deezer.com/search?q=${encodeURIComponent(q)}&limit=10`);
    for (const tr of (dz?.data || [])) {
      if (added >= 4) break;
      if (tr.duration && (tr.duration < 85 || tr.duration > 480)) continue;
      const c = makeLiveCardFromDeezerTrack(tr, anchor, 1, topBoost ? [topBoost] : anchor.tags);
      if (isDuplicateSong(c, existingCards)) continue;
      c.year = era.year;
      c.month = anchor.month || 6;
      stack.cards.push(c);
      ALL_TRACKS.push(c);
      TRACK_BY_ID.set(c.id, c);
      existingCards.push(c);
      added++;
    }
  }

  renderWorld();
  renderFloatingStrip();
  if (added > 0) {
    selectTrackInActiveStrip(stack.cards.length - added, true);
    showToast(`⚡ 실시간으로 새 노래 ${added}곡을 이 타임라인에 바로 불러왔어요!`);
  } else {
    showToast('새로운 곡을 더 찾지 못했어요. [+ 검색]으로 직접 찾아보세요!');
  }
}

function selectTrackInActiveStrip(realIdx, triggerPlayAndCascade = true) {
  const found = findStackBySlotId(state.activeSlotId);
  if (!found) return;
  const { stack } = found;
  const clamped = Math.max(0, Math.min(stack.cards.length - 1, realIdx));
  state.stackIndex[stack.slotId] = clamped;
  const card = stack.cards[clamped];

  if (triggerPlayAndCascade) {
    activateCardAndCascade(card, { slotId: stack.slotId, side: stack.side, depth: 1, autoPan: true });
  } else {
    renderWorld();
    const el = document.querySelector(`[data-card-id="${card.id}"]`);
    if (el) el.classList.add('flipping');
    Array.from(trackStrip.children).forEach(ch => ch.classList.toggle('selected', Number(ch.dataset.realIdx) === clamped));
  }
}

trackStrip.addEventListener('wheel', (e) => {
  e.preventDefault();
  e.stopPropagation();
  const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
  trackStrip.scrollLeft += delta * 1.15;
}, { passive: false });

trackStrip.addEventListener('scroll', () => {
  if (suppressStripScrollEvent) return;
  const center = trackStrip.scrollLeft + trackStrip.clientWidth / 2;
  let closestRealIdx = null;
  let minDist = Infinity;
  Array.from(trackStrip.children).forEach((ch) => {
    const d = Math.abs(ch.offsetLeft + ch.clientWidth / 2 - center);
    if (d < minDist) { minDist = d; closestRealIdx = Number(ch.dataset.realIdx); }
  });

  const cur = state.stackIndex[state.activeSlotId] || 0;
  if (closestRealIdx !== null && closestRealIdx !== cur) selectTrackInActiveStrip(closestRealIdx, false);

  clearTimeout(stripScrollSettleTimer);
  stripScrollSettleTimer = setTimeout(() => {
    const found = findStackBySlotId(state.activeSlotId);
    if (!found) return;
    const idx = state.stackIndex[state.activeSlotId] || 0;
    activateCardAndCascade(found.stack.cards[idx], { slotId: state.activeSlotId, side: found.stack.side, depth: 1, autoPan: true });
  }, 460);
});

document.getElementById('stripPrevBtn').addEventListener('click', () => {
  const found = findStackBySlotId(state.activeSlotId);
  if (!found) return;
  const list = getFilteredCardsForStack(found.stack);
  const pos = Math.max(0, list.findIndex(x => x.realIdx === (state.stackIndex[state.activeSlotId] || 0)));
  selectTrackInActiveStrip(list[(pos - 1 + list.length) % list.length].realIdx, true);
});
document.getElementById('stripNextBtn').addEventListener('click', () => {
  const found = findStackBySlotId(state.activeSlotId);
  if (!found) return;
  const list = getFilteredCardsForStack(found.stack);
  const pos = Math.max(0, list.findIndex(x => x.realIdx === (state.stackIndex[state.activeSlotId] || 0)));
  selectTrackInActiveStrip(list[(pos + 1) % list.length].realIdx, true);
});

// =========================================================================
// 7. DYNAMIC RENDER ENGINE (TOP = 2026.12 -> BOTTOM = 1980 + MONTHLY ACCORDION)
// =========================================================================
const CARD_W = 296;
const CARD_H = 204;
const GAP_X = 212;
const OFFSET_FROM_SPINE = 158;

function measureSubtreeHeight(card, visited = new Set()) {
  if (!card || visited.has(card.id)) return 232;
  visited.add(card.id);
  if (!state.expandedIds.has(card.id)) return 232;
  const branches = getAllBranches(card);
  if (!branches.length) return 232;
  let total = 0;
  branches.forEach((b, idx) => {
    total += measureSubtreeHeight(b.card, visited);
    if (idx > 0) total += 24;
  });
  return Math.max(232, total);
}

function measureSlotTotalHeight(stack) {
  if (!stack || !stack.cards.length) return 190;
  const curIdx = Math.min(stack.cards.length - 1, state.stackIndex[stack.slotId] || 0);
  let h = measureSubtreeHeight(stack.cards[curIdx]);
  (state.savedSpurs[stack.slotId] || []).forEach(spur => { h += 46 + measureSubtreeHeight(spur.rootCard); });
  return h;
}

function renderWorld(cascadeOriginId = null) {
  edgesLayer.innerHTML = '';
  edgeLabelsLayer.innerHTML = '';
  nodesLayer.innerHTML = '';
  renderedCardsMap.clear();
  eraYPositions.clear();

  // Inject SVG glow filter & electric gradient defs for auto-drift current animation
  const defs = createSvgEl('defs', {});
  defs.innerHTML = `
    <filter id="electricGlow" x="-35%" y="-35%" width="170%" height="170%">
      <feGaussianBlur stdDeviation="3.2" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <linearGradient id="electricGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FF7A2F" />
      <stop offset="45%" stop-color="#38BDF8" />
      <stop offset="100%" stop-color="#0EA5E9" />
    </linearGradient>
  `;
  edgesLayer.appendChild(defs);

  if (!ERAS.length) return;

  let cursorY = 305;
  ERAS.forEach((era) => {
    const isMonthsOpen = state.expandedMonthYears.has(era.year);
    if (!isMonthsOpen) {
      const leftH = era.leftStack ? measureSlotTotalHeight(era.leftStack) : 180;
      const rightH = era.rightStack ? measureSlotTotalHeight(era.rightStack) : 180;
      const bandH = Math.max(236, leftH, rightH);
      const centerY = cursorY + bandH / 2;
      eraYPositions.set(era.id, { centerY, headerY: centerY, topY: cursorY, bandH, isMonthsOpen: false, monthLayouts: [] });
      cursorY += bandH + 86;
    } else {
      const headerY = cursorY + 34;
      let mCursor = headerY + 115;
      const monthLayouts = [];
      era.monthRows.forEach((mr) => {
        const lH = mr.leftStack ? measureSlotTotalHeight(mr.leftStack) : 180;
        const rH = mr.rightStack ? measureSlotTotalHeight(mr.rightStack) : 180;
        const mBand = Math.max(216, lH, rH);
        const mCenterY = mCursor + mBand / 2;
        monthLayouts.push({ mr, centerY: mCenterY });
        mCursor += mBand + 54;
      });
      const bandH = mCursor - cursorY;
      eraYPositions.set(era.id, { centerY: headerY + 140, headerY, topY: cursorY, bandH, isMonthsOpen: true, monthLayouts });
      cursorY = mCursor + 46;
    }
  });

  world.style.height = `${Math.max(12000, cursorY + 500)}px`;

  // Headers
  const hKR = document.createElement('div');
  hKR.className = 'column-header kr';
  hKR.style.left = `${SPINE_X - 455}px`;
  hKR.style.top = '195px';
  hKR.textContent = '🇰🇷 한국 대중가요 · 차트 상위 (왼쪽 무한 파생)';
  nodesLayer.appendChild(hKR);

  const hCenter = document.createElement('div');
  hCenter.className = 'column-header center';
  hCenter.style.left = `${SPINE_X}px`;
  hCenter.style.top = '195px';
  hCenter.textContent = `${ERAS[0].year}.12 ↓ ${ERAS[ERAS.length - 1].year}`;
  nodesLayer.appendChild(hCenter);

  const hJP = document.createElement('div');
  hJP.className = 'column-header jp';
  hJP.style.left = `${SPINE_X + 158}px`;
  hJP.style.top = '195px';
  hJP.textContent = '🇯🇵 일본 밴드 · 일본 애니 분리 (오른쪽 무한 파생)';
  nodesLayer.appendChild(hJP);

  const firstLayout = eraYPositions.get(ERAS[0].id);
  const lastLayout = eraYPositions.get(ERAS[ERAS.length - 1].id);
  const firstY = firstLayout.headerY - 76;
  const lastY = (lastLayout.isMonthsOpen && lastLayout.monthLayouts.length
    ? lastLayout.monthLayouts[lastLayout.monthLayouts.length - 1].centerY
    : lastLayout.centerY) + 115;

  edgesLayer.appendChild(createSvgEl('line', { x1: SPINE_X, y1: firstY, x2: SPINE_X, y2: lastY, class: 'spine-line' }));
  edgesLayer.appendChild(createSvgEl('circle', { cx: SPINE_X, cy: firstY, r: 7, fill: 'var(--kr)', stroke: 'var(--kr)', 'stroke-width': 2 }));
  edgesLayer.appendChild(createSvgEl('circle', { cx: SPINE_X, cy: lastY, r: 7, fill: 'var(--bg)', stroke: 'var(--spine)', 'stroke-width': 3 }));

  ERAS.forEach((era) => {
    const layout = eraYPositions.get(era.id);
    const isMonthsOpen = layout.isMonthsOpen;

    const spineNode = document.createElement('div');
    spineNode.className = `spine-node${era.isNow ? ' now-node' : ''}${isMonthsOpen ? ' months-open' : ''}`;
    spineNode.id = era.id;
    spineNode.style.left = `${SPINE_X}px`;
    spineNode.style.top = `${layout.headerY}px`;
    const hasMonths = !era.isLiveChart && (era.monthRows || []).length > 0;
    spineNode.title = era.isLiveChart ? '2026년 12월 실시간 차트 (한국/일본)' : (isMonthsOpen ? '클릭해서 월별 접기' : '클릭해서 월 단위로 펼치기');
    spineNode.innerHTML = `
      <div class="spine-dot"></div>
      <div class="spine-year-tag">
        <div class="spine-year">${era.label}</div>
        <div class="spine-era-sub">${era.sub}</div>
        ${hasMonths ? `<div class="month-toggle-chip">${isMonthsOpen ? '▴ 월별 접기' : `▾ 월별 (${era.monthRows.length}개월)`}</div>` : '<div class="month-toggle-chip">실시간 차트 TOP 100</div>'}
      </div>
    `;
    spineNode.addEventListener('click', (e) => {
      e.stopPropagation();
      if (hasMonths) toggleYearMonths(era);
    });
    nodesLayer.appendChild(spineNode);

    if (!isMonthsOpen) {
      if (era.leftStack) renderSideSlotWithSpurs(era.leftStack, layout.centerY, cascadeOriginId);
      if (era.rightStack) renderSideSlotWithSpurs(era.rightStack, layout.centerY, cascadeOriginId);
    } else {
      layout.monthLayouts.forEach(({ mr, centerY }) => {
        const mNode = document.createElement('div');
        mNode.className = 'spine-month-node';
        mNode.style.left = `${SPINE_X}px`;
        mNode.style.top = `${centerY}px`;
        mNode.innerHTML = `<div class="spine-month-dot"></div><div class="spine-month-pill">${mr.label}</div>`;
        nodesLayer.appendChild(mNode);

        if (mr.leftStack) renderSideSlotWithSpurs(mr.leftStack, centerY, cascadeOriginId);
        if (mr.rightStack) renderSideSlotWithSpurs(mr.rightStack, centerY, cascadeOriginId);
      });
    }
  });

  updatePlayingUI();
  applyFocusSpotlightClasses();
  updateElectricFlowOverlay();
}

function renderSideSlotWithSpurs(stack, eraCenterY, cascadeOriginId) {
  const side = stack.side;
  const dir = side === 'right' ? 1 : -1;
  const baseX = side === 'right' ? SPINE_X + OFFSET_FROM_SPINE : SPINE_X - OFFSET_FROM_SPINE - CARD_W;
  const spurs = state.savedSpurs[stack.slotId] || [];
  const curIdx = Math.min(stack.cards.length - 1, state.stackIndex[stack.slotId] || 0);
  const activeCard = stack.cards[curIdx];

  const activeH = measureSubtreeHeight(activeCard);
  const spurHeights = spurs.map(s => measureSubtreeHeight(s.rootCard));
  const totalH = activeH + spurHeights.reduce((a, b) => a + b + 46, 0);
  let cursorY = eraCenterY - totalH / 2;

  const activeCenterY = cursorY + activeH / 2;
  const activeY = activeCenterY - CARD_H / 2;
  drawSpineConnector(SPINE_X + dir * 11, eraCenterY, side === 'right' ? baseX : baseX + CARD_W, activeCenterY);
  renderStackSlot(stack, activeCard, curIdx, baseX, activeY, cascadeOriginId);
  cursorY += activeH + 46;

  spurs.forEach((spur) => {
    const sH = measureSubtreeHeight(spur.rootCard);
    const sCenterY = cursorY + sH / 2;
    const sY = sCenterY - CARD_H / 2;
    const spurX = baseX + dir * 30;

    const sx = SPINE_X + dir * 11, sy = eraCenterY;
    const ex = side === 'right' ? spurX : spurX + CARD_W, ey = sCenterY;
    const c1x = sx + dir * 75, c1y = sy + 20, c2x = ex - dir * 75, c2y = ey;

    edgesLayer.appendChild(createSvgEl('path', { d: `M ${sx} ${sy} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${ex} ${ey}`, class: 'drift-curve saved-spur' }));

    const g = GENRE_META[spur.genreGroup] || GENRE_META.reiwapop;
    const midX = 0.125 * sx + 0.375 * c1x + 0.375 * c2x + 0.125 * ex;
    const midY = 0.125 * sy + 0.375 * c1y + 0.375 * c2y + 0.125 * ey;
    const badge = document.createElement('div');
    badge.className = `edge-label saved-badge ${g.colorClass}`;
    badge.style.left = `${midX}px`;
    badge.style.top = `${midY}px`;
    badge.innerHTML = `<span>${g.label} 별도 가지</span><button class="saved-close-btn" title="닫기">✕</button>`;
    badge.querySelector('.saved-close-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      state.savedSpurs[stack.slotId] = (state.savedSpurs[stack.slotId] || []).filter(x => x.spurId !== spur.spurId);
      renderWorld();
    });
    edgeLabelsLayer.appendChild(badge);

    const slotEl = document.createElement('div');
    slotEl.className = `card-slot side-${side}`;
    slotEl.style.left = `${spurX}px`;
    slotEl.style.top = `${sY}px`;
    slotEl.appendChild(buildMusicCardElement(spur.rootCard, { side, slotId: null, depth: 1, isSavedRoot: true, stackCount: 0 }));
    nodesLayer.appendChild(slotEl);

    renderedCardsMap.set(spur.rootCard.id, { x: spurX, y: sY, width: CARD_W, height: CARD_H, side, depth: 1, card: spur.rootCard });
    if (state.expandedIds.has(spur.rootCard.id)) {
      renderChildBranches(spur.rootCard, spurX, sY, side, 2, cascadeOriginId, new Set([spur.rootCard.id]));
    }
    cursorY += sH + 46;
  });
}

function drawSpineConnector(x1, y1, x2, y2) {
  if (Math.abs(y1 - y2) < 4) {
    edgesLayer.appendChild(createSvgEl('path', { d: `M ${x1} ${y1} L ${x2} ${y2}`, class: 'spine-branch-line' }));
  } else {
    const mx = (x1 + x2) / 2;
    edgesLayer.appendChild(createSvgEl('path', { d: `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`, class: 'spine-branch-line' }));
  }
}

function renderStackSlot(stack, card, curIdx, x, y, cascadeOriginId) {
  const total = stack.cards.length;
  const isFocusedSlot = state.activeSlotId === stack.slotId;

  const slot = document.createElement('div');
  slot.className = `card-slot side-${stack.side}${isFocusedSlot ? ' focused-slot' : ''}`;
  slot.style.left = `${x}px`;
  slot.style.top = `${y}px`;

  if (total >= 3) {
    const u2 = document.createElement('div');
    u2.className = 'stack-under layer-2';
    u2.addEventListener('click', (e) => { e.stopPropagation(); state.activeSlotId = stack.slotId; selectTrackInActiveStrip((curIdx + 1) % total, true); });
    slot.appendChild(u2);
  }
  if (total >= 2) {
    const u1 = document.createElement('div');
    u1.className = 'stack-under layer-1';
    u1.addEventListener('click', (e) => { e.stopPropagation(); state.activeSlotId = stack.slotId; selectTrackInActiveStrip((curIdx + 1) % total, true); });
    slot.appendChild(u1);
  }

  slot.appendChild(buildMusicCardElement(card, { side: stack.side, slotId: stack.slotId, depth: 1, isFocusedSlot, stackCount: total, curIdx }));
  nodesLayer.appendChild(slot);

  renderedCardsMap.set(card.id, { x, y, width: CARD_W, height: CARD_H, side: stack.side, depth: 1, card });
  if (state.expandedIds.has(card.id)) {
    renderChildBranches(card, x, y, stack.side, 2, cascadeOriginId, new Set([card.id]));
  }
}

function renderChildBranches(parentCard, px, py, side, depth, cascadeOriginId, visited = new Set()) {
  const branches = getAllBranches(parentCard).filter(b => b.card && !visited.has(b.card.id));
  if (!branches.length) return;

  const dir = side === 'right' ? 1 : -1;
  const heights = branches.map(b => measureSubtreeHeight(b.card, new Set(visited)));
  const totalHeight = heights.reduce((a, b) => a + b, 0) + (branches.length - 1) * 24;
  let cursorY = py + CARD_H / 2 - totalHeight / 2;

  branches.forEach((branch, i) => {
    const childH = heights[i];
    const childCenterY = cursorY + childH / 2;
    const cx = px + dir * (CARD_W + GAP_X);
    const cy = childCenterY - CARD_H / 2;

    const startX = side === 'right' ? px + CARD_W : px;
    const startY = py + CARD_H / 2;
    const endX = side === 'right' ? cx : cx + CARD_W;
    const endY = childCenterY;

    const ctrlOffset = GAP_X * 0.54;
    const c1x = startX + dir * ctrlOffset, c1y = startY;
    const c2x = endX - dir * ctrlOffset, c2y = endY;

    const isNew = cascadeOriginId === parentCard.id;
    const curve = createSvgEl('path', {
      d: `M ${startX} ${startY} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${endX} ${endY}`,
      fill: 'none',
      class: `drift-curve${isNew ? ' animate-draw' : ''}${state.playingCardId === branch.card.id ? ' active-path' : ''}`,
      'data-parent-id': parentCard.id,
      'data-child-id': branch.card.id
    });
    if (isNew) curve.style.animationDelay = `${i * 80}ms`;
    edgesLayer.appendChild(curve);

    const midX = 0.125 * startX + 0.375 * c1x + 0.375 * c2x + 0.125 * endX;
    const midY = 0.125 * startY + 0.375 * c1y + 0.375 * c2y + 0.125 * endY;
    const lbl = document.createElement('div');
    lbl.className = `edge-label ${branch.edgeClass || ''}`;
    lbl.dataset.parentId = parentCard.id;
    lbl.dataset.childId = branch.card.id;
    lbl.style.left = `${midX}px`;
    lbl.style.top = `${midY}px`;
    if (isNew) lbl.style.animationDelay = `${i * 80 + 90}ms`;
    lbl.textContent = branch.edgeLabel;
    edgeLabelsLayer.appendChild(lbl);

    const slot = document.createElement('div');
    slot.className = `card-slot side-${side}${isNew ? ' cascade-in' : ''}`;
    slot.style.left = `${cx}px`;
    slot.style.top = `${cy}px`;
    if (isNew) {
      slot.style.animationDelay = `${i * 90}ms`;
      slot.style.setProperty('--from-x', `${-dir * 52}px`);
      slot.style.setProperty('--from-y', `${(py - cy) * 0.25}px`);
      slot.style.setProperty('--from-rot', `${dir * (i % 2 === 0 ? -3 : 3)}deg`);
    }

    slot.appendChild(buildMusicCardElement(branch.card, { side, slotId: null, depth, isSavedRoot: false, stackCount: 0 }));
    nodesLayer.appendChild(slot);

    renderedCardsMap.set(branch.card.id, { x: cx, y: cy, width: CARD_W, height: CARD_H, side, depth, card: branch.card });

    const nextVisited = new Set(visited);
    nextVisited.add(branch.card.id);
    if (state.expandedIds.has(branch.card.id)) {
      renderChildBranches(branch.card, cx, cy, side, depth + 1, cascadeOriginId, nextVisited);
    }
    cursorY += childH + 24;
  });
}

function buildMusicCardElement(card, { side, slotId, depth = 1, isFocusedSlot = false, isSavedRoot = false, stackCount = 0, curIdx = 0 }) {
  const g = GENRE_META[card.genreGroup] || GENRE_META.reiwapop;
  const el = document.createElement('div');
  el.className = `music-card theme-${g.theme}${isFocusedSlot ? ' is-focused' : ''}${isSavedRoot ? ' saved-root' : ''}`;
  el.dataset.cardId = card.id;

  const cached = state.mediaCache[card.id];
  const artSrc = cached?.artwork || card.artwork || '';
  const durTxt = cached?.duration || card.duration || '';
  const branches = getAllBranches(card);
  const isExpanded = state.expandedIds.has(card.id);
  const isLoading = state.loadingBranchIds.has(card.id);
  const hasDynamic = Boolean(state.dynamicBranches[card.id]?.length);

  let statusHtml = '';
  if (isLoading) statusHtml = `<span class="fan-status-pill loading">⏳ ${depth + 1}단계 펼치는중</span>`;
  else if (isExpanded && branches.length > 0) statusHtml = `<span class="fan-status-pill open">✨ ${depth + 1}단계 열림</span>`;
  else statusHtml = `<span class="fan-status-pill inf">→ ${depth + 1}단계 펼치기</span>`;

  const dateLabel = card.month && typeof card.year === 'number'
    ? `${card.year}.${String(card.month).padStart(2, '0')}`
    : card.year;

  const cardTags = Array.isArray(card.tags) && card.tags.length ? card.tags : [g.label.replace(/^[^ ]+ /, '#')];
  const tagsHtml = cardTags.map(tg => {
    const isBoosted = (state.tagBoosts[tg] || 0) > 0;
    return `<button class="tag-chip-btn${isBoosted ? ' boosted' : ''}" data-tag="${tg}" title="${tg} 태그 가지 펼치기 + 취향 비중 높이기">${tg}</button>`;
  }).join('');

  el.innerHTML = `
    <div class="card-top-row">
      <span class="sticker-tag ${g.colorClass}">${g.label}</span>
      <span class="year-pill">${dateLabel}</span>
    </div>
    <div class="card-body">
      <div class="cover-wrap">
        <div class="cover-fallback">♪</div>
        <img data-cover-id="${card.id}" src="${artSrc}" alt="" style="opacity:${artSrc ? 1 : 0};" />
        <span class="cover-dur" data-dur-id="${card.id}" style="display:${durTxt ? 'block' : 'none'};">${durTxt}</span>
        <div class="play-overlay"><div class="play-circle">▶</div></div>
      </div>
      <div class="track-meta">
        <div class="track-title" title="${card.title}">${card.title}</div>
        <div class="track-artist" title="${card.artist}">${card.artist}</div>
        <div class="track-note">${card.note || ''}</div>
      </div>
    </div>
    <div class="card-tags-row">${tagsHtml}</div>
    <div class="card-footer">
      <div style="display:flex;gap:4px;align-items:center;">
        <a class="mini-action yt" href="${getYouTubeUrl(card)}" target="_blank" rel="noopener">▶ YT</a>
        <button class="mini-action btn-add-custom" title="직접 곡 검색해 옆에 붙이기">+ 검색</button>
        ${hasDynamic ? `<button class="mini-action btn-reroll" title="다른 ${depth + 1}단계 카드 3장 새로 뽑기">↻</button>` : ''}
      </div>
      <div style="display:flex;gap:4px;align-items:center;">
        ${stackCount > 1 ? `<span class="fan-status-pill">${curIdx + 1}/${stackCount}</span>` : ''}
        ${statusHtml}
      </div>
    </div>
  `;

  el.addEventListener('click', (e) => {
    if (e.target.closest('a, .btn-add-custom, .btn-reroll, .tag-chip-btn')) return;
    e.stopPropagation();
    activateCardAndCascade(card, { slotId, side, depth, autoPan: true });
  });

  el.querySelectorAll('.tag-chip-btn').forEach(tb => {
    tb.addEventListener('click', (e) => {
      e.stopPropagation();
      sproutTagBranch(card, tb.dataset.tag, side, depth);
    });
  });

  el.querySelector('.btn-add-custom').addEventListener('click', (e) => {
    e.stopPropagation();
    openSearchModal(card, side);
  });

  const rerollBtn = el.querySelector('.btn-reroll');
  if (rerollBtn) {
    rerollBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      sproutNextDepthCards(card, side, depth, true);
    });
  }

  return el;
}

function createSvgEl(tag, attrs) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

// =========================================================================
// 8. CANVAS PAN / ZOOM, GENTLE CARD FOCUS SPOTLIGHT & DRAG-TO-UNZOOM
// =========================================================================
function applyTransform(smooth = false) {
  world.style.transition = smooth ? 'transform 0.50s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
  world.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.scale})`;
}

function getOverviewScale() {
  return viewport.clientWidth < 1200 ? 0.68 : 0.78;
}

function getYtRightSafe() {
  if (state.preferredPlayMode !== 'embed') return 0;
  if (ytFloatPlayer.classList.contains('audio-only')) return 0;
  return viewport.clientWidth >= 1024 ? 320 : 0;
}

function getFocusScale() {
  const usableW = viewport.clientWidth - getYtRightSafe();
  if (usableW >= 1040) return 1.00;
  if (usableW >= 880) return 0.94;
  return 0.86;
}

let focusZoomAnimId = null;
function cancelFocusZoomAnim() {
  if (focusZoomAnimId) {
    cancelAnimationFrame(focusZoomAnimId);
    focusZoomAnimId = null;
  }
}

function clearFocusStateOnly() {
  cancelFocusZoomAnim();
  state.isFocusZoomed = false;
  state.focusedCardId = null;
  applyFocusSpotlightClasses();
}

function applyFocusSpotlightClasses() {
  const active = Boolean(state.isFocusZoomed && state.focusedCardId);
  world.classList.toggle('focus-mode-active', active);

  const childIds = new Set();
  if (active) {
    const heroInfo = renderedCardsMap.get(state.focusedCardId);
    if (heroInfo?.card && state.expandedIds.has(heroInfo.card.id)) {
      getAllBranches(heroInfo.card).forEach(b => { if (b.card) childIds.add(b.card.id); });
    }
  }

  nodesLayer.querySelectorAll('.card-slot').forEach(slot => {
    const mc = slot.querySelector('.music-card');
    const cid = mc ? mc.dataset.cardId : null;
    slot.classList.toggle('is-focus-hero', active && cid === state.focusedCardId);
    slot.classList.toggle('is-focus-child', active && childIds.has(cid));
  });

  edgesLayer.querySelectorAll('.drift-curve').forEach(path => {
    path.classList.toggle('focus-edge', active && path.dataset.parentId === state.focusedCardId);
  });

  edgeLabelsLayer.querySelectorAll('.edge-label').forEach(lbl => {
    lbl.classList.toggle('focus-label', active && lbl.dataset.parentId === state.focusedCardId);
  });
}

function focusOnCard(card, side = 'right') {
  if (!card) return;
  cancelFocusZoomAnim();
  const wasFocused = state.isFocusZoomed;
  if (!wasFocused) {
    state.overviewScale = Math.min(state.scale, Math.max(getOverviewScale(), 0.82));
  }
  state.focusedCardId = card.id;
  state.isFocusZoomed = true;
  applyFocusSpotlightClasses();

  const info = renderedCardsMap.get(card.id);
  if (!info) return;
  const openBranches = state.expandedIds.has(card.id) ? getAllBranches(card) : [];
  const hasOpenBranches = openBranches.length > 0;
  let desiredScale = getFocusScale();
  if (openBranches.length >= 3) {
    const usableH = Math.max(360, viewport.clientHeight - 108 - 196);
    desiredScale = Math.min(desiredScale, Math.max(0.84, (usableH - 12) / (openBranches.length * 228)));
  }
  const targetScale = wasFocused ? desiredScale : Math.max(state.scale, desiredScale);
  const shiftX = hasOpenBranches ? (side === 'right' ? 254 : -254) : 0;
  const rightSafe = getYtRightSafe();
  smoothPanToWorldPoint(info.x + CARD_W / 2 + shiftX, info.y + CARD_H / 2, targetScale, rightSafe);
}

let isPointerDown = false;
let isDragging = false;
let didDragPan = false;
let pointerDownOnCard = false;
let dragStartX = 0, dragStartY = 0, panStartX = 0, panStartY = 0;
let lastPointerX = 0, lastPointerY = 0;

function animateScaleAnchored(targetScale, anchorX, anchorY, duration = 260) {
  cancelFocusZoomAnim();
  const startScale = state.scale;
  if (Math.abs(targetScale - startScale) < 0.005) {
    state.scale = targetScale;
    applyTransform(false);
    return;
  }
  const startTime = performance.now();
  function step(now) {
    const t = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const nextScale = startScale + (targetScale - startScale) * eased;

    const ax = isDragging ? lastPointerX : anchorX;
    const ay = isDragging ? lastPointerY : anchorY;
    const oldPanX = state.panX;
    const oldPanY = state.panY;
    const wx = (ax - oldPanX) / state.scale;
    const wy = (ay - oldPanY) / state.scale;

    state.scale = nextScale;
    state.panX = ax - wx * nextScale;
    state.panY = ay - wy * nextScale;
    if (isDragging) {
      panStartX += (state.panX - oldPanX);
      panStartY += (state.panY - oldPanY);
    }
    applyTransform(false);

    if (t < 1) focusZoomAnimId = requestAnimationFrame(step);
    else focusZoomAnimId = null;
  }
  focusZoomAnimId = requestAnimationFrame(step);
}

function releaseFocusMode({ anchorX = viewport.clientWidth / 2, anchorY = viewport.clientHeight / 2, animateScale = true } = {}) {
  if (!state.isFocusZoomed && !state.focusedCardId) return;
  const wasZoomed = state.isFocusZoomed;
  const targetOverview = Math.min(state.overviewScale || getOverviewScale(), getFocusScale() - 0.05);
  state.isFocusZoomed = false;
  state.focusedCardId = null;
  applyFocusSpotlightClasses();

  if (wasZoomed && animateScale && state.scale > targetOverview + 0.015) {
    animateScaleAnchored(targetOverview, anchorX, anchorY, 260);
  }
}

function smoothPanToWorldPoint(wx, wy, targetScale = state.scale, rightSafe = 0) {
  cancelFocusZoomAnim();
  state.scale = targetScale;
  const usableW = Math.max(320, viewport.clientWidth - rightSafe);
  const topSafe = 108;
  const bottomSafe = 192;
  const usableH = viewport.clientHeight - topSafe - bottomSafe;
  state.panX = usableW / 2 - wx * state.scale;
  state.panY = topSafe + usableH / 2 - wy * state.scale;
  applyTransform(true);
}

viewport.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  if (e.target.closest('a, button, input, .saved-badge')) return;
  isPointerDown = true;
  isDragging = false;
  didDragPan = false;
  pointerDownOnCard = Boolean(e.target.closest('.music-card, .stack-under, .spine-node'));
  dragStartX = e.clientX;
  dragStartY = e.clientY;
  lastPointerX = e.clientX;
  lastPointerY = e.clientY;
  panStartX = state.panX;
  panStartY = state.panY;
});

viewport.addEventListener('pointermove', (e) => {
  if (!isPointerDown) return;
  lastPointerX = e.clientX;
  lastPointerY = e.clientY;
  const dx = e.clientX - dragStartX;
  const dy = e.clientY - dragStartY;

  if (!isDragging) {
    if (Math.hypot(dx, dy) < 6) return;
    isDragging = true;
    didDragPan = true;
    viewport.classList.add('panning');
    try { viewport.setPointerCapture(e.pointerId); } catch {}
    if (state.isFocusZoomed) {
      releaseFocusMode({ anchorX: e.clientX, anchorY: e.clientY, animateScale: true });
    }
  }

  state.panX = panStartX + (e.clientX - dragStartX);
  state.panY = panStartY + (e.clientY - dragStartY);
  applyTransform(false);
});

function finishPointerDrag(e) {
  if (!isPointerDown) return;
  const wasDragging = isDragging;
  isPointerDown = false;
  isDragging = false;
  viewport.classList.remove('panning');
  if (wasDragging) {
    setTimeout(() => { didDragPan = false; }, 0);
  } else if (!pointerDownOnCard && state.isFocusZoomed) {
    // Clicking empty canvas space gently zooms back out to overview
    releaseFocusMode({ anchorX: e.clientX, anchorY: e.clientY, animateScale: true });
  }
}
viewport.addEventListener('pointerup', finishPointerDrag);
viewport.addEventListener('pointercancel', finishPointerDrag);

// Prevent accidental card click right after dragging on top of a card
viewport.addEventListener('click', (e) => {
  if (didDragPan) {
    e.stopPropagation();
    e.preventDefault();
    didDragPan = false;
  }
}, true);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.isFocusZoomed) {
    releaseFocusMode({ animateScale: true });
  }
});

let wheelPanAccum = 0;
let wheelPanResetTimer = null;
viewport.addEventListener('wheel', (e) => {
  e.preventDefault();
  if (e.ctrlKey || e.metaKey) {
    clearFocusStateOnly();
    zoomAt(e.clientX, e.clientY, state.scale * (e.deltaY > 0 ? 0.92 : 1.08));
  } else {
    state.panX -= e.deltaX * 0.95;
    state.panY -= e.deltaY * 0.95;
    applyTransform(false);
    if (state.isFocusZoomed) {
      wheelPanAccum += Math.hypot(e.deltaX, e.deltaY);
      clearTimeout(wheelPanResetTimer);
      wheelPanResetTimer = setTimeout(() => { wheelPanAccum = 0; }, 260);
      if (wheelPanAccum > 45) {
        wheelPanAccum = 0;
        releaseFocusMode({ anchorX: e.clientX, anchorY: e.clientY, animateScale: true });
      }
    }
  }
}, { passive: false });

function zoomAt(sx, sy, newScale) {
  cancelFocusZoomAnim();
  const clamped = Math.max(0.35, Math.min(1.45, newScale));
  const wx = (sx - state.panX) / state.scale;
  const wy = (sy - state.panY) / state.scale;
  state.scale = clamped;
  state.panX = sx - wx * state.scale;
  state.panY = sy - wy * state.scale;
  applyTransform(false);
}

document.getElementById('btnZoomIn').addEventListener('click', () => {
  clearFocusStateOnly();
  zoomAt(viewport.clientWidth / 2, viewport.clientHeight / 2, state.scale * 1.14);
});
document.getElementById('btnZoomOut').addEventListener('click', () => {
  clearFocusStateOnly();
  zoomAt(viewport.clientWidth / 2, viewport.clientHeight / 2, state.scale * 0.87);
});
document.getElementById('btnCenter').addEventListener('click', () => {
  if (!ERAS.length) return;
  clearFocusStateOnly();
  const pos = eraYPositions.get(ERAS[0].id);
  if (pos) smoothPanToWorldPoint(SPINE_X, pos.headerY + (pos.isMonthsOpen ? 120 : 0), getOverviewScale());
});

// Macro Category Lens buttons!
document.querySelectorAll('.macro-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.macro-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.macroFilter = btn.dataset.macro;
    state.activeCatFilter = 'all';
    state.stackIndex = {};
    clearFocusStateOnly();
    buildErasFromCatalog();
    renderWorld();
    renderFloatingStrip();
    if (ERAS.length) {
      const pos = eraYPositions.get(ERAS[0].id);
      if (pos) smoothPanToWorldPoint(SPINE_X, pos.headerY + (pos.isMonthsOpen ? 120 : 0), getOverviewScale());
    }
    showToast(`카테고리 필터: ${btn.textContent.trim()}`);
  });
});

function jumpToYear(yearNum) {
  const yearEras = ERAS.filter(e => !e.isLiveChart);
  if (!yearEras.length) return;
  clearFocusStateOnly();
  let closest = yearEras[0];
  yearEras.forEach(era => {
    if (Math.abs(era.year - yearNum) < Math.abs(closest.year - yearNum)) closest = era;
  });
  document.querySelectorAll('.era-btn').forEach(b => b.classList.toggle('active', b.dataset.era === closest.id));
  if (state.expandedMonthYears.has(closest.year) && closest.monthRows[0]) {
    state.activeSlotId = (closest.monthRows[0].rightStack || closest.monthRows[0].leftStack).slotId;
  } else {
    state.activeSlotId = (closest.rightStack || closest.leftStack).slotId;
  }
  state.activeCatFilter = 'all';
  renderFloatingStrip();
  const pos = eraYPositions.get(closest.id);
  if (pos) smoothPanToWorldPoint(SPINE_X, pos.headerY + (pos.isMonthsOpen ? 120 : 0), 0.80);
}

document.querySelectorAll('.era-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.dataset.era === 'now-chart') {
      document.querySelectorAll('.era-btn').forEach(b => b.classList.toggle('active', b === btn));
      clearFocusStateOnly();
      const firstEra = ERAS[0];
      if (firstEra) {
        state.activeSlotId = (firstEra.leftStack || firstEra.rightStack).slotId;
        state.activeCatFilter = 'all';
        renderFloatingStrip();
        const pos = eraYPositions.get(firstEra.id);
        if (pos) smoothPanToWorldPoint(SPINE_X, pos.centerY, getOverviewScale());
      }
      return;
    }
    jumpToYear(Number(btn.dataset.era.replace('y-', '')));
  });
});

jumpYearInput.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  const y = parseInt(jumpYearInput.value, 10);
  if (Number.isNaN(y)) return;
  jumpToYear(y);
  showToast(`${y}년 부근 타임라인으로 이동했어요!`);
});

document.getElementById('btnResetAll').addEventListener('click', () => {
  state.expandedIds.clear();
  state.savedSpurs = {};
  state.lastPlayedSlotCard = {};
  state.dynamicBranches = {};
  state.expandedMonthYears = new Set();
  clearFocusStateOnly();
  renderWorld();
  renderFloatingStrip();
  if (ERAS.length) {
    const pos = eraYPositions.get(ERAS[0].id);
    if (pos) smoothPanToWorldPoint(SPINE_X, pos.centerY + 40, getOverviewScale());
  }
  showToast('모든 가지를 접고 🔥 지금 차트(2026.12)로 돌아왔어요.');
});

const btnThemeToggle = document.getElementById('btnThemeToggle');
btnThemeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  btnThemeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

// =========================================================================
// 9. LIVE SEARCH MODAL (YOUTUBE BACKEND + 419-SONG CATALOG + LIVE DEEZER SEARCH!)
// =========================================================================
function openSearchModal(parentCard, side) {
  state.modalTargetCard = parentCard;
  state.modalTargetSide = side;
  modalTitle.textContent = `🌿 "${parentCard.title}" 옆에 새 카드 붙이기`;
  searchModal.classList.add('open');
  customSearchInput.value = '';
  customSearchInput.focus();
  searchResults.innerHTML = `<div style="font-size:12px;color:var(--ink-sub);padding:10px 4px;">
    아무 한·일 노래나 검색하면 즉시 카드로 이어 붙고, 거기서 계속 다음 단계로 확장됩니다!
  </div>`;
}
function closeSearchModal() { searchModal.classList.remove('open'); }
document.getElementById('btnCloseModal').addEventListener('click', closeSearchModal);
searchModal.addEventListener('click', (e) => { if (e.target === searchModal) closeSearchModal(); });

async function runCustomSearch() {
  const q = customSearchInput.value.trim();
  if (!q) return;
  searchResults.innerHTML = '<div style="font-size:12px;color:var(--ink-sub);padding:12px;">검색 중...</div>';

  // Search Deezer licensed music database FIRST (100% pure music!), fallback to YouTube only if empty
  let source = 'deezer';
  const dz = await fetchDeezerJSONP(`https://api.deezer.com/search?q=${encodeURIComponent(q)}&limit=10`);
  let items = (dz?.data || [])
    .filter(tr => !isJunkTrackTitle(tr.title, tr.artist?.name))
    .slice(0, 8)
    .map(tr => ({
      deezerId: tr.id,
      title: tr.title,
      channel: tr.artist?.name || '',
      duration: tr.duration ? `${Math.floor(tr.duration / 60)}:${String(tr.duration % 60).padStart(2, '0')}` : '',
      thumbnail: tr.album?.cover_medium || ''
    }));

  if (!items.length) {
    source = 'youtube';
    items = (await searchYouTubeBackend(`${q} official music`, 8)).filter(it => !isJunkTrackTitle(it.title, it.channel));
  }

  if (!items.length) {
    searchResults.innerHTML = '<div style="font-size:12px;color:var(--ink-sub);padding:12px;">검색 결과가 없어요.</div>';
    return;
  }

  searchResults.innerHTML = '';
  items.forEach(item => {
    const row = document.createElement('div');
    row.className = 'search-item';
    row.innerHTML = `
      <img src="${item.thumbnail}" style="width:58px;height:42px;border-radius:8px;object-fit:cover;" alt="" />
      <div style="flex:1;min-width:0;">
        <div style="font-size:12.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${item.title || q}</div>
        <div style="font-size:11px;color:var(--ink-sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${item.channel || ''} ${item.duration ? '· ' + item.duration : ''}</div>
      </div>
      <span class="sticker-tag mint">+ 붙이기</span>
    `;
    row.addEventListener('click', () => {
      const parent = state.modalTargetCard;
      if (!parent) return;
      const newCard = {
        id: 'custom-' + (item.videoId || item.deezerId || Date.now()),
        title: item.title || q,
        artist: item.channel || 'Music',
        year: '직접추가',
        month: null,
        genreGroup: parent.genreGroup || 'reiwapop',
        macro: parent.macro || 'kpop',
        note: '클릭하면 옆으로 다음 단계 카드가 계속 펼쳐집니다',
        query: `${item.channel || ''} ${item.title || q}`.trim(),
        country: parent.country || 'KR',
        artwork: item.thumbnail,
        videoId: source === 'youtube' ? item.videoId : null,
        deezerId: source === 'deezer' ? item.deezerId : null,
        duration: item.duration || '',
        prefetchedMedia: source === 'youtube'
          ? { artwork: item.thumbnail, duration: item.duration || '', videoId: item.videoId, channel: item.channel || '', candidates: [item] }
          : null,
        branches: []
      };
      if (newCard.prefetchedMedia) state.mediaCache[newCard.id] = newCard.prefetchedMedia;
      if (!state.customBranches[parent.id]) state.customBranches[parent.id] = [];
      state.customBranches[parent.id].push({ edgeLabel: '직접 이은 곡', edgeClass: 'mint', card: newCard });
      state.expandedIds.add(parent.id);
      renderWorld(parent.id);
      playCardMedia(newCard);
      closeSearchModal();
      showToast(`▶ "${newCard.title}" 붙였어요!`);
    });
    searchResults.appendChild(row);
  });
}

document.getElementById('btnRunSearch').addEventListener('click', runCustomSearch);
customSearchInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') runCustomSearch(); });

// =========================================================================
// 10. ASYNC BOOTSTRAP (LOAD CATALOG.JSON + STATIC_YT_DB.JSON)
// =========================================================================
async function boot() {
  try {
    const [catRes, ytRes] = await Promise.all([
      fetch('./catalog.json'),
      fetch('./static_yt_db.json').catch(() => null)
    ]);

    if (ytRes && ytRes.ok) {
      const ytData = await ytRes.json();
      staticDb.byCardId = ytData.byCardId || {};
      staticDb.relatedByVideoId = ytData.relatedByVideoId || {};
      Object.entries(staticDb.byCardId).forEach(([cid, m]) => { state.mediaCache[cid] = m; });
    }

    if (catRes && catRes.ok) {
      const catData = await catRes.json();
      ALL_TRACKS = catData.tracks || [];
    }
  } catch (err) {
    console.error('Failed loading catalog:', err);
  }

  // Merge any cached YouTube thumbnails/IDs onto catalog tracks (with fallback match by title)
  const byTitleYt = new Map();
  Object.values(staticDb.byCardId).forEach(m => {
    (m.candidates || []).forEach(c => { if (c.title && m.videoId) byTitleYt.set(c.title.toLowerCase(), m); });
  });
  ALL_TRACKS.forEach(t => {
    TRACK_BY_ID.set(t.id, t);
    let yt = staticDb.byCardId[t.id];
    if (!yt && t.id === 'jp26-kinggnu-aizo') yt = staticDb.byCardId['jp26-to-aizo'];
    if (yt) {
      state.mediaCache[t.id] = yt;
      if (yt.artwork) t.artwork = yt.artwork;
      if (yt.videoId) t.videoId = yt.videoId;
      if (yt.duration) t.duration = yt.duration;
    }
  });

  updateMacroCounts();
  buildErasFromCatalog();

  // Start at "🔥 지금 차트" (actual Dec 2026 live KR/JP Top charts — ILLIT, aespa, Mrs. GREEN APPLE, etc.!)
  const topEra = ERAS[0];
  if (topEra) {
    const startStack = topEra.leftStack || topEra.rightStack;
    if (startStack) state.activeSlotId = startStack.slotId;
  }

  renderWorld();
  renderFloatingStrip();

  requestAnimationFrame(() => {
    const pos = ERAS[0] && eraYPositions.get(ERAS[0].id);
    const vw = viewport.clientWidth;
    state.scale = vw < 1200 ? 0.68 : 0.78;
    if (pos) smoothPanToWorldPoint(SPINE_X, pos.centerY + 40, state.scale);
  });
}

boot();
