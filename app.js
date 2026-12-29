// =========================================================================
// 1. 16 TIGHT SUB-CATEGORIES & 25 INDIVIDUAL YEAR NODES (TOP = 2025 -> BOTTOM = 1984)
// =========================================================================
const GENRE_META = {
  gg:         { label: '🎀 걸그룹',          colorClass: 'kr',     theme: 'kr'     },
  bg:         { label: '🔥 보이그룹',        colorClass: 'kr',     theme: 'kr'     },
  anierock:   { label: '🎬 애니 록(OP/ED)',  colorClass: 'jp',     theme: 'jp'     },
  guitarrock: { label: '🎸 청춘 기타록',     colorClass: 'jrock',  theme: 'jrock'  },
  visualrock: { label: '⚡ 비주얼·하드록',   colorClass: 'jrock',  theme: 'jrock'  },
  kband:      { label: '🥁 K-청춘밴드',      colorClass: 'jrock',  theme: 'jrock'  },
  noraebang:  { label: '🎤 노래방 록발라드', colorClass: 'mint',   theme: 'mint'   },
  ballad:     { label: '💧 감성 발라드',     colorClass: 'mint',   theme: 'mint'   },
  ost:        { label: '🎞️ 드라마·영화 OST', colorClass: 'jp',     theme: 'jp'     },
  hiphop:     { label: '🎧 국힙·J-힙합',     colorClass: 'purple', theme: 'purple' },
  cyworld:    { label: '🌰 싸이월드 BGM',    colorClass: 'gold',   theme: 'gold'   },
  indie:      { label: '🌿 홍대·시부야 인디',colorClass: 'teal',   theme: 'teal'   },
  vocaloid:   { label: '💎 보컬로이드·우타이테', colorClass: 'cyan', theme: 'cyan'  },
  citypop:    { label: '🌃 도쿄·서울 시티팝',colorClass: 'gold',   theme: 'gold'   },
  jpidol:     { label: '⭐ 일본 아이돌',     colorClass: 'kr',     theme: 'kr'     },
  reiwapop:   { label: '✨ 레이와·트렌드 팝',colorClass: 'jp',     theme: 'jp'     }
};

const SPINE_X = 6400; // Wide center so left/right sideways trees can grow 15+ depths cleanly

const T = (id, title, artist, year, genreGroup, note, query, country = 'KR', branches = [], month = null) => ({
  id, title, artist, year, month, genreGroup, note, query, country, branches
});
const B = (edgeLabel, edgeClass, card) => ({ edgeLabel, edgeClass, card });

// TOP = 2026.12 (NOW) ---> BOTTOM = 1984 (PAST), click ANY year node on spine to expand months!
const YEARS = [
  {
    id: 'y-2026', year: 2026, sub: '2026.12 현재 · 완전체 컴백 & 애니송 최전성기', isNow: true,
    left: [
      T('kr26-bts-swim', 'SWIM (Arirang)', 'BTS (방탄소년단)', 2026, 'bg', '완전체 컴백으로 2026년 차트와 글로벌을 석권한 화제작.', 'BTS SWIM Arirang official', 'KR', [], 12),
      T('kr26-aespa-lem', 'Lemonade', 'aespa (에스파)', 2026, 'gg', '2026년 멜론 월간 차트를 장악한 에스파의 청량 쇠맛.', 'aespa Lemonade official', 'KR', [], 10),
      T('kr26-rescene', 'Love Attack', 'RESCENE (리센느)', 2026, 'gg', '2026년 최대 라이징 걸그룹 신화를 쓴 중독성 100% 트랙.', 'RESCENE Love Attack MV', 'KR', [], 7),
      T('kr26-akmu-26', 'Paradise of Rumors', 'AKMU (악뮤)', 2026, 'indie', '독보적 감성으로 2026년 차트를 물들인 어쿠스틱 명곡.', 'AKMU official MV', 'KR', [], 5),
      T('kr26-illit-26', "It's Me", 'ILLIT (아일릿)', 2026, 'gg', '2026년 스트리밍 최상위권을 장기 집권한 드림팝.', 'ILLIT official MV', 'KR', [], 3),
      T('kr26-hwasa-gg', 'Good Goodbye', '화사 (HWASA)', 2026, 'ballad', '2026년 1월 멜론 월간 차트를 지배한 감성 보컬 히트곡.', '화사 Good Goodbye MV', 'KR', [], 1)
    ],
    right: [
      T('jp26-kenshi-iris', 'IRIS OUT', '요네즈 켄시 (米津玄師)', 2026, 'anierock', '체인소 맨 극장판 레제 편 주제가! 2026 빌보드 재팬 연간 애니 1위.', '米津玄師 IRIS OUT official', 'JP', [
        B('2026 주술회전 3기 라이벌 OP', 'jrock', T('jp26-to-aizo', 'AIZO', 'King Gnu (킹누)', 2026, 'anierock', '주술회전 3기 사멸회유 OP! 2026년 일본 차트를 흔든 록.', 'King Gnu AIZO official', 'JP', [], 1)),
        B('2026 프리렌 2기 OP', 'jrock', T('jp26-to-lulu', 'lulu.', 'Mrs. GREEN APPLE', 2026, 'guitarrock', '장송의 프리렌 2기 OP! 2026년 최강 밴드의 감성 록.', 'Mrs GREEN APPLE lulu official', 'JP', [], 3))
      ], 12),
      T('jp26-timelesz', '消えない花火 (사라지지 않는 불꽃)', 'timelesz', 2026, 'jpidol', '2026년 가을·여름 극장판 애니 주제가로 빌보드 상위권 석권.', 'timelesz 消えない花火', 'JP', [], 10),
      T('jp26-cutie', 'キュートなキューたい', 'CUTIE STREET', 2026, 'jpidol', '포켓몬 ED! 2026년 일본 아이돌 바이럴 열풍의 중심.', 'CUTIE STREET MV', 'JP', [], 7),
      T('jp26-misia', 'ラストダンスあなたと', 'MISIA', 2026, 'ost', '2026 명탐정 코난 극장판 주제가, 압도적 보컬 발라드.', 'MISIA ラストダンスあなたと', 'JP', [], 5),
      T('jp26-mrs-lulu', 'lulu.', 'Mrs. GREEN APPLE', 2026, 'guitarrock', '장송의 프리렌 2기 OP! 2026년 일본 스트리밍을 지배한 밴드.', 'Mrs GREEN APPLE lulu official', 'JP', [], 3),
      T('jp26-kinggnu-aizo', 'AIZO', 'King Gnu (킹누)', 2026, 'anierock', '주술회전 3기 사멸회유 OP! 2026년 1월을 폭발시킨 얼터너티브 록.', 'King Gnu AIZO official', 'JP', [], 1)
    ]
  },
  {
    id: 'y-2025', year: 2025, sub: 'G-DRAGON 귀환 · IVE · 요네즈 켄시',
    left: [
      T('kr25-gdragon', 'HOME SWEET HOME', 'G-DRAGON (feat. 태양, 대성)', 2025, 'hiphop', '7년 만의 컴백으로 차트를 장악한 빅뱅 유닛 에너지.', 'G-DRAGON HOME SWEET HOME', 'KR', [], 11),
      T('kr25-woodz', 'Drowning', 'WOODZ (우즈)', 2025, 'noraebang', '국군의 날 라이브 한 방으로 차트를 역주행한 록 보컬.', 'WOODZ Drowning live', 'KR', [], 8),
      T('kr25-day6-25', 'HAPPY', 'DAY6 (데이식스)', 2025, 'kband', '위로의 가사와 청량한 사운드로 장기 집권 중인 밴드곡.', 'DAY6 HAPPY', 'KR', [], 4),
      T('kr25-ive', 'REBEL HEART', 'IVE (아이브)', 2025, 'gg', '벅차오르는 밴드 편곡으로 2025년 포문을 연 타이틀.', 'IVE REBEL HEART MV', 'KR', [], 1)
    ],
    right: [
      T('jp25-hana', 'ROSE', 'HANA', 2025, 'jpidol', '찬미나 프로듀싱으로 일본 걸그룹 씬을 흔든 화제의 데뷔.', 'HANA ROSE MV', 'JP', [], 10),
      T('jp25-creepy-otonoke', 'オトノケ (Otonoke)', 'Creepy Nuts', 2025, 'hiphop', '단다단 OP! 블링뱅뱅본에 이어 또 세계를 흔든 비트.', 'Creepy Nuts オトノケ MV', 'JP', [], 7),
      T('jp25-kenshi-bow', 'BOW AND ARROW', '요네즈 켄시 (米津玄師)', 2025, 'anierock', '메달리스트 OP! 질주감 폭발하는 2025년 최신 애니 록.', '米津玄師 BOW AND ARROW MV', 'JP', [], 3),
      T('jp25-mrs-darling', 'ダーリン (Darling)', 'Mrs. GREEN APPLE', 2025, 'guitarrock', '18세 페스티벌 합창으로 일본 전역을 울린 대표곡.', 'Mrs GREEN APPLE ダーリン MV', 'JP', [], 1)
    ]
  },
  {
    id: 'y-2024', year: 2024, sub: 'APT. · 하이큐 오렌지 · K-밴드 붐',
    left: [
      T('kr24-apt', 'APT.', '로제 (ROSÉ) & Bruno Mars', 2024, 'reiwapop', '아파트 게임 한 줄로 전 세계를 점령한 2024 최대 히트.', 'ROSE Bruno Mars APT official MV', 'KR', [], 10),
      T('kr24-aespa', 'Supernova', 'aespa (에스파)', 2024, 'gg', '사건은 다가와 아 오 에! 2024 연간 1위 쇠맛 하이퍼팝.', 'aespa Supernova Official MV', 'KR', [], 5),
      T('kr24-eclipse', '소나기', '이클립스 (변우석)', 2024, 'ost', '선재 업고 튀어 신드롬으로 음원 차트를 휩쓴 드라마 OST.', '이클립스 소나기 선재 업고 튀어 OST', 'KR', [], 4),
      T('kr24-qwer', '고민중독', 'QWER', 2024, 'kband', '애니 록 문법과 K-Pop이 만난 2024 신흥 밴드 열풍.', 'QWER 고민중독 Official MV', 'KR', [], 4),
      T('kr24-zico', 'SPOT! (feat. JENNIE)', '지코 (ZICO)', 2024, 'hiphop', '제니와 터뜨린 2024년 봄 최강 힙합·팝 콜라보.', 'ZICO SPOT feat JENNIE MV', 'KR', [], 4),
      T('kr24-bibi', '밤양갱', '비비 (BIBI)', 2024, 'indie', '장기하 작사·작곡, 왈츠 리듬으로 전국민을 중독시킨 곡.', '비비 밤양갱 Official MV', 'KR', [], 2)
    ],
    right: [
      T('jp24-kocchi', 'はいよろこんで (네 기꺼이)', '콧치노 켄토', 2024, 'reiwapop', '기리기리 댄스 챌린지로 대히트한 레트로 스윙 팝.', 'こっちのけんと はいよろこんで MV', 'JP', [], 10),
      T('jp24-mrs', 'ライラック (라일락)', 'Mrs. GREEN APPLE', 2024, 'guitarrock', '2024 일본 레코드 대상 수상, 현 일본 최강 인기 밴드.', 'Mrs GREEN APPLE ライラック MV', 'JP', [], 5),
      T('jp24-spyair', 'オレンジ (오렌지)', 'SPYAIR (스파이에어)', 2024, 'anierock', '하이큐 극장판 주제가! 13년 만에 제2전성기를 터뜨린 신곡.', 'SPYAIR オレンジ Music Video', 'JP', [
        B('2011 은혼 근본작으로 타임워프', 'jrock', T('jp24-to-samurai', 'サムライハート (Some Like It Hot!!)', 'SPYAIR', 2011, 'anierock', '사무라이하트에서 이어지는 스파이에어 떼창 계보!', 'SPYAIR サムライハート Official', 'JP', [], 6)),
        B('2024 일본 레코드 대상 밴드', 'jrock', T('jp24-mrs-lilac-b', 'ライラック (라일락)', 'Mrs. GREEN APPLE', 2024, 'guitarrock', '2024년 일본 차트 최강 청춘 기타록.', 'Mrs GREEN APPLE ライラック MV', 'JP', [], 4)),
        B('같은 2024 애니송 신드롬', 'purple', T('jp24-creepy-b', 'Bling-Bang-Bang-Born', 'Creepy Nuts', 2024, 'hiphop', '마슐 OP로 전 세계 숏츠를 점령한 힙합 비트.', 'Creepy Nuts Bling-Bang-Bang-Born', 'JP', [], 1))
      ], 2),
      T('jp24-creepy', 'Bling-Bang-Bang-Born', 'Creepy Nuts', 2024, 'hiphop', '2024년 봄 한·일 숏츠를 통째로 점령한 중독 비트.', 'Creepy Nuts Bling-Bang-Bang-Born', 'JP', [], 1),
      T('jp24-tuki', '晩餐歌 (만찬가)', 'tuki.', 2024, 'indie', '중학생 싱어송라이터가 3억 스트리밍을 돌파한 화제작.', 'tuki 晩餐歌 official', 'JP', [], 1)
    ]
  },
  {
    id: 'y-2023', year: 2023, sub: '최애의 아이 · 아이브 · 킹누',
    left: [
      T('kr23-ive', 'I AM', 'IVE (아이브)', 2023, 'gg', '시원한 고음과 당당한 메시지로 2023년을 대표한 4세대 명곡.', 'IVE I AM Official MV', 'KR'),
      T('kr23-akmu', 'Love Lee', 'AKMU (악뮤)', 2023, 'indie', '어쿠스틱 그루브로 남녀노소 모두를 사로잡은 1위곡.', 'AKMU Love Lee MV', 'KR'),
      T('kr23-parkjj', '헤어지자 말해요', '박재정', 2023, 'ballad', '정통 발라드의 저력으로 2023년 차트를 장기 집권.', '박재정 헤어지자 말해요 MV', 'KR'),
      T('kr23-jungkook', 'Seven (feat. Latto)', '정국 (Jung Kook)', 2023, 'bg', 'UK 개러지 리듬으로 빌보드 핫100 1위를 찍은 솔로 대히트.', 'Jung Kook Seven Official MV', 'KR')
    ],
    right: [
      T('jp23-idol', 'アイドル (아이돌)', 'YOASOBI', 2023, 'anierock', '최애의 아이 OP! 빌보드 글로벌까지 제패한 레이와 최강 애니송.', 'YOASOBI アイドル Idol Official MV', 'JP'),
      T('jp23-kinggnu', 'SPECIALZ', 'King Gnu (킹누)', 2023, 'anierock', '주술회전 시부야 사변 OP! 묵직한 사운드 디자인의 정점.', 'King Gnu SPECIALZ MV', 'JP'),
      T('jp23-ado', '唱 (Show)', 'Ado', 2023, 'vocaloid', '보컬로이드 P 기가·테디로이드와 폭발시킨 할로윈 댄스 록.', 'Ado 唱 Show MV', 'JP'),
      T('jp23-fruits', 'わたしの一番かわいいところ', 'FRUITS ZIPPER', 2023, 'jpidol', '틱톡 역주행으로 일본 아이돌 씬을 다시 띄운 대표곡.', 'FRUITS ZIPPER わたしの一番かわいいところ MV', 'JP')
    ]
  },
  {
    id: 'y-2022', year: 2022, sub: '뉴진스 Ditto · 사건의 지평선 · 스즈메',
    left: [
      T('kr22-ditto', 'Ditto', 'NewJeans (뉴진스)', 2022, 'gg', '볼티모어 클럽 + 캠코더 Y2K 감성으로 연간 차트를 지배.', 'NewJeans Ditto Official MV', 'KR'),
      T('kr22-younha', '사건의 지평선', '윤하', 2022, 'noraebang', '대학 축제 라이브 한 방으로 멜론 1위를 찍은 역주행 신화.', '윤하 사건의 지평선 MV', 'KR'),
      T('kr22-silica', 'NO PAIN', '실리카겔 (Silica Gel)', 2022, 'indie', '한국 페스티벌 떼창의 새 기준을 세운 인디 모던 록.', '실리카겔 NO PAIN MV', 'KR'),
      T('kr22-nct-candy', 'Candy', 'NCT DREAM', 2022, 'bg', '1996년 H.O.T. 원곡을 26년 만에 완벽 리메이크.', 'NCT DREAM Candy MV', 'KR')
    ],
    right: [
      T('jp22-imase', 'NIGHT DANCER', 'imase', 2022, 'reiwapop', 'J-Pop 사상 최초로 한국 멜론 TOP100에 입성한 그루브.', 'imase NIGHT DANCER Official MV', 'JP'),
      T('jp22-kenshi-kick', 'KICK BACK', '요네즈 켄시 (米津玄師)', 2022, 'anierock', '체인소 맨 OP! 킹누 츠네타 다이키 편곡으로 폭발한 광기.', '米津玄師 KICK BACK MV', 'JP'),
      T('jp22-rad-suzume', 'すずめ (스즈메)', 'RADWIMPS feat. 토아카', 2022, 'ost', '스즈메의 문단속 메인 테마, 극장가를 울린 신비로운 보컬.', 'RADWIMPS すずめ', 'JP'),
      T('jp22-ado-newgen', '新時代 (신시대)', 'Ado', 2022, 'vocaloid', '원피스 필름 레드 주제가! 나카타 야스타카 작곡의 신스 팝.', 'Ado 新時代 MV', 'JP')
    ]
  },
  {
    id: 'y-2021', year: 2021, sub: '아이유 라일락 · back number 수평선',
    left: [
      T('kr21-iu', '라일락 (LILAC)', '아이유 (IU)', 2021, 'citypop', '시티팝·디스코 색채로 20대를 아름답게 마무리한 타이틀.', '아이유 라일락 MV', 'KR'),
      T('kr21-aespa-nl', 'Next Level', 'aespa (에스파)', 2021, 'gg', 'ㄷ자 춤과 변주 구간으로 2021년을 대표한 쇠맛 시초.', 'aespa Next Level MV', 'KR'),
      T('kr21-beo', 'Counting Stars', '비오 (BE\'O)', 2021, 'hiphop', '쇼미10에서 터진 멜로디컬 싱잉 랩 신드롬.', 'BE O Counting Stars MV', 'KR')
    ],
    right: [
      T('jp21-backnumber', '水平線 (수평선)', 'back number', 2021, 'ballad', '대회가 취소된 고등학생들을 위해 만든 노래가 전국민 위로곡으로.', 'back number 水平線 MV', 'JP'),
      T('jp21-yuuri', 'ベテルギウス (베텔기우스)', '유우리 (優里)', 2021, 'ballad', '한국 노래방 J-Pop 차트 최상위권을 장기 집권한 발라드.', '優里 ベテルギウス MV', 'JP'),
      T('jp21-higedan-cry', 'Cry Baby', 'Official髭男dism', 2021, 'anierock', '도쿄 리벤저스 OP! 전조가 10번 넘는 천재적 록 편곡.', 'Official髭男dism Cry Baby MV', 'JP')
    ]
  },
  {
    id: 'y-2020', year: 2020, sub: '괴수의 꽃노래 · 후지이 카제 · 다이너마이트',
    left: [
      T('kr20-bts', 'Dynamite', 'BTS (방탄소년단)', 2020, 'bg', '한국 가수 최초 빌보드 핫100 1위! 디스코 팝의 정점.', 'BTS Dynamite Official MV', 'KR'),
      T('kr20-zico-any', '아무노래', '지코 (ZICO)', 2020, 'hiphop', '한국 틱톡·릴스 댄스 챌린지 문화를 본격 개막한 곡.', '지코 아무노래 MV', 'KR'),
      T('kr20-omg', '살짝 설렜어 (Nonstop)', '오마이걸', 2020, 'gg', '청량한 봄 사운드로 2020년 차트를 장기 집권한 명곡.', '오마이걸 살짝 설렜어 MV', 'KR')
    ],
    right: [
      T('jp20-vaundy', '怪獣の花唄 (괴수의 꽃노래)', 'Vaundy', 2020, 'guitarrock', '홍백가합전 떼창으로 한국까지 J-Pop 붐을 터뜨린 청춘 록.', 'Vaundy 怪獣の花唄 MV', 'JP'),
      T('jp20-kaze', '死ぬのがいいわ (죽는 게 나아)', '후지이 카제 (Fujii Kaze)', 2020, 'citypop', '2년 뒤 전 세계로 역주행한 독보적 그루브의 싱어송라이터.', 'Fujii Kaze Shinunoga E-Wa', 'JP'),
      T('jp20-ado-ussee', 'うっせぇわ (시끄러워)', 'Ado', 2020, 'vocaloid', '18세 우타이테 보컬로 일본 사회를 강타한 데뷔곡.', 'Ado うっせぇわ MV', 'JP')
    ]
  },
  {
    id: 'y-2019', year: 2019, sub: 'DAY6 · YOASOBI · 히게단 · 킹누 원년',
    left: [
      T('kr19-day6', '한 페이지가 될 수 있게', 'DAY6 (데이식스)', 2019, 'kband', '5년 뒤 차트를 뒤집으며 한국 청춘 밴드 붐을 이끈 명곡.', 'DAY6 한 페이지가 될 수 있게 MV', 'KR'),
      T('kr19-jannabi', '주저하는 연인들을 위해', '잔나비', 2019, 'indie', '레트로 밴드 사운드와 서정적 가사로 전국을 사로잡은 인디 명곡.', '잔나비 주저하는 연인들을 위해 MV', 'KR'),
      T('kr19-changmo', 'METEOR', '창모 (CHANGMO)', 2019, 'hiphop', '피아노 리프와 자전적 랩으로 힙합 대중화를 이끈 대표곡.', '창모 METEOR MV', 'KR'),
      T('kr19-yukika', '네온 (NEON)', '유키카 (YUKIKA)', 2019, 'citypop', '일본인 보컬이 부르는 한국어 정통 네오 시티팝.', '유키카 NEON MV', 'KR')
    ],
    right: [
      T('jp19-yoasobi', '夜に駆ける (밤을 달리다)', 'YOASOBI', 2019, 'vocaloid', '보컬로이드 P 아야세가 스트리밍 레이와 J-Pop 시대를 연 데뷔작.', 'YOASOBI 夜に駆ける Official', 'JP'),
      T('jp19-higedan', 'Pretender', 'Official髭男dism', 2019, 'guitarrock', '세련된 피아노 록과 아련한 굿바이 멜로디의 교과서.', 'Official髭男dism Pretender MV', 'JP'),
      T('jp19-kinggnu', '白日 (백일)', 'King Gnu (킹누)', 2019, 'indie', '흑백 MV와 치밀한 미들 템포 편곡으로 일본 록의 새 지평을 염.', 'King Gnu 白日 MV', 'JP'),
      T('jp19-lisa', '紅蓮華 (홍련화)', 'LiSA', 2019, 'anierock', '귀멸의 칼날 OP! 한·일 애니송 역사를 새로 쓴 폭발적 록.', 'LiSA 紅蓮華 MV', 'JP')
    ]
  },
  {
    id: 'y-2018', year: 2018, sub: '블랙핑크 · 요네즈 켄시 Lemon · 아이묭',
    left: [
      T('kr18-bp', '뚜두뚜두 (DDU-DU DDU-DU)', 'BLACKPINK', 2018, 'gg', '글로벌 스타디움 걸그룹 시대를 활짝 연 힙합 걸크러시.', 'BLACKPINK DDU-DU DDU-DU MV', 'KR'),
      T('kr18-ikon', '사랑을 했다 (LOVE SCENARIO)', 'iKON', 2018, 'bg', '초등학생까지 떼창한 2018년 연간 차트 1위.', 'iKON LOVE SCENARIO 사랑을 했다 MV', 'KR'),
      T('kr18-paul', '모든 날, 모든 순간', '폴킴', 2018, 'ballad', '결혼식 축가와 카페 BGM을 평정한 담백한 발라드.', '폴킴 모든 날 모든 순간', 'KR')
    ],
    right: [
      T('jp18-lemon', 'Lemon', '요네즈 켄시 (米津玄師)', 2018, 'ballad', '보컬로이드 출신이 일본 대중음악 정상에 선 2010s 최강 히트.', '米津玄師 Lemon MV', 'JP'),
      T('jp18-aimyon', 'マリーゴールド (마리골드)', '아이묭 (あいみょん)', 2018, 'indie', '통기타 하나로 90년대 포크·록 감성을 부활시킨 명곡.', 'あいみょん マリーゴールド MV', 'JP'),
      T('jp18-dapump', 'U.S.A.', 'DA PUMP', 2018, 'reiwapop', '유로비트 복고 감성으로 일본 전역을 흔든 댄스 히트.', 'DA PUMP U.S.A. MV', 'JP')
    ]
  },
  {
    id: 'y-2016', year: 2016, sub: '트와이스 · 너의 이름은. · 코이 댄스',
    left: [
      T('kr16-twice', 'CHEER UP', 'TWICE (트와이스)', 2016, 'gg', '샤샤샤 신드롬! 2016 연간 1위, 3세대 국민 걸그룹 시대 개막.', 'TWICE CHEER UP Official MV', 'KR'),
      T('kr16-ailee', '첫눈처럼 너에게 가겠다', '에일리 (Ailee)', 2017, 'ost', '드라마 도깨비 OST! 겨울마다 소환되는 명품 발라드.', '에일리 첫눈처럼 너에게 가겠다', 'KR'),
      T('kr16-bol4', '우주를 줄게', '볼빨간사춘기', 2016, 'indie', '독특한 음색으로 인디 듀오 차트 1위 신화를 쓴 곡.', '볼빨간사춘기 우주를 줄게 MV', 'KR')
    ],
    right: [
      T('jp16-radwimps', '前前前世 (전전전세)', 'RADWIMPS', 2016, 'anierock', '너의 이름은. 주제가! 한국에서도 J-Rock 입문 관문이 된 명곡.', 'RADWIMPS 前前前世 MV', 'JP'),
      T('jp16-hoshino', '恋 (코이)', '호시노 겐 (星野源)', 2016, 'ost', '도망치는 건 부끄럽지만 도움이 된다 OST · 코이 댄스 신드롬.', '星野源 恋 MV', 'JP'),
      T('jp16-burnout', 'FLY HIGH!!', 'BURNOUT SYNDROMES', 2016, 'anierock', '하이큐 2기 OP! 오렌지와 함께 이어 듣는 벅차오름.', 'BURNOUT SYNDROMES FLY HIGH MV', 'JP')
    ]
  },
  {
    id: 'y-2014', year: 2014, sub: '혁오 위잉위잉 · 썸 · 우타우타이',
    left: [
      T('kr14-hyukoh', '위잉위잉', '혁오 (HYUKOH)', 2014, 'indie', '홍대 인디 밴드를 대한민국 메인스트림으로 끌어올린 아이콘.', '혁오 위잉위잉 MV', 'KR'),
      T('kr14-soy', '썸 (Some)', '소유 X 정기고', 2014, 'ballad', '2014년 최고의 유행어와 연간 1위를 차지한 국민 듀엣.', '소유 정기고 썸 MV', 'KR'),
      T('kr14-park', '야생화', '박효신', 2014, 'noraebang', '남자 노래방 끝판왕이자 한국 보컬 역사의 정점.', '박효신 야생화', 'KR')
    ],
    right: [
      T('jp14-kana', 'シルエット (Silhouette)', 'KANA-BOON', 2014, 'anierock', '나루토 질풍전 16기 OP! 2010s 4비트 기타 록의 교과서.', 'KANA-BOON シルエット MV', 'JP'),
      T('jp14-tk', 'unravel', 'TK from 凛として時雨', 2014, 'anierock', '도쿄 구울 OP! 날카로운 가성으로 전 세계 애니 팬을 사로잡음.', 'TK from 凛として時雨 unravel', 'JP'),
      T('jp14-mfs', '不可逆リプレイス', 'MY FIRST STORY', 2014, 'guitarrock', '원오크락 동생 히로가 이끄는 폭발적 2010s J-Rock.', 'MY FIRST STORY 不可逆リプレイス', 'JP')
    ]
  },
  {
    id: 'y-2012', year: 2012, sub: '벚꽃 엔딩 · 원오크락 · 빅뱅',
    left: [
      T('kr12-busker', '벚꽃 엔딩', '버스커 버스커', 2012, 'kband', '매년 봄이면 차트로 부활하는 어쿠스틱 밴드 연금 신화.', '버스커 버스커 벚꽃 엔딩 MV', 'KR'),
      T('kr12-bigbang', 'FANTASTIC BABY', 'BIGBANG (빅뱅)', 2012, 'bg', 'WOW FANTASTIC BABY — 페스티벌·노래방 불패의 EDM 힙합.', 'BIGBANG FANTASTIC BABY MV', 'KR'),
      T('kr12-psy', '강남스타일', '싸이 (PSY)', 2012, 'reiwapop', '유튜브 최초 10억 뷰 돌파, K-Pop을 지구촌에 각인.', 'PSY GANGNAM STYLE MV', 'KR')
    ],
    right: [
      T('jp12-oor', 'The Beginning', 'ONE OK ROCK', 2012, 'guitarrock', '바람의 검심 실사판 주제가! 2010s 글로벌 J-Rock의 얼굴.', 'ONE OK ROCK The Beginning MV', 'JP'),
      T('jp12-sekai', '眠り姫 (잠자는 공주)', 'SEKAI NO OWARI', 2012, 'indie', '동화 같은 세계관과 판타지 팝으로 일본 1020을 사로잡음.', 'SEKAI NO OWARI 眠り姫 MV', 'JP'),
      T('jp12-kyary', 'つけまつける', '캬리 파뮤파뮤', 2012, 'jpidol', '하라주쿠 카와이 팝 문화를 세계에 알린 중독 일렉트로 팝.', 'きゃりーぱみゅぱみゅ つけまつける MV', 'JP')
    ]
  },
  {
    id: 'y-2011', year: 2011, sub: 'SPYAIR 사무라이하트 · 2NE1 · 천본앵',
    left: [
      T('kr11-2ne1', '내가 제일 잘 나가', '2NE1', 2011, 'gg', '걸크러시 원조, 한국 걸그룹 콘셉트의 지평을 넓힌 일렉트로 힙합.', '2NE1 내가 제일 잘 나가 MV', 'KR'),
      T('kr11-iu', '너랑 나', '아이유 (IU)', 2011, 'ballad', '시계 바늘 콘셉트와 판타지 편곡으로 아이유 신드롬 완성.', '아이유 너랑 나 MV', 'KR'),
      T('kr11-infinite', '내꺼하자', '인피니트 (INFINITE)', 2011, 'bg', '스윗튠 사운드와 칼군무의 교과서, 2.5세대 보이그룹 명곡.', '인피니트 내꺼하자 MV', 'KR')
    ],
    right: [
      T('jp11-spyair', 'サムライハート (Some Like It Hot!!)', 'SPYAIR (스파이에어)', 2011, 'anierock', '은혼 사천왕편 ED! 라르크 다음 세대 록 키즈들의 떼창 근본.', 'SPYAIR サムライハート Official', 'JP', [
        B('13년 뒤 하이큐 대히트 신곡 ⚡', 'jp', T('jp11-to-orange', 'オレンジ (오렌지)', 'SPYAIR', 2024, 'anierock', '사무라이하트 좋았다면 무조건 이어 듣는 2024년 최신작!', 'SPYAIR オレンジ Music Video', 'JP')),
        B('은혼 록 밴드 단짝', 'jrock', T('jp11-to-does', '曇天 (돈텐)', 'DOES', 2008, 'anierock', '사무라이하트 팬 99%가 같이 듣는 3코드 간지.', 'DOES 曇天 MV', 'JP'))
      ]),
      T('jp11-senbon', '千本桜 (천본앵)', 'WhiteFlame feat. 하츠네 미쿠', 2011, 'vocaloid', '보컬로이드 문화를 대중적 신드롬으로 끌어올린 전설의 곡.', '初音ミク 千本桜', 'JP'),
      T('jp11-sakanaction', 'バッハの旋律を夜に聴いたせいです。', '사카낙션 (サカナクション)', 2011, 'indie', '록과 클럽 일렉트로니카를 결합한 일본 인디의 천재들.', 'サカナクション バッハの旋律を夜に聴いたせいです', 'JP')
    ]
  },
  {
    id: 'y-2010', year: 2010, sub: '아이유 좋은 날 · AKB48 · CNBLUE',
    left: [
      T('kr10-iu', '좋은 날', '아이유 (IU)', 2010, 'ballad', '3단 고음 신드롬! 국민 여동생에서 아티스트로 도약한 전환점.', '아이유 좋은 날 MV', 'KR'),
      T('kr10-cnblue', '외톨이야', 'CNBLUE (씨엔블루)', 2010, 'kband', '데뷔 15일 만에 1위를 휩쓴 2010년 아이돌 밴드 돌풍.', 'CNBLUE 외톨이야 MV', 'KR'),
      T('kr10-missa', 'Bad Girl Good Girl', '미쓰에이 (miss A)', 2010, 'gg', '데뷔곡으로 2010년 멜론 연간 1위와 대상을 거머쥔 파격.', 'miss A Bad Girl Good Girl MV', 'KR')
    ],
    right: [
      T('jp10-akb48', 'ヘビーローテーション', 'AKB48', 2010, 'jpidol', '총선거·악수회 문화와 함께 2010년대 일본 가요계를 지배.', 'AKB48 ヘビーローテーション MV', 'JP'),
      T('jp10-oor-where', 'Wherever you are', 'ONE OK ROCK', 2010, 'ballad', '거친 록 밴드가 부르는 일본 결혼식 축가 1위 발라드.', 'ONE OK ROCK Wherever you are', 'JP'),
      T('jp10-amazarashi', '夏を待っていました', 'amazarashi', 2010, 'indie', '시적인 가사와 어두운 서정으로 컬트적 인기를 얻은 밴드.', 'amazarashi 夏を待っていました', 'JP')
    ]
  },
  {
    id: 'y-2009', year: 2009, sub: '소녀시대 Gee · 카라 미스터 · YUI Again',
    left: [
      T('kr09-snsd', 'Gee', '소녀시대', 2009, 'gg', '뮤직뱅크 9주 연속 1위! 2세대 걸그룹 시대의 완전체.', '소녀시대 Gee Official MV', 'KR'),
      T('kr09-kara', '미스터 (Mister)', '카라 (KARA)', 2009, 'gg', '일본 열도에 엉덩이춤 신드롬을 일으킨 2차 한류 주역.', '카라 미스터 Mister', 'KR'),
      T('kr09-2pm', 'Heartbeat', '2PM', 2009, 'bg', '짐승돌 신드롬과 아크로바틱 퍼포먼스로 연말 대상 석권.', '2PM Heartbeat MV', 'KR')
    ],
    right: [
      T('jp09-yui', 'Again', 'YUI', 2009, 'anierock', '강철의 연금술사 BROTHERHOOD 1기 OP, 통기타 걸즈 록의 정점.', 'YUI Again MV', 'JP'),
      T('jp09-supercell', '君の知らない物語', 'supercell', 2009, 'anierock', '바케모노가타리 ED! 보컬로이드 P가 애니송 역사를 새로 씀.', 'supercell 君の知らない物語', 'JP'),
      T('jp09-greeeen', 'キセキ (기적)', 'GReeeeN', 2008, 'reiwapop', '일본 착신음 다운로드 기네스 기록, 청춘 드라마의 상징.', 'GReeeeN キセキ MV', 'JP')
    ]
  },
  {
    id: 'y-2008', year: 2008, sub: '동방신기 주문 · DOES 돈텐 · 원더걸스',
    left: [
      T('kr08-tvxq', '주문 - MIROTIC', '동방신기 (TVXQ!)', 2008, 'bg', '한국과 일본 도쿄돔을 동시에 평정하던 2세대 레전드.', '동방신기 주문 MIROTIC MV', 'KR'),
      T('kr08-wg', 'Nobody', '원더걸스', 2008, 'gg', '한국 가수 최초 빌보드 핫100 진입을 이룬 복고 댄스.', '원더걸스 Nobody MV', 'KR'),
      T('kr08-shinee', '누난 너무 예뻐 (Replay)', 'SHINee (샤이니)', 2008, 'bg', '지금 들어도 세련된 컨템퍼러리 R&B 보이그룹 데뷔곡.', 'SHINee Replay 누난 너무 예뻐 MV', 'KR')
    ],
    right: [
      T('jp08-does', '曇天 (돈텐)', 'DOES', 2008, 'anierock', '은혼 5기 OP! 3코드 기타 리프로 완성한 거친 록 간지.', 'DOES 曇天 MV', 'JP'),
      T('jp08-ikimono', 'ブルーバード (블루버드)', '이키모노가카리', 2008, 'anierock', '나루토 질풍전 3기 OP, 전 세계 애니 팬이 사랑한 멜로디.', 'いきものがかり ブルーバード', 'JP'),
      T('jp08-perfume', 'ポリリズム (Polyrhythm)', 'Perfume (퍼퓸)', 2007, 'jpidol', '나카타 야스타카 사운드로 일본 테크노 아이돌 씬을 개척.', 'Perfume Polyrhythm MV', 'JP')
    ]
  },
  {
    id: 'y-2005', year: 2005, sub: '버즈 가시 · SG워너비 · 00s 노래방 국룰',
    left: [
      T('kr05-buzz', '가시', '버즈 (Buzz)', 2005, 'noraebang', '2005년 남고·대학가 노래방 예약 1순위. 쌈자신 전성기.', '버즈 가시 MV', 'KR'),
      T('kr05-sgw', '살다가', 'SG워너비', 2005, 'ballad', '2005년 골든디스크 대상, 소몰이 발라드 전성기의 정점.', 'SG워너비 살다가 MV', 'KR'),
      T('kr05-epik', 'Fly', '에픽하이 (Epik High)', 2005, 'cyworld', '싸이월드와 FIFA OST로 청춘을 위로한 감성 힙합.', '에픽하이 Fly MV', 'KR'),
      T('kr05-yb', '나는 나비', 'YB (윤도현밴드)', 2006, 'kband', '대학 축제와 밴드부 공연 마지막 곡 영원한 국룰.', 'YB 나는 나비', 'KR')
    ],
    right: [
      T('jp05-nakashima', 'GLAMOROUS SKY', 'NANA starring MIKA NAKASHIMA', 2005, 'visualrock', '라르크 하이도 작곡! 만화 나나(NANA)의 펑크 록 주제가.', '中島美嘉 GLAMOROUS SKY', 'JP'),
      T('jp05-orange', 'イケナイ太陽 / 花', 'ORANGE RANGE', 2005, 'guitarrock', '2000년대 중반 일본 오리콘 차트를 휩쓴 믹스처 록 밴드.', 'ORANGE RANGE 花', 'JP'),
      T('jp05-remioromen', '粉雪 (코나유키)', '레미오로멘', 2005, 'ost', '드라마 1리터의 눈물 삽입곡! 일본 겨울 노래방 18번.', 'レミオロメン 粉雪', 'JP')
    ]
  },
  {
    id: 'y-2004', year: 2004, sub: '라르크 READY STEADY GO · 아지캉 · 박효신 눈의 꽃',
    left: [
      T('kr04-park', '눈의 꽃', '박효신', 2004, 'ost', '미안하다 사랑한다 OST! 나카시마 미카 원곡을 한국 겨울 국민가로.', '박효신 눈의 꽃', 'KR'),
      T('kr04-freestyle', 'Y (Please Tell Me Why)', '프리스타일', 2004, 'cyworld', '싸이월드 도토리 1위! 미니홈피 들어가자마자 흐르던 국룰.', '프리스타일 Y', 'KR'),
      T('kr04-boa', 'メリクリ (메리크리)', '보아 (BoA)', 2004, 'ballad', '한국 가수가 일본 연말 차트에 새긴 불멸의 겨울 발라드.', 'BoA メリクリ MV', 'JP')
    ],
    right: [
      T('jp04-larc', 'READY STEADY GO', "L'Arc-en-Ciel (라르크 앙 시엘)", 2004, 'visualrock', '대학생 J-Rock 근본! 강철의 연금술사 OP 질주감 끝판왕.', "L'Arc-en-Ciel READY STEADY GO", 'JP', [
        B('다음 세대 은혼 J-Rock →', 'jp', T('jp04-to-spyair', 'サムライハート (Some Like It Hot!!)', 'SPYAIR', 2011, 'anierock', '라르크 다음 세대 록 키즈들이 열광한 은혼 떼창곡.', 'SPYAIR サムライハート Official', 'JP')),
        B('같은 2004 강철 OP 콤비', 'jrock', T('jp04-to-ajikan', 'リライト (Rewrite)', 'ASIAN KUNG-FU GENERATION', 2004, 'guitarrock', '2004년 강철을 함께 빛낸 일본 록 페스 국룰.', 'ASIAN KUNG-FU GENERATION Rewrite', 'JP')),
        B('00s 대학 밴드부 펑크록', 'jrock', T('jp04-to-elle', 'Marry Me', 'ELLEGARDEN', 2004, 'guitarrock', '펜타포트 내한 때마다 눈물바다 만드는 전설.', 'ELLEGARDEN Marry Me', 'JP'))
      ]),
      T('jp04-ajikan', 'リライト (Rewrite)', 'ASIAN KUNG-FU GENERATION', 2004, 'guitarrock', '대학 밴드부 국룰이자 00년대 일본 기타 록의 교과서.', 'ASIAN KUNG-FU GENERATION Rewrite MV', 'JP'),
      T('jp04-elle', 'Make A Wish', 'ELLEGARDEN', 2004, 'guitarrock', '한국 록 팬들이 가장 사랑하는 2000s 일본 펑크 밴드.', 'ELLEGARDEN Make A Wish', 'JP')
    ]
  },
  {
    id: 'y-2000', year: 2000, sub: '밀레니엄 · 포지션 · 모닝구무스메 · 우타다',
    left: [
      T('kr00-position', 'I Love You', '포지션', 2000, 'noraebang', '오자키 유타카 원곡을 한국 감성으로 번안해 대히트.', '포지션 I Love You', 'KR'),
      T('kr00-god', '거짓말', 'god (지오디)', 2000, 'bg', '2000년 밀레니엄 전국민이 따라 부른 국민 그룹 대표곡.', 'god 거짓말 MV', 'KR'),
      T('kr00-nell', '기억을 걷는 시간 (Stay)', '넬 (NELL)', 2003, 'indie', '한국 얼터너티브·모던 록 팬들의 영원한 바이블.', '넬 기억을 걷는 시간 MV', 'KR')
    ],
    right: [
      T('jp00-utada', 'First Love', '우타다 히카루 (宇多田ヒカル)', 1999, 'ballad', '16살 천재 소녀가 일본 역대 앨범 판매 1위를 쓴 R&B 명곡.', '宇多田ヒカル First Love MV', 'JP'),
      T('jp00-bump', '天体観測 (천체관측)', 'BUMP OF CHICKEN', 2001, 'guitarrock', '일본 청춘 기타 록의 원형, 후배 밴드들의 절대적 롤모델.', 'BUMP OF CHICKEN 天体観測 MV', 'JP'),
      T('jp00-morning', '恋愛レボリューション21', '모닝구무스메', 2000, 'jpidol', '2000년 밀레니엄 일본 국민 걸그룹 댄스 앤섬.', 'モーニング娘 恋愛レボリューション21 MV', 'JP')
    ]
  },
  {
    id: 'y-1996', year: 1996, sub: 'H.O.T. 캔디 · 스피츠 체리 · 1세대 개막',
    left: [
      T('kr96-hot', '캔디 (Candy)', 'H.O.T.', 1996, 'bg', '벙어리장갑 끼고 전국 초중고가 따라 췄던 1세대 아이돌 신화.', 'H.O.T. Candy 캔디 MV', 'KR'),
      T('kr96-cryingnut', '말 달리자', '크라잉넛', 1998, 'indie', '홍대 라이브 클럽 씬을 전국구로 알린 펑크 록 떼창.', '크라잉넛 말 달리자', 'KR'),
      T('kr96-delispice', '차우차우', '델리스파이스', 1997, 'indie', '너의 목소리가 들려 — 한국 인디 모던록의 교과서.', '델리스파이스 차우차우', 'KR'),
      T('kr96-sechskies', '커플 (Couple)', '젝스키스', 1998, 'bg', '첫 소절만 나와도 90년대 겨울 문방구 냄새가 나는 곡.', '젝스키스 커플 MV', 'KR')
    ],
    right: [
      T('jp96-spitz', 'チェリー (체리)', '스피츠 (Spitz)', 1996, 'guitarrock', 'H.O.T. 데뷔하던 해, 일본 청춘을 울린 어쿠스틱 록.', 'スピッツ チェリー MV', 'JP'),
      T('jp96-amuro', 'CAN YOU CELEBRATE?', '아무로 나미에', 1997, 'jpidol', '코무로 사운드와 함께 헤이세이 패션을 지배한 디바.', '安室奈美恵 CAN YOU CELEBRATE', 'JP'),
      T('jp96-glay', 'HOWEVER', 'GLAY', 1997, 'visualrock', '라르크·X JAPAN과 90s 일본 록을 지배한 발라드 명곡.', 'GLAY HOWEVER MV', 'JP')
    ]
  },
  {
    id: 'y-1992', year: 1992, sub: '서태지와 아이들 · 슬램덩크 WANDS · ZARD',
    left: [
      T('kr92-seotaiji', '난 알아요', '서태지와 아이들', 1992, 'hiphop', '한국 대중음악의 패러다임을 통째로 뒤집은 1992년 혁명.', '서태지와 아이들 난 알아요', 'KR'),
      T('kr92-deux', '여름 안에서', '듀스 (DEUX)', 1994, 'hiphop', '매년 여름이면 소환되는 90년대 뉴잭스윙 청량감의 결정체.', '듀스 여름 안에서', 'KR'),
      T('kr92-shampoo', '샴푸의 요정', '빛과 소금', 1990, 'citypop', '세련된 신스 베이스로 지금도 힙하게 재발견되는 K-시티팝.', '빛과 소금 샴푸의 요정', 'KR')
    ],
    right: [
      T('jp92-wands', '世界が終るまでは…', 'WANDS', 1994, 'anierock', '슬램덩크 정대만 테마! 한·일 남자들 노래방 불멸의 18번.', 'WANDS 世界が終るまでは', 'JP'),
      T('jp92-zard', '負けないで (지지 마세요)', 'ZARD', 1993, 'reiwapop', '사카이 이즈미의 청아한 보컬, 90년대 일본 국민 응원가.', 'ZARD 負けないで', 'JP'),
      T('jp92-mrchildren', 'innocent world', 'Mr.Children', 1994, 'guitarrock', '일본 국민 밴드 미스치루 시대의 개막을 알린 레코드 대상곡.', 'Mr.Children innocent world', 'JP')
    ]
  },
  {
    id: 'y-1985', year: 1985, sub: '유재하 · 들국화 · 도쿄 시티팝 · X JAPAN',
    left: [
      T('kr85-yoo', '사랑하기 때문에', '유재하', 1987, 'ballad', '한국 대중음악 명반 1위 단골. 지금 들어도 세련된 화성.', '유재하 사랑하기 때문에', 'KR'),
      T('kr85-deul', '그것만이 내 세상', '들국화', 1985, 'noraebang', '전인권의 포효 한 방으로 한국 록의 시대를 연 1985년.', '들국화 그것만이 내 세상', 'KR'),
      T('kr85-kimhc', '춘천가는 기차', '김현철', 1989, 'citypop', '80년대 말 서울의 밤공기를 담은 한국 시티팝 원조.', '김현철 춘천가는 기차', 'KR')
    ],
    right: [
      T('jp85-plastic', 'Plastic Love', '타케우치 마리야 (竹内まりや)', 1984, 'citypop', '35년 뒤 유튜브 알고리즘으로 전 세계를 휩쓴 도쿄 시티팝 전설.', 'Mariya Takeuchi Plastic Love', 'JP'),
      T('jp85-seiko', '青い珊瑚礁 (푸른 산호초)', '마츠다 세이코 (松田聖子)', 1980, 'jpidol', '쇼와 아이돌의 상징이자 2024 도쿄돔 역주행의 주인공.', '松田聖子 青い珊瑚礁', 'JP'),
      T('jp85-xjapan', 'Endless Rain', 'X JAPAN', 1989, 'visualrock', '도쿄돔 5만 명이 빗속에서 떼창하던 비주얼계 록의 신화.', 'X JAPAN Endless Rain', 'JP'),
      T('jp85-miki', '真夜中のドア / Stay With Me', '마츠바라 미키 (松原みき)', 1979, 'citypop', '새벽 도쿄 드라이브의 상징, 글로벌 숏츠 역주행 원조.', 'Miki Matsubara Stay With Me', 'JP')
    ]
  }
];

// Assign clean default months to tracks that don't specify an explicit month (distributed 11 -> 8 -> 5 -> 2)
const DEFAULT_MONTHS = [11, 8, 5, 2, 10, 6, 3, 1];
YEARS.forEach((y) => {
  y.left.forEach((c, idx) => { if (!c.month) c.month = DEFAULT_MONTHS[idx % DEFAULT_MONTHS.length]; });
  y.right.forEach((c, idx) => { if (!c.month) c.month = DEFAULT_MONTHS[idx % DEFAULT_MONTHS.length]; });
});

// Normalize into yearly + monthly sub-stacks (newest month 12 -> oldest month 1!)
const ERAS = YEARS.map((y) => {
  const monthSet = new Set();
  y.left.forEach(c => monthSet.add(c.month));
  y.right.forEach(c => monthSet.add(c.month));
  const sortedMonths = Array.from(monthSet).sort((a, b) => b - a);

  const monthRows = sortedMonths.map((m) => {
    const mm = String(m).padStart(2, '0');
    const lCards = y.left.filter(c => c.month === m);
    const rCards = y.right.filter(c => c.month === m);
    return {
      month: m,
      label: `${y.year}.${mm}`,
      leftStack: lCards.length ? { slotId: `stack-kr-${y.year}-m${m}`, title: `🇰🇷 ${y.year}년 ${m}월 한국`, side: 'left', cards: lCards } : null,
      rightStack: rCards.length ? { slotId: `stack-jp-${y.year}-m${m}`, title: `🇯🇵 ${y.year}년 ${m}월 일본`, side: 'right', cards: rCards } : null
    };
  });

  return {
    id: y.id,
    year: y.year,
    label: String(y.year),
    sub: y.sub,
    isNow: Boolean(y.isNow),
    leftStack: { slotId: `stack-kr-${y.year}`, title: `🇰🇷 ${y.year} 한국`, side: 'left', cards: y.left },
    rightStack: { slotId: `stack-jp-${y.year}`, title: `🇯🇵 ${y.year} 일본`, side: 'right', cards: y.right },
    monthRows
  };
});

// =========================================================================
// 2. APP STATE (CLICK YEAR -> EXPAND MONTHS + INFINITE SIDEWAYS MULTI-DEPTH)
// =========================================================================
const state = {
  panX: 0,
  panY: 0,
  scale: 0.80,
  activeSlotId: 'stack-jp-2026-m12',
  activeCatFilter: 'all',
  expandedMonthYears: new Set([2026]), // 2026 starts open in monthly view; click any year to toggle!
  stackIndex: {},
  lastPlayedSlotCard: {},
  savedSpurs: {},
  expandedIds: new Set(),
  dynamicBranches: {},
  dynamicOffsets: {},
  loadingBranchIds: new Set(),
  customBranches: {},
  playingCardId: null,
  isPlaying: false,
  mediaCache: {},
  hydratingIds: new Set(),
  modalTargetCard: null,
  modalTargetSide: 'right'
};

// DOM refs
const viewport = document.getElementById('viewport');
const world = document.getElementById('world');
const edgesLayer = document.getElementById('edgesLayer');
const edgeLabelsLayer = document.getElementById('edgeLabelsLayer');
const nodesLayer = document.getElementById('nodesLayer');
const jumpYearInput = document.getElementById('jumpYearInput');
const toastEl = document.getElementById('toast');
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
// 3. HELPERS & SFX
// =========================================================================
function findStackBySlotId(slotId) {
  for (const era of ERAS) {
    if (era.leftStack.slotId === slotId) return { era, stack: era.leftStack };
    if (era.rightStack.slotId === slotId) return { era, stack: era.rightStack };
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
    state.activeSlotId = era.rightStack.slotId;
    showToast(`${era.year}년 월별 타임라인을 접었어요.`);
  } else {
    state.expandedMonthYears.add(era.year);
    const firstRow = era.monthRows[0];
    if (firstRow) {
      state.activeSlotId = (firstRow.rightStack || firstRow.leftStack).slotId;
    }
    showToast(`📅 ${era.year}년 월별(${era.monthRows.length}개 월) 타임라인을 펼쳤어요!`);
  }
  renderWorld();
  renderFloatingStrip();
  const pos = eraYPositions.get(era.id);
  if (pos) smoothPanToWorldPoint(SPINE_X, pos.headerY + 120, Math.min(state.scale, 0.82));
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
      gain.gain.setValueAtTime(0.034, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.085);
      osc.connect(gain);
      gain.connect(sfxCtx.destination);
      osc.start(t);
      osc.stop(t + 0.085);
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

function getAllKnownVideoIds() {
  const ids = new Set();
  Object.values(state.mediaCache).forEach(m => { if (m && m.videoId) ids.add(m.videoId); });
  return Array.from(ids);
}

// =========================================================================
// 4. STATIC PRE-WARMED YOUTUBE DB + LIVE API FALLBACK + EMBEDDED MINI-PLAYER
// =========================================================================
let staticDb = { byCardId: {}, relatedByVideoId: {}, flatPool: [] };
let staticDbPromise = (async () => {
  try {
    const res = await fetch('./static_yt_db.json');
    if (res.ok) {
      const data = await res.json();
      staticDb.byCardId = data.byCardId || {};
      staticDb.relatedByVideoId = data.relatedByVideoId || {};
      // Build deduplicated flat pool of all 600+ real YouTube tracks for deep static traversal & search
      const seen = new Set();
      const pool = [];
      Object.values(staticDb.byCardId).forEach(entry => {
        (entry.candidates || []).forEach(c => {
          if (c.videoId && !seen.has(c.videoId)) {
            seen.add(c.videoId);
            pool.push({ ...c, edgeLabel: '연관 음악 추천', edgeClass: 'mint', genreHint: null });
          }
        });
      });
      Object.values(staticDb.relatedByVideoId).forEach(list => {
        (list || []).forEach(c => {
          if (c.videoId && !seen.has(c.videoId)) {
            seen.add(c.videoId);
            pool.push(c);
          }
        });
      });
      staticDb.flatPool = pool;
      // Hydrate state.mediaCache immediately so all 150 cards have instant MV thumbnails!
      Object.entries(staticDb.byCardId).forEach(([cid, m]) => {
        if (!state.mediaCache[cid]) state.mediaCache[cid] = m;
      });
      renderWorld();
      renderFloatingStrip();
    }
  } catch {}
})();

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
        if (ev.data === YT.PlayerState.PLAYING) {
          state.isPlaying = true;
          playerSourceBadge.textContent = 'YouTube 재생 중';
          startYtProgressLoop();
          updatePlayingUI();
        } else if (ev.data === YT.PlayerState.PAUSED) {
          state.isPlaying = false;
          playerSourceBadge.textContent = '일시정지';
          updatePlayingUI();
        } else if (ev.data === YT.PlayerState.ENDED) {
          state.isPlaying = false;
          playerSourceBadge.textContent = '재생 완료';
          updatePlayingUI();
        }
      },
      onError: () => {
        if (currentCandidateIndex + 1 < currentCardCandidates.length) {
          currentCandidateIndex++;
          const nextVid = currentCardCandidates[currentCandidateIndex];
          playerSourceBadge.textContent = `대체 영상 (${currentCandidateIndex + 1}/${currentCardCandidates.length})`;
          loadYouTubeVideo(nextVid);
        } else {
          state.isPlaying = false;
          playerSourceBadge.textContent = '임베드 제한 → 새 탭';
          updatePlayingUI();
        }
      }
    }
  });
};

function loadYouTubeVideo(item) {
  if (!item || !item.videoId) return;
  ytFloatPlayer.classList.remove('hidden-empty');
  ytFloatTitle.textContent = item.title || playerTitle.textContent;
  playerArt.src = item.thumbnail;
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
    if (!ytPlayer || typeof ytPlayer.getCurrentTime !== 'function' || !state.isPlaying) return;
    const cur = ytPlayer.getCurrentTime() || 0;
    const dur = ytPlayer.getDuration() || 0;
    if (dur > 0) {
      progressFill.style.width = `${Math.min(100, (cur / dur) * 100)}%`;
      timeCur.textContent = formatTime(cur);
      timeDur.textContent = formatTime(dur);
    }
  }, 400);
}

document.getElementById('btnYtSwap').addEventListener('click', () => {
  if (currentCardCandidates.length <= 1) { showToast('전환할 다른 후보 영상이 없어요.'); return; }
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

  // Static GitHub Pages fallback: search across all pre-warmed YouTube videos in staticDb.flatPool
  await staticDbPromise;
  const qLower = query.trim().toLowerCase();
  const tokens = qLower.split(/\s+/).filter(Boolean);
  if (!tokens.length || !staticDb.flatPool.length) return [];
  const scored = staticDb.flatPool
    .map(item => {
      const hay = `${item.title || ''} ${item.channel || ''}`.toLowerCase();
      let score = 0;
      tokens.forEach(tok => { if (hay.includes(tok)) score += 2; });
      if (hay.includes(qLower)) score += 4;
      return { item, score };
    })
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(x => x.item);
  return scored;
}

async function resolveCardMedia(card) {
  if (state.mediaCache[card.id] && state.mediaCache[card.id].videoId) return state.mediaCache[card.id];
  if (card.prefetchedMedia && card.prefetchedMedia.videoId) {
    state.mediaCache[card.id] = card.prefetchedMedia;
    return card.prefetchedMedia;
  }

  await staticDbPromise;
  if (staticDb.byCardId[card.id]?.videoId) {
    state.mediaCache[card.id] = staticDb.byCardId[card.id];
    return staticDb.byCardId[card.id];
  }

  const lsKey = 'md_yt_v3_' + card.id;
  try {
    const saved = localStorage.getItem(lsKey);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.videoId) {
        state.mediaCache[card.id] = parsed;
        return parsed;
      }
    }
  } catch {}

  if (state.hydratingIds.has(card.id)) return null;
  state.hydratingIds.add(card.id);
  try {
    const items = await searchYouTubeBackend(card.query, 6);
    const primary = items[0] || null;
    const media = {
      artwork: primary ? primary.thumbnail : null,
      duration: primary ? primary.duration : '',
      videoId: primary ? primary.videoId : null,
      channel: primary ? primary.channel : '',
      candidates: items
    };
    if (media.videoId) {
      state.mediaCache[card.id] = media;
      try { localStorage.setItem(lsKey, JSON.stringify(media)); } catch {}
    }
    return media;
  } finally {
    state.hydratingIds.delete(card.id);
  }
}

function getYouTubeUrl(card) {
  const cached = state.mediaCache[card.id];
  if (cached && cached.videoId) return `https://www.youtube.com/watch?v=${cached.videoId}`;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(card.query)}`;
}

// Lazy hydrate ONLY cards visible near the current camera viewport so 25 years load instantly!
let lazyHydrateTimer = null;
function scheduleHydrateVisibleCards() {
  clearTimeout(lazyHydrateTimer);
  lazyHydrateTimer = setTimeout(hydrateVisibleCards, 140);
}

function hydrateVisibleCards() {
  const vw = viewport.clientWidth;
  const vh = viewport.clientHeight;
  const pad = 420;

  renderedCardsMap.forEach((info, cardId) => {
    if (state.mediaCache[cardId]?.videoId || state.hydratingIds.has(cardId)) return;
    const sx = info.x * state.scale + state.panX;
    const sy = info.y * state.scale + state.panY;
    if (sx > -pad && sx < vw + pad && sy > -pad && sy < vh + pad) {
      resolveCardMedia(info.card).then((media) => {
        if (!media || !media.artwork) return;
        document.querySelectorAll(`[data-cover-id="${cardId}"]`).forEach(img => {
          img.src = media.artwork;
          img.style.opacity = '1';
        });
        document.querySelectorAll(`[data-dur-id="${cardId}"]`).forEach(el => {
          if (media.duration) { el.textContent = media.duration; el.style.display = 'block'; }
        });
      });
    }
  });
}

// =========================================================================
// 5. INFINITE SIDEWAYS MULTI-DEPTH BRANCHING (1단계 -> 2단계 -> 3단계 -> 4단계 ... ∞)
// =========================================================================
function getAllBranches(card) {
  return [
    ...(card.branches || []),
    ...(state.dynamicBranches[card.id] || []),
    ...(state.customBranches[card.id] || [])
  ];
}

function mapHintToSubCategory(hint, fallback) {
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

  const media = await resolveCardMedia(card);
  if (!media || !media.videoId) {
    state.loadingBranchIds.delete(card.id);
    renderWorld();
    showToast('다음 단계 카드를 펼치려면 http://localhost:8765 에서 열어주세요!');
    return;
  }

  const prevOffset = state.dynamicOffsets[card.id] || 0;
  const offset = reroll ? prevOffset + 3 : prevOffset;
  state.dynamicOffsets[card.id] = offset;

  const excludeIds = getAllKnownVideoIds().filter(id => id !== media.videoId);
  const excludeSet = new Set([media.videoId, ...excludeIds]);
  const exclude = excludeIds.slice(0, 60).join(',');
  const url = `./api/yt-related?v=${encodeURIComponent(media.videoId)}&artist=${encodeURIComponent(card.artist)}&title=${encodeURIComponent(card.title)}&channel=${encodeURIComponent(media.channel || '')}&exclude=${encodeURIComponent(exclude)}&count=3&offset=${offset}`;

  let items = [];
  try {
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      items = Array.isArray(data.items) ? data.items : [];
    }
  } catch {}

  // Static GitHub Pages fallback: traverse pre-warmed real YouTube related graph + curated pool!
  if (!items.length) {
    await staticDbPromise;
    const direct = (staticDb.relatedByVideoId[media.videoId] || []).filter(x => !excludeSet.has(x.videoId));
    if (direct.length >= 2) {
      for (let i = 0; i < direct.length && items.length < 3; i++) {
        items.push(direct[(offset + i) % direct.length]);
      }
    } else {
      // Deep-depth traversal (depth 3, 4, 5 ...): match same artist/channel/keywords in flatPool!
      const artistKey = (card.artist || '').split('(')[0].trim().toLowerCase();
      const chanKey = (media.channel || '').replace(/\s*-\s*topic/i, '').trim().toLowerCase();
      const isJp = card.country === 'JP' || /[ぁ-んァ-ヶ一-龯]/.test(card.title + card.artist);
      const candidates = staticDb.flatPool.filter(x => !excludeSet.has(x.videoId));

      const ranked = candidates
        .map(x => {
          const hay = `${x.title || ''} ${x.channel || ''}`.toLowerCase();
          let s = Math.random() * 1.5;
          if (artistKey.length >= 2 && hay.includes(artistKey)) s += 10;
          if (chanKey.length >= 2 && hay.includes(chanKey)) s += 8;
          const xIsJp = /[ぁ-んァ-ヶ一-龯]/.test(x.title || '');
          if (xIsJp === isJp) s += 3;
          if (x.genreHint && mapHintToSubCategory(x.genreHint, '') === card.genreGroup) s += 4;
          return { x, s };
        })
        .sort((a, b) => b.s - a.s);

      for (let i = 0; i < ranked.length && items.length < 3; i++) {
        const picked = ranked[(offset + i) % ranked.length].x;
        if (!items.some(y => y.videoId === picked.videoId)) items.push(picked);
      }
    }
  }

  state.loadingBranchIds.delete(card.id);

  if (!items.length) {
    renderWorld();
    showToast('더 이상 새로운 파생 곡이 없어요. [+ 검색]으로 직접 가지를 이어보세요!');
    return;
  }

  const nextDepth = depth + 1;
  state.dynamicBranches[card.id] = items.map((it) => {
    const subGenre = mapHintToSubCategory(it.genreHint, card.genreGroup);
    const cid = `d${nextDepth}-${it.videoId}`;
    const childCard = {
      id: cid,
      title: it.title,
      artist: it.channel || 'YouTube',
      year: `${nextDepth}단계`,
      genreGroup: subGenre,
      note: it.duration ? `클릭하면 ${nextDepth + 1}단계 카드가 옆으로 촤르륵! · ${it.duration}` : `클릭하면 ${nextDepth + 1}단계로 계속 확장`,
      query: `${it.title} ${it.channel || ''}`.trim(),
      country: card.country || 'JP',
      prefetchedMedia: {
        artwork: it.thumbnail,
        duration: it.duration || '',
        videoId: it.videoId,
        channel: it.channel || '',
        candidates: [it]
      },
      branches: []
    };
    state.mediaCache[cid] = childCard.prefetchedMedia;
    return {
      edgeLabel: it.edgeLabel || `${nextDepth}단계 파생`,
      edgeClass: it.edgeClass || 'mint',
      card: childCard
    };
  });

  state.expandedIds.add(card.id);
  playCascadeSfx([500, 640, 790]);
  renderWorld(card.id);

  // Smoothly pan sideways to showcase the newly spawned next-depth column!
  const info = renderedCardsMap.get(card.id);
  if (info) {
    const shiftX = side === 'right' ? 270 : -270;
    smoothPanToWorldPoint(info.x + 148 + shiftX, info.y + 85);
  }
  showToast(`🌿 ${nextDepth}단계 파생 카드 ${items.length}장이 옆으로 펼쳐졌어요! (계속 눌러 무한 확장)`);
}

// =========================================================================
// 6. CORE CLICK HANDLER: PLAY + SIDEWAYS CASCADE + SUB-CATEGORY SEPARATE SPUR
// =========================================================================
async function activateCardAndCascade(card, { slotId = null, side = 'right', depth = 1, autoPan = true } = {}) {
  if (slotId) {
    state.activeSlotId = slotId;
    const prev = state.lastPlayedSlotCard[slotId];

    // Different sub-category on same year -> detach old sub-category as separate dashed spur!
    if (prev && prev.id !== card.id && prev.genreGroup !== card.genreGroup && state.expandedIds.has(prev.id)) {
      if (!state.savedSpurs[slotId]) state.savedSpurs[slotId] = [];
      if (!state.savedSpurs[slotId].some(s => s.rootCard.id === prev.id)) {
        state.savedSpurs[slotId].push({
          spurId: 'spur-' + prev.id + '-' + Date.now(),
          genreGroup: prev.genreGroup,
          rootCard: prev
        });
        const prevG = (GENRE_META[prev.genreGroup] || GENRE_META.reiwapop).label;
        const newG = (GENRE_META[card.genreGroup] || GENRE_META.reiwapop).label;
        showToast(`${prevG} 흐름은 별도 가지로 남기고, ${newG} 파생을 펼쳤어요!`);
      }
    }
    state.lastPlayedSlotCard[slotId] = card;
  }

  playAudioForCard(card);
  renderFloatingStrip();

  const existing = getAllBranches(card);
  if (existing.length > 0) {
    state.expandedIds.add(card.id);
    playCascadeSfx([460, 580, 720]);
    renderWorld(card.id);
    if (autoPan) {
      const info = renderedCardsMap.get(card.id);
      if (info) {
        const shiftX = side === 'right' ? 240 : -240;
        smoothPanToWorldPoint(info.x + 148 + shiftX, info.y + 85);
      }
    }
  } else {
    // No preset children yet -> ALWAYS sprout the next sideways column (2단계 -> 3단계 -> 4단계 -> ∞)!
    renderWorld();
    await sproutNextDepthCards(card, side, depth, false);
  }
}

async function playAudioForCard(card) {
  if (state.playingCardId === card.id && state.isPlaying) return;

  state.playingCardId = card.id;
  state.isPlaying = false;
  playerTitle.textContent = card.title;
  playerArtist.textContent = `${card.artist} · ${card.year}`;
  playerYtLink.href = getYouTubeUrl(card);
  playerSourceBadge.textContent = '유튜브 불러오는 중...';
  progressFill.style.width = '0%';
  timeCur.textContent = '0:00';
  timeDur.textContent = '--:--';
  updatePlayingUI();

  const media = await resolveCardMedia(card);
  if (media && media.artwork) {
    playerArt.src = media.artwork;
    document.querySelectorAll(`[data-cover-id="${card.id}"]`).forEach(img => { img.src = media.artwork; img.style.opacity = '1'; });
    document.querySelectorAll(`[data-dur-id="${card.id}"]`).forEach(el => { if (media.duration) { el.textContent = media.duration; el.style.display = 'block'; } });
  }

  if (state.playingCardId !== card.id) return;

  if (media && media.candidates && media.candidates.length > 0) {
    currentCardCandidates = media.candidates;
    currentCandidateIndex = 0;
    loadYouTubeVideo(currentCardCandidates[0]);
  } else {
    playerSourceBadge.textContent = 'localhost:8765 필요';
  }
  updatePlayingUI();
}

function updatePlayingUI() {
  ctrlPlayBtn.textContent = state.isPlaying ? '❚❚' : '▶';
  document.querySelectorAll('.music-card').forEach(el => {
    const cid = el.dataset.cardId;
    const isThis = cid === state.playingCardId && state.isPlaying;
    el.classList.toggle('is-playing', isThis);
    const slot = el.closest('.card-slot');
    if (slot) slot.classList.toggle('playing-slot', cid === state.playingCardId);
    const pc = el.querySelector('.play-circle');
    if (pc) pc.innerHTML = isThis ? '<div class="eq-bars"><span></span><span></span><span></span></div>' : '▶';
  });
}

ctrlPlayBtn.addEventListener('click', () => {
  if (!state.playingCardId) {
    const found = findStackBySlotId(state.activeSlotId);
    if (found) activateCardAndCascade(found.stack.cards[state.stackIndex[state.activeSlotId] || 0], { slotId: state.activeSlotId, side: found.stack.side, depth: 1 });
    return;
  }
  if (ytPlayer && typeof ytPlayer.pauseVideo === 'function') {
    if (state.isPlaying) { ytPlayer.pauseVideo(); state.isPlaying = false; }
    else { ytPlayer.playVideo(); state.isPlaying = true; }
    updatePlayingUI();
  }
});

progressBar.addEventListener('click', (e) => {
  if (!ytPlayer || typeof ytPlayer.getDuration !== 'function') return;
  const dur = ytPlayer.getDuration();
  if (!dur) return;
  const rect = progressBar.getBoundingClientRect();
  ytPlayer.seekTo(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)) * dur, true);
});

// =========================================================================
// 7. FLOATING BOTTOM TRACK STRIP + TIGHT SUB-CATEGORY FILTER PILLS
// =========================================================================
let stripScrollSettleTimer = null;
let suppressStripScrollEvent = false;

function getFilteredCardsForStack(stack) {
  if (state.activeCatFilter === 'all') return stack.cards.map((card, realIdx) => ({ card, realIdx }));
  const filtered = stack.cards.map((card, realIdx) => ({ card, realIdx })).filter(x => x.card.genreGroup === state.activeCatFilter);
  return filtered.length ? filtered : stack.cards.map((card, realIdx) => ({ card, realIdx }));
}

function renderFloatingStrip() {
  const found = findStackBySlotId(state.activeSlotId);
  if (!found) return;
  const { stack } = found;
  const curRealIdx = state.stackIndex[stack.slotId] || 0;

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
    const cached = state.mediaCache[card.id];
    const item = document.createElement('div');
    item.className = `mini-track-card genre-${card.genreGroup}${realIdx === curRealIdx ? ' selected' : ''}`;
    item.dataset.realIdx = realIdx;
    item.innerHTML = `
      <div class="mini-track-thumb">
        ♪
        <img data-cover-id="${card.id}" src="${cached && cached.artwork ? cached.artwork : ''}" style="opacity:${cached && cached.artwork ? 1 : 0};" alt="" />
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

    if (!cached) {
      resolveCardMedia(card).then(m => {
        if (m && m.artwork) {
          document.querySelectorAll(`[data-cover-id="${card.id}"]`).forEach(img => {
            img.src = m.artwork;
            img.style.opacity = '1';
          });
          document.querySelectorAll(`[data-dur-id="${card.id}"]`).forEach(el => {
            if (m.duration) { el.textContent = m.duration; el.style.display = 'block'; }
          });
        }
      });
    }
  });

  const selEl = trackStrip.children[posInVisible];
  if (selEl) {
    suppressStripScrollEvent = true;
    const targetLeft = selEl.offsetLeft - trackStrip.clientWidth / 2 + selEl.clientWidth / 2;
    trackStrip.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    setTimeout(() => { suppressStripScrollEvent = false; }, 380);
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
// 8. DYNAMIC NON-OVERLAPPING RENDER ENGINE (TOP = 2025 -> BOTTOM = 1984)
// =========================================================================
const CARD_W = 296;
const CARD_H = 176;
const GAP_X = 196;
const OFFSET_FROM_SPINE = 158;

function measureSubtreeHeight(card, visited = new Set()) {
  if (visited.has(card.id)) return 206;
  visited.add(card.id);
  if (!state.expandedIds.has(card.id)) return 206;
  const branches = getAllBranches(card);
  if (!branches.length) return 206;
  let total = 0;
  branches.forEach((b, idx) => {
    total += measureSubtreeHeight(b.card, visited);
    if (idx > 0) total += 24;
  });
  return Math.max(206, total);
}

function measureSlotTotalHeight(stack) {
  const curIdx = state.stackIndex[stack.slotId] || 0;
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

  let cursorY = 250;
  ERAS.forEach((era) => {
    const isMonthsOpen = state.expandedMonthYears.has(era.year);
    if (!isMonthsOpen) {
      const leftH = measureSlotTotalHeight(era.leftStack);
      const rightH = measureSlotTotalHeight(era.rightStack);
      const bandH = Math.max(240, leftH, rightH);
      const centerY = cursorY + bandH / 2;
      eraYPositions.set(era.id, { centerY, headerY: centerY, topY: cursorY, bandH, isMonthsOpen: false, monthLayouts: [] });
      cursorY += bandH + 86;
    } else {
      // Expanded monthly accordion layout!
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

  // Auto-size canvas height so all years + expanded months fit comfortably
  world.style.height = `${Math.max(10000, cursorY + 500)}px`;

  // Headers
  const hKR = document.createElement('div');
  hKR.className = 'column-header kr';
  hKR.style.left = `${SPINE_X - 455}px`;
  hKR.style.top = '138px';
  hKR.textContent = '🇰🇷 한국 · 클릭할수록 왼쪽으로 무한 단계 확장';
  nodesLayer.appendChild(hKR);

  const hCenter = document.createElement('div');
  hCenter.className = 'column-header center';
  hCenter.style.left = `${SPINE_X}px`;
  hCenter.style.top = '138px';
  hCenter.textContent = '2026.12 ↓ 1984';
  nodesLayer.appendChild(hCenter);

  const hJP = document.createElement('div');
  hJP.className = 'column-header jp';
  hJP.style.left = `${SPINE_X + 158}px`;
  hJP.style.top = '138px';
  hJP.textContent = '🇯🇵 일본 · 클릭할수록 오른쪽으로 무한 단계 확장';
  nodesLayer.appendChild(hJP);

  const firstLayout = eraYPositions.get(ERAS[0].id);
  const lastLayout = eraYPositions.get(ERAS[ERAS.length - 1].id);
  const firstY = firstLayout.headerY - 78;
  const lastY = (lastLayout.isMonthsOpen && lastLayout.monthLayouts.length
    ? lastLayout.monthLayouts[lastLayout.monthLayouts.length - 1].centerY
    : lastLayout.centerY) + 115;

  edgesLayer.appendChild(createSvgEl('line', { x1: SPINE_X, y1: firstY, x2: SPINE_X, y2: lastY, class: 'spine-line' }));
  edgesLayer.appendChild(createSvgEl('circle', { cx: SPINE_X, cy: firstY, r: 7, fill: 'var(--kr)', stroke: 'var(--kr)', 'stroke-width': 2 }));
  edgesLayer.appendChild(createSvgEl('circle', { cx: SPINE_X, cy: lastY, r: 7, fill: 'var(--bg)', stroke: 'var(--spine)', 'stroke-width': 3 }));

  ERAS.forEach((era) => {
    const layout = eraYPositions.get(era.id);
    const isMonthsOpen = layout.isMonthsOpen;

    // Clickable Year Node (click to toggle Monthly sub-nodes!)
    const spineNode = document.createElement('div');
    spineNode.className = `spine-node${era.isNow ? ' now-node' : ''}${isMonthsOpen ? ' months-open' : ''}`;
    spineNode.id = era.id;
    spineNode.style.left = `${SPINE_X}px`;
    spineNode.style.top = `${layout.headerY}px`;
    spineNode.title = isMonthsOpen ? '클릭해서 월별 접기' : '클릭해서 월 단위로 펼치기';
    spineNode.innerHTML = `
      <div class="spine-dot"></div>
      <div class="spine-year-tag">
        <div class="spine-year">${era.label}</div>
        <div class="spine-era-sub">${era.sub}</div>
        <div class="month-toggle-chip">${isMonthsOpen ? `▴ 월별 접기` : `▾ 월별 (${era.monthRows.length}개월)`}</div>
      </div>
    `;
    spineNode.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleYearMonths(era);
    });
    nodesLayer.appendChild(spineNode);

    if (!isMonthsOpen) {
      renderSideSlotWithSpurs(era.leftStack, layout.centerY, cascadeOriginId);
      renderSideSlotWithSpurs(era.rightStack, layout.centerY, cascadeOriginId);
    } else {
      layout.monthLayouts.forEach(({ mr, centerY }) => {
        const mNode = document.createElement('div');
        mNode.className = 'spine-month-node';
        mNode.style.left = `${SPINE_X}px`;
        mNode.style.top = `${centerY}px`;
        mNode.innerHTML = `
          <div class="spine-month-dot"></div>
          <div class="spine-month-pill">${mr.label}</div>
        `;
        nodesLayer.appendChild(mNode);

        if (mr.leftStack) renderSideSlotWithSpurs(mr.leftStack, centerY, cascadeOriginId);
        if (mr.rightStack) renderSideSlotWithSpurs(mr.rightStack, centerY, cascadeOriginId);
      });
    }
  });

  updatePlayingUI();
  scheduleHydrateVisibleCards();
}

function renderSideSlotWithSpurs(stack, eraCenterY, cascadeOriginId) {
  const side = stack.side;
  const dir = side === 'right' ? 1 : -1;
  const baseX = side === 'right' ? SPINE_X + OFFSET_FROM_SPINE : SPINE_X - OFFSET_FROM_SPINE - CARD_W;
  const spurs = state.savedSpurs[stack.slotId] || [];
  const curIdx = state.stackIndex[stack.slotId] || 0;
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

    edgesLayer.appendChild(createSvgEl('path', {
      d: `M ${sx} ${sy} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${ex} ${ey}`,
      class: 'drift-curve saved-spur'
    }));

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

    renderedCardsMap.set(spur.rootCard.id, { x: spurX, y: sY, width: CARD_W, height: CARD_H, side, card: spur.rootCard });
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

  renderedCardsMap.set(card.id, { x, y, width: CARD_W, height: CARD_H, side: stack.side, card });
  if (state.expandedIds.has(card.id)) {
    renderChildBranches(card, x, y, stack.side, 2, cascadeOriginId, new Set([card.id]));
  }
}

function renderChildBranches(parentCard, px, py, side, depth, cascadeOriginId, visited = new Set()) {
  const branches = getAllBranches(parentCard).filter(b => !visited.has(b.card.id));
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
      class: `drift-curve${isNew ? ' animate-draw' : ''}${state.playingCardId === branch.card.id ? ' active-path' : ''}`
    });
    if (isNew) curve.style.animationDelay = `${i * 80}ms`;
    edgesLayer.appendChild(curve);

    const midX = 0.125 * startX + 0.375 * c1x + 0.375 * c2x + 0.125 * endX;
    const midY = 0.125 * startY + 0.375 * c1y + 0.375 * c2y + 0.125 * endY;
    const lbl = document.createElement('div');
    lbl.className = `edge-label ${branch.edgeClass || ''}`;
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

    renderedCardsMap.set(branch.card.id, { x: cx, y: cy, width: CARD_W, height: CARD_H, side, card: branch.card });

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
  const artSrc = cached && cached.artwork ? cached.artwork : '';
  const branches = getAllBranches(card);
  const isExpanded = state.expandedIds.has(card.id);
  const isLoading = state.loadingBranchIds.has(card.id);
  const hasDynamic = Boolean(state.dynamicBranches[card.id]?.length);

  let statusHtml = '';
  if (isLoading) {
    statusHtml = `<span class="fan-status-pill loading">⏳ ${depth + 1}단계 펼치는중</span>`;
  } else if (isExpanded && branches.length > 0) {
    statusHtml = `<span class="fan-status-pill open">✨ ${depth + 1}단계 열림</span>`;
  } else {
    statusHtml = `<span class="fan-status-pill inf" title="클릭하면 옆으로 ${depth + 1}단계 파생 카드 3장이 촤르륵 열립니다">→ ${depth + 1}단계 펼치기</span>`;
  }

  const dateLabel = card.month && typeof card.year === 'number'
    ? `${card.year}.${String(card.month).padStart(2, '0')}`
    : card.year;

  el.innerHTML = `
    <div class="card-top-row">
      <span class="sticker-tag ${g.colorClass}">${g.label}</span>
      <span class="year-pill">${dateLabel}</span>
    </div>
    <div class="card-body">
      <div class="cover-wrap">
        <div class="cover-fallback">♪</div>
        <img data-cover-id="${card.id}" src="${artSrc}" alt="" style="opacity:${artSrc ? 1 : 0};" />
        <span class="cover-dur" data-dur-id="${card.id}" style="display:${cached && cached.duration ? 'block' : 'none'};">${cached && cached.duration ? cached.duration : ''}</span>
        <div class="play-overlay"><div class="play-circle">▶</div></div>
      </div>
      <div class="track-meta">
        <div class="track-title" title="${card.title}">${card.title}</div>
        <div class="track-artist" title="${card.artist}">${card.artist}</div>
        <div class="track-note">${card.note || ''}</div>
      </div>
    </div>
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
    if (e.target.closest('a, .btn-add-custom, .btn-reroll')) return;
    e.stopPropagation();
    activateCardAndCascade(card, { slotId, side, depth, autoPan: true });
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
// 9. INFINITE CANVAS PAN & ZOOM + TOP BAR YEAR JUMP
// =========================================================================
function applyTransform(smooth = false) {
  world.style.transition = smooth ? 'transform 0.52s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
  world.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.scale})`;
  scheduleHydrateVisibleCards();
}

function smoothPanToWorldPoint(wx, wy, targetScale = state.scale) {
  state.scale = targetScale;
  const vw = viewport.clientWidth;
  const topSafe = 66;
  const bottomSafe = 192;
  const usableH = viewport.clientHeight - topSafe - bottomSafe;
  state.panX = vw / 2 - wx * state.scale;
  state.panY = topSafe + usableH / 2 - wy * state.scale;
  applyTransform(true);
}

let isDragging = false, dragStartX = 0, dragStartY = 0, panStartX = 0, panStartY = 0;

viewport.addEventListener('pointerdown', (e) => {
  if (e.target.closest('.music-card, .stack-under, .spine-node, .saved-badge')) return;
  isDragging = true;
  viewport.classList.add('panning');
  dragStartX = e.clientX; dragStartY = e.clientY;
  panStartX = state.panX; panStartY = state.panY;
  viewport.setPointerCapture(e.pointerId);
});

viewport.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  state.panX = panStartX + (e.clientX - dragStartX);
  state.panY = panStartY + (e.clientY - dragStartY);
  applyTransform(false);
});

viewport.addEventListener('pointerup', () => { isDragging = false; viewport.classList.remove('panning'); });

viewport.addEventListener('wheel', (e) => {
  e.preventDefault();
  if (e.ctrlKey || e.metaKey) {
    zoomAt(e.clientX, e.clientY, state.scale * (e.deltaY > 0 ? 0.92 : 1.08));
  } else {
    state.panX -= e.deltaX * 0.95;
    state.panY -= e.deltaY * 0.95;
    applyTransform(false);
  }
}, { passive: false });

function zoomAt(sx, sy, newScale) {
  const clamped = Math.max(0.35, Math.min(1.45, newScale));
  const wx = (sx - state.panX) / state.scale;
  const wy = (sy - state.panY) / state.scale;
  state.scale = clamped;
  state.panX = sx - wx * state.scale;
  state.panY = sy - wy * state.scale;
  applyTransform(false);
}

document.getElementById('btnZoomIn').addEventListener('click', () => zoomAt(viewport.clientWidth / 2, viewport.clientHeight / 2, state.scale * 1.14));
document.getElementById('btnZoomOut').addEventListener('click', () => zoomAt(viewport.clientWidth / 2, viewport.clientHeight / 2, state.scale * 0.87));
document.getElementById('btnCenter').addEventListener('click', () => {
  const pos = eraYPositions.get('y-2026');
  if (pos) smoothPanToWorldPoint(SPINE_X, pos.headerY + 120, 0.80);
});

function jumpToEraById(eraId) {
  const era = ERAS.find(e => e.id === eraId);
  if (!era) return;
  document.querySelectorAll('.era-btn').forEach(b => b.classList.toggle('active', b.dataset.era === eraId));
  if (state.expandedMonthYears.has(era.year) && era.monthRows[0]) {
    state.activeSlotId = (era.monthRows[0].rightStack || era.monthRows[0].leftStack).slotId;
  } else {
    state.activeSlotId = era.rightStack.slotId;
  }
  state.activeCatFilter = 'all';
  renderFloatingStrip();
  const pos = eraYPositions.get(era.id);
  if (pos) smoothPanToWorldPoint(SPINE_X, pos.headerY + (pos.isMonthsOpen ? 120 : 0), 0.82);
}

document.querySelectorAll('.era-btn').forEach(btn => {
  btn.addEventListener('click', () => jumpToEraById(btn.dataset.era));
});

jumpYearInput.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  const y = parseInt(jumpYearInput.value, 10);
  if (Number.isNaN(y)) return;
  let closest = ERAS[0];
  ERAS.forEach(era => {
    if (Math.abs(era.year - y) < Math.abs(closest.year - y)) closest = era;
  });
  jumpToEraById(closest.id);
  showToast(`${closest.year}년 타임라인으로 이동했어요!`);
});

document.getElementById('btnResetAll').addEventListener('click', () => {
  state.expandedIds.clear();
  state.savedSpurs = {};
  state.lastPlayedSlotCard = {};
  state.dynamicBranches = {};
  state.expandedMonthYears = new Set([2026]);
  renderWorld();
  renderFloatingStrip();
  const pos = eraYPositions.get('y-2026');
  if (pos) smoothPanToWorldPoint(SPINE_X, pos.headerY + 120, 0.80);
  showToast('모든 가지를 접고 2026년 12월(현재)로 돌아왔어요.');
});

const btnThemeToggle = document.getElementById('btnThemeToggle');
btnThemeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  btnThemeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

// =========================================================================
// 10. LIVE YOUTUBE SEARCH MODAL
// =========================================================================
function openSearchModal(parentCard, side) {
  state.modalTargetCard = parentCard;
  state.modalTargetSide = side;
  modalTitle.textContent = `🌿 "${parentCard.title}" 옆에 새 카드 붙이기`;
  searchModal.classList.add('open');
  customSearchInput.value = '';
  customSearchInput.focus();
  searchResults.innerHTML = `<div style="font-size:12px;color:var(--ink-sub);padding:10px 4px;">
    원하는 곡을 검색해 붙이면, 그 카드를 눌러 또 다음 단계로 무한 확장할 수 있어요!
  </div>`;
}
function closeSearchModal() { searchModal.classList.remove('open'); }
document.getElementById('btnCloseModal').addEventListener('click', closeSearchModal);
searchModal.addEventListener('click', (e) => { if (e.target === searchModal) closeSearchModal(); });

async function runCustomSearch() {
  const q = customSearchInput.value.trim();
  if (!q) return;
  searchResults.innerHTML = '<div style="font-size:12px;color:var(--ink-sub);padding:12px;">유튜브 검색 중...</div>';
  const items = await searchYouTubeBackend(q, 8);
  if (!items.length) {
    searchResults.innerHTML = '<div style="font-size:12px;color:var(--ink-sub);padding:12px;">검색 결과가 없어요.</div>';
    return;
  }
  searchResults.innerHTML = '';
  items.forEach(item => {
    const row = document.createElement('div');
    row.className = 'search-item';
    row.innerHTML = `
      <img src="${item.thumbnail}" style="width:68px;height:42px;border-radius:8px;object-fit:cover;" alt="" />
      <div style="flex:1;min-width:0;">
        <div style="font-size:12.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${item.title || q}</div>
        <div style="font-size:11px;color:var(--ink-sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${item.channel || 'YouTube'} ${item.duration ? '· ' + item.duration : ''}</div>
      </div>
      <span class="sticker-tag mint">+ 붙이기</span>
    `;
    row.addEventListener('click', () => {
      const parent = state.modalTargetCard;
      if (!parent) return;
      const newCard = {
        id: 'custom-yt-' + item.videoId + '-' + Date.now(),
        title: item.title || q,
        artist: item.channel || 'YouTube',
        year: '직접추가',
        genreGroup: parent.genreGroup || 'reiwapop',
        note: '클릭하면 옆으로 다음 단계 카드가 계속 펼쳐집니다',
        query: q,
        country: parent.country || 'KR',
        prefetchedMedia: { artwork: item.thumbnail, duration: item.duration || '', videoId: item.videoId, channel: item.channel || '', candidates: [item] },
        branches: []
      };
      state.mediaCache[newCard.id] = newCard.prefetchedMedia;
      if (!state.customBranches[parent.id]) state.customBranches[parent.id] = [];
      state.customBranches[parent.id].push({ edgeLabel: '직접 이은 곡', edgeClass: 'mint', card: newCard });
      state.expandedIds.add(parent.id);
      renderWorld(parent.id);
      playAudioForCard(newCard);
      closeSearchModal();
      showToast(`▶ "${newCard.title}" 붙였어요! 클릭하면 다음 단계로 계속 이어집니다.`);
    });
    searchResults.appendChild(row);
  });
}

document.getElementById('btnRunSearch').addEventListener('click', runCustomSearch);
customSearchInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') runCustomSearch(); });

// =========================================================================
// 11. BOOTSTRAP: START AT 2026.12 (MONTHLY EXPANDED) WITH FIRST BRANCH READY!
// =========================================================================
state.expandedIds.add('jp26-kenshi-iris');
state.lastPlayedSlotCard['stack-jp-2026-m12'] = ERAS[0].monthRows[0].rightStack.cards[0];

renderWorld();
renderFloatingStrip();

requestAnimationFrame(() => {
  const pos = eraYPositions.get('y-2026');
  const vw = viewport.clientWidth;
  state.scale = vw < 1200 ? 0.68 : 0.78;
  if (pos) smoothPanToWorldPoint(SPINE_X + 170, pos.headerY + 185, state.scale);
});
