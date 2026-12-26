/* ===== 🎙️ 윤·봄 영어 스피킹 — 아지트 전용 코너 (2026-12-26 · agit-v71) =====
   - 화면: 아지트 맵 말풍선(.b-speak) → view-speak (#spkBody)
   - 구성: 상단 오늘의 학습(문법 2·어휘 5 · 접기/펼치기 · 접으면 sticky)
           + 알약 서브 탭 3개(🏠 홈/도장 · 💬 피드백 & 칭찬 · 📅 학습 캘린더)
   - 읽기 전용: 새 잎 경로 englishSpeaking/{k1|k2} 만 읽는다. 이 파일에는 어떤 저장(write)도 없다.
     (통화가 끝나면 하핑이 DB에 sessions·totalCalls·nextTopic·nextMission·lastQuestion·todayGrammar·todayVocab 을 채워 넣고, 앱은 그걸 그대로 보여 준다)
   - 저장 구조:
     englishSpeaking/{k1|k2} = {
       totalCalls: 0, nextTopic: '...', nextMission: '...', lastQuestion: '...',
       todayGrammar: [ { point:'...', ex:'...' } ], todayVocab: [ { w:'...', m:'...', ex:'...' } ],   (없으면 기본 로테이션)
       sessions: [ { no:1, date:'2026-12-27', durationMin:5, topic:'...', summary:'...', good:['...'],
                     polish:[{said:'...', better:'...'}], memo:'...', reviewQuestion:'...' } ]
     }
   - 색은 theme.css 의 --kid-* 토큰만 쓴다 → 윤(k1) 민트 / 봄(k2) 코랄피치 자동 전환 */
'use strict';
(function () {
  var GOAL = 10;   /* 10회 도장 목표 */
  var CALL_LINK = 'pickle://call';
  var WD = ['일', '월', '화', '수', '목', '금', '토'];

  /* 아이별 프로필 · 기본 추천 주제/미션 (은혜님이 직접 전달) */
  var PROFILE = {
    k1: {
      name: '하윤', av: 'av-yun.jpg', grade: '초5 → 초6', level: '🎧 듣기 5학년 수준',
      topic: 'My Winter Break & Favorite Food',
      mission: '완전한 문장으로 2문장 이상 이어서 답하기',
      interests: ['🎬 좋아하는 만화', '🎤 좋아하는 아이돌', '🍕 좋아하는 음식']
    },
    k2: {
      name: '하봄', av: 'av-bom.jpg', grade: '초2 → 초3', level: '🔤 파닉스 복습 중',
      topic: 'Hello, Colors & Favorite Animal',
      mission: '파닉스 끝소리 또박또박 읽고 한 문장으로 말하기',
      interests: ['🌈 좋아하는 색', '🐶 좋아하는 동물', '🎬 좋아하는 만화']
    }
  };

  /* ---------- 오늘의 학습 기본 콘텐츠 (날짜 + 회차 로테이션 · DB todayGrammar/todayVocab 이 있으면 그걸 우선) ---------- */
  var LEARN = {
    k1: [
      { g: [{ p: 'because — 이유 말하기', e: 'I like winter because I can play in the snow.' },
            { p: 'I like + 동사-ing', e: 'I like making snowmen with my sister.' }],
        v: [{ w: 'favorite', m: '가장 좋아하는', e: 'My favorite food is pizza.' },
            { w: 'delicious', m: '맛있는', e: 'This soup is very delicious.' },
            { w: 'usually', m: '보통', e: 'I usually read books at night.' },
            { w: 'snow', m: '눈', e: "Let's play in the snow together." },
            { w: 'vacation', m: '방학', e: 'I have many plans for winter vacation.' }] },
      { g: [{ p: '빈도부사 always / usually / sometimes', e: 'I always watch my favorite cartoon on Sunday.' },
            { p: '과거형 went (go의 과거)', e: 'I went to the bookstore yesterday.' }],
        v: [{ w: 'cartoon', m: '만화', e: 'My favorite cartoon is really funny.' },
            { w: 'character', m: '등장인물', e: 'My favorite character is very brave.' },
            { w: 'idol', m: '아이돌', e: 'I want to be a singer like my favorite idol.' },
            { w: 'dance', m: '춤을 추다', e: 'We practice dance together after school.' },
            { w: 'popular', m: '인기 있는', e: 'This song is very popular now.' }] },
      { g: [{ p: 'It is + 형용사 + to ~', e: 'It is fun to ride a bike in the park.' },
            { p: 'would like to ~하고 싶다', e: 'I would like to have a pet rabbit.' }],
        v: [{ w: 'rabbit', m: '토끼', e: 'The rabbit has long ears.' },
            { w: 'pet', m: '반려동물', e: 'My pet is a small dog.' },
            { w: 'hobby', m: '취미', e: 'My hobby is drawing comics.' },
            { w: 'borrow', m: '빌리다', e: 'I borrow two books from the library.' },
            { w: 'brave', m: '용감한', e: 'The little hamster is very brave.' }] },
      { g: [{ p: 'be going to ~할 예정이다', e: 'I am going to visit my grandma this weekend.' },
            { p: '비교급 -er than ~보다 더', e: 'Winter is colder than fall.' }],
        v: [{ w: 'weekend', m: '주말', e: 'I play board games on the weekend.' },
            { w: 'grandma', m: '할머니', e: 'I am going to visit my grandma.' },
            { w: 'colder', m: '더 추운', e: 'Today is colder than yesterday.' },
            { w: 'skating', m: '스케이트 타기', e: 'I want to try ice skating.' },
            { w: 'together', m: '함께', e: "Let's make a snowman together." }] },
      { g: [{ p: '현재진행형 be + -ing', e: 'My friend is reading a comic book now.' },
            { p: 'What do you want to ~?', e: 'What do you want to be when you grow up?' }],
        v: [{ w: 'friend', m: '친구', e: 'My best friend sits next to me.' },
            { w: 'library', m: '도서관', e: 'We read books in the library.' },
            { w: 'practice', m: '연습하다', e: 'I practice the piano every day.' },
            { w: 'future', m: '미래', e: 'I think about my future dream.' },
            { w: 'kind', m: '친절한', e: 'My teacher is very kind.' }] }
    ],
    k2: [
      { g: [{ p: 'It is ~ — 이것은 ~이에요', e: 'It is a red apple.' },
            { p: 'I like ~ — 나는 ~을 좋아해요', e: 'I like yellow ducks.' }],
        v: [{ w: 'red', m: '빨간', e: 'It is a red ball.' },
            { w: 'cat', m: '고양이', e: 'I like my little cat.' },
            { w: 'dog', m: '강아지', e: 'The dog is very cute.' },
            { w: 'yellow', m: '노란', e: 'I have a yellow pencil.' },
            { w: 'duck', m: '오리', e: 'The duck can swim.' }] },
      { g: [{ p: '단모음 a — cat, bag, hat', e: 'The cat is in my bag.' },
            { p: 'I see ~ — ~이 보여요', e: 'I see a big hat.' }],
        v: [{ w: 'cat', m: '고양이', e: 'The cat is on the mat.' },
            { w: 'hat', m: '모자', e: 'I have a red hat.' },
            { w: 'bed', m: '침대', e: 'My bed is very soft.' },
            { w: 'pen', m: '펜', e: 'This pen is blue.' },
            { w: 'pig', m: '돼지', e: 'The pig is pink and big.' }] },
      { g: [{ p: '단모음 o — dog, box, pot', e: 'The dog is in the box.' },
            { p: 'This is ~ — 이것은 ~이야', e: 'This is my new box.' }],
        v: [{ w: 'dog', m: '개', e: 'My dog likes to run.' },
            { w: 'box', m: '상자', e: 'This is a big box.' },
            { w: 'sun', m: '해', e: 'The sun is very bright.' },
            { w: 'cup', m: '컵', e: 'I drink water from a cup.' },
            { w: 'bus', m: '버스', e: 'I go to school by bus.' }] },
      { g: [{ p: "매직 e — a_e는 '에이' 소리", e: 'I like cake and grapes.' },
            { p: 'It is my ~ — 이것은 내 ~이야', e: 'It is my bike.' }],
        v: [{ w: 'cake', m: '케이크', e: 'The cake is so sweet.' },
            { w: 'bike', m: '자전거', e: 'I ride my bike in the park.' },
            { w: 'kite', m: '연', e: 'My kite is flying high.' },
            { w: 'nose', m: '코', e: 'The snowman has a long nose.' },
            { w: 'cute', m: '귀여운', e: 'The little puppy is cute.' }] },
      { g: [{ p: 'I can ~ — 나는 ~할 수 있어요', e: 'I can make a snowman.' },
            { p: 'Do you like ~?', e: 'Do you like winter?' }],
        v: [{ w: 'snow', m: '눈', e: 'I play in the snow.' },
            { w: 'milk', m: '우유', e: 'I drink warm milk.' },
            { w: 'book', m: '책', e: 'I read a fun book.' },
            { w: 'mom', m: '엄마', e: 'My mom gives me a hug.' },
            { w: 'run', m: '달리다', e: 'I run fast in the park.' }] }
    ]
  };

  /* 화면 상태 (메모리만 — 저장 안 함) */
  var V = { tab: 'home', learnOpen: true, calYm: null, selDate: null };

  function kidOf(kid) { return kid === 'k2' ? 'k2' : 'k1'; }
  function E(s) {
    if (typeof window.esc === 'function') return window.esc(s);
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function todayStr() {
    if (typeof window.kstDay === 'function') return kstDay();
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  /* 배열 · 객체(번호 키) · 문자열 무엇이 와도 문자열 배열로 */
  function toList(v) {
    if (v == null) return [];
    if (Array.isArray(v)) return v.filter(function (x) { return x != null && String(x).trim() !== ''; }).map(function (x) { return String(x); });
    if (typeof v === 'object') {
      return Object.keys(v).sort(function (a, b) { return (Number(a) || 0) - (Number(b) || 0); })
        .map(function (k) { return v[k]; })
        .filter(function (x) { return x != null && String(x).trim() !== ''; })
        .map(function (x) { return (x && typeof x === 'object') ? String(x.t || x.text || x.said || '') : String(x); })
        .filter(function (s) { return s.trim() !== ''; });
    }
    return String(v).trim() ? [String(v)] : [];
  }
  /* 배열/객체를 값 배열로 */
  function toArr(v) {
    if (v == null) return [];
    if (Array.isArray(v)) return v.slice();
    if (typeof v === 'object') return Object.keys(v).sort(function (a, b) { return (Number(a) || 0) - (Number(b) || 0); }).map(function (k) { return v[k]; });
    return [v];
  }
  /* said → better 쌍 배열 */
  function toPolish(v) {
    var arr = toArr(v), out = [];
    arr.forEach(function (p) {
      if (p == null) return;
      if (typeof p === 'string') { if (p.trim()) out.push({ said: '', better: p }); return; }
      var said = String(p.said != null ? p.said : (p.from != null ? p.from : (p.wrong != null ? p.wrong : ''))).trim();
      var better = String(p.better != null ? p.better : (p.to != null ? p.to : (p.right != null ? p.right : (p.fix != null ? p.fix : '')))).trim();
      if (said || better) out.push({ said: said, better: better });
    });
    return out.slice(0, 3);
  }
  /* '2026-12-27' → '2026.12.27' (형식이 다르면 그대로) */
  function fmtDate(s) {
    s = String(s == null ? '' : s).trim();
    var m = s.match(/^(\d{4})[-./](\d{1,2})[-./](\d{1,2})/);
    if (m) return m[1] + '.' + pad2(m[2]) + '.' + pad2(m[3]);
    return s;
  }
  /* 날짜 키 YYYY-MM-DD (달력 묶기용 · 형식이 다르면 '') */
  function dateKey(s) {
    var m = String(s == null ? '' : s).trim().match(/^(\d{4})[-./](\d{1,2})[-./](\d{1,2})/);
    return m ? (m[1] + '-' + pad2(m[2]) + '-' + pad2(m[3])) : '';
  }
  function dayNumOf(key) {
    var m = String(key).match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return 0;
    return Math.floor(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) / 86400000);
  }
  function dayLabelKo(key) {
    var m = String(key).match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return key;
    var dt = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    return Number(m[2]) + '월 ' + Number(m[3]) + '일 ' + WD[dt.getDay()] + '요일';
  }

  /* ---------- 저장된 기록 정리 (읽기만) ---------- */
  function rawOf(kid) {
    var root = window.S && S.root;
    var es = root && root.englishSpeaking;
    var r = es && es[kidOf(kid)];
    return (r && typeof r === 'object') ? r : {};
  }
  function normGrammar(v) {
    var out = [];
    toArr(v).forEach(function (g) {
      if (g == null) return;
      if (typeof g === 'string') { if (g.trim()) out.push({ p: '', e: g.trim() }); return; }
      var p = String(g.point != null ? g.point : (g.p != null ? g.p : (g.title != null ? g.title : (g.rule != null ? g.rule : '')))).trim();
      var e = String(g.ex != null ? g.ex : (g.example != null ? g.example : (g.e != null ? g.e : ''))).trim();
      if (p || e) out.push({ p: p, e: e });
    });
    return out.slice(0, 2);
  }
  function normVocab(v) {
    var out = [];
    toArr(v).forEach(function (x) {
      if (x == null) return;
      if (typeof x === 'string') { if (x.trim()) out.push({ w: x.trim(), m: '', e: '' }); return; }
      var w = String(x.w != null ? x.w : (x.word != null ? x.word : (x.en != null ? x.en : ''))).trim();
      var m = String(x.m != null ? x.m : (x.meaning != null ? x.meaning : (x.mean != null ? x.mean : (x.ko != null ? x.ko : '')))).trim();
      var e = String(x.ex != null ? x.ex : (x.example != null ? x.example : (x.e != null ? x.e : ''))).trim();
      if (w || m) out.push({ w: w, m: m, e: e });
    });
    return out.slice(0, 5);
  }
  function todayLearn(kid, f) {
    var raw = rawOf(kid);
    var pool = LEARN[kidOf(kid)];
    var idx = ((dayNumOf(todayStr()) + (f.doneN || 0)) % pool.length + pool.length) % pool.length;
    var d = pool[idx];
    var g = normGrammar(raw.todayGrammar), v = normVocab(raw.todayVocab);
    var gCustom = g.length > 0, vCustom = v.length > 0;
    if (!gCustom) g = d.g;
    if (!vCustom) v = d.v;
    return { g: g, v: v, gCustom: gCustom, vCustom: vCustom };
  }

  function feed(kid) {
    kid = kidOf(kid);
    var raw = rawOf(kid);
    var ss = raw.sessions, arr = [];
    if (Array.isArray(ss)) arr = ss.filter(function (x) { return x && typeof x === 'object'; });
    else if (ss && typeof ss === 'object') arr = Object.keys(ss).sort(function (a, b) { return (Number(a) || 0) - (Number(b) || 0); })
      .map(function (k) { return ss[k]; }).filter(function (x) { return x && typeof x === 'object'; });
    var sessions = arr.map(function (s, i) {
      var no = Number(s.no);
      if (!(no > 0)) no = i + 1;
      var dm = Number(s.durationMin);
      return {
        no: Math.floor(no),
        date: String(s.date == null ? '' : s.date),
        durationMin: (isFinite(dm) && dm > 0) ? Math.round(dm) : 0,
        topic: String(s.topic == null ? '' : s.topic),
        summary: String(s.summary == null ? '' : s.summary),
        good: toList(s.good),
        polish: toPolish(s.polish),
        memo: String(s.memo == null ? '' : s.memo),
        reviewQuestion: String(s.reviewQuestion == null ? '' : s.reviewQuestion)
      };
    });
    sessions.sort(function (a, b) { return b.no - a.no; });
    var done = {};
    sessions.forEach(function (s) { if (s.no >= 1 && s.no <= GOAL) done[s.no] = true; });
    var doneN = Object.keys(done).length;
    var tc = Number(raw.totalCalls);
    if (!isFinite(tc) || tc < 0) tc = sessions.length;
    var p = PROFILE[kid];
    var nextTopic = String(raw.nextTopic == null ? '' : raw.nextTopic).trim();
    var nextMission = String(raw.nextMission == null ? '' : raw.nextMission).trim();
    var lastQ = String(raw.lastQuestion == null ? '' : raw.lastQuestion).trim();
    if (!lastQ) {
      for (var i = 0; i < sessions.length; i++) {   /* 최신 회차의 reviewQuestion 으로 대신 */
        if (sessions[i].reviewQuestion) { lastQ = sessions[i].reviewQuestion; break; }
      }
    }
    return {
      kid: kid, totalCalls: Math.floor(tc), sessions: sessions, done: done, doneN: doneN,
      pct: Math.round((Math.min(GOAL, doneN) / GOAL) * 100), complete: doneN >= GOAL,
      topic: nextTopic || p.topic, mission: nextMission || p.mission,
      customTopic: !!nextTopic, customMission: !!nextMission,
      lastQuestion: lastQ
    };
  }

  /* ---------- 오늘의 학습 카드 ---------- */
  function learnHtml(kid, f) {
    var L = todayLearn(kid, f);
    var tkey = todayStr();
    var open = V.learnOpen !== false;
    var h = '<section class="spk-learn' + (open ? '' : ' closed') + '" id="spkLearn" aria-label="오늘의 학습">';
    h += '<div class="spk-learnhead">' +
      '<div class="spk-learnhd-l"><span class="spk-learntx"><b>📚 오늘의 학습</b>' +
        '<small>' + E(dayLabelKo(tkey)) + ' · 핵심 문법 ' + L.g.length + ' · 어휘 ' + L.v.length + '</small></span></div>' +
      '<button type="button" class="spk-leartog" data-spk="learn-toggle" aria-expanded="' + open + '" aria-controls="spkLearnBody">' + (open ? '접기 ▲' : '펼치기 ▼') + '</button>' +
      '</div>';
    h += '<div class="spk-learnbody" id="spkLearnBody"' + (open ? '' : ' hidden') + '>';
    h += '<div class="spk-lsec"><span class="spk-llab">✏️ 오늘의 핵심 문법 ' + L.g.length + (L.gCustom ? ' <i>· DB 맞춤</i>' : '') + '</span>';
    if (L.g.length) {
      h += '<div class="spk-glist">';
      L.g.forEach(function (g, i) {
        h += '<div class="spk-gitem"><span class="spk-gnum" aria-hidden="true">' + (i + 1) + '</span><div class="spk-gtx">' +
          (g.p ? '<b>' + E(g.p) + '</b>' : '') + (g.e ? '<p>' + E(g.e) + '</p>' : '') + '</div></div>';
      });
      h += '</div>';
    }
    h += '</div>';
    h += '<div class="spk-lsec"><span class="spk-llab">🔤 오늘의 어휘 ' + L.v.length + (L.vCustom ? ' <i>· DB 맞춤</i>' : '') + '</span>';
    if (L.v.length) {
      h += '<div class="spk-vlist">';
      L.v.forEach(function (x) {
        h += '<div class="spk-vitem"><div class="spk-vtop"><b>' + E(x.w) + '</b>' + (x.m ? '<span>' + E(x.m) + '</span>' : '') + '</div>' +
          (x.e ? '<p>' + E(x.e) + '</p>' : '') + '</div>';
      });
      h += '</div>';
    }
    h += '</div>';
    h += '</div></section>';
    return h;
  }

  /* ---------- 🏠 홈/도장 ---------- */
  function stampsHtml(f) {
    var h = '';
    if (f.complete) h += '<div class="spk-cele" role="status">🎉 10회 완성! 대단해!</div>';
    h += '<div class="spk-stampgrid" role="list" aria-label="10회 도장판">';
    for (var i = 1; i <= GOAL; i++) {
      var on = !!f.done[i];
      h += '<div class="spk-stamp' + (on ? ' done' : '') + '" role="listitem" aria-label="' + i + '회차 ' + (on ? '도장 완료' : '도전 전') + '">' +
        (on ? '<span class="spk-schk" aria-hidden="true">✓</span>' : '') +
        '<span class="spk-sic" aria-hidden="true">' + (on ? '🎤' : i) + '</span>' +
        '<span class="spk-stxt">' + (on ? i + '회 도장!' : '도전') + '</span></div>';
    }
    h += '</div>';
    return h;
  }
  function homeHtml(kid, f, p) {
    var h = '';
    /* 상단 요약 카드 */
    h += '<section class="spk-hero" aria-label="' + E(p.name) + ' 영어 스피킹 요약">' +
      '<div class="spk-prof">' +
        '<img class="spk-av" src="' + E(p.av) + '" alt="' + E(p.name) + '">' +
        '<div class="spk-pinfo">' +
          '<div class="spk-pname"><span>' + E(p.name) + '</span><span class="grade">' + E(p.grade) + '</span></div>' +
          '<div class="spk-plevel">' + E(p.level) + '</div>' +
        '</div>' +
        '<span class="spk-goal">' + f.doneN + ' / ' + GOAL + '회</span>' +
      '</div>' +
      '<div class="spk-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + f.pct + '" aria-label="10회 진행률"><i style="width:' + f.pct + '%"></i></div>' +
      '<div class="spk-stats">' +
        '<div class="spk-stat"><span>완료 회차</span><b>' + f.doneN + ' / ' + GOAL + '회</b></div>' +
        '<div class="spk-stat"><span>진행률</span><b>' + f.pct + '%</b></div>' +
        '<div class="spk-stat"><span>총 통화</span><b>' + f.totalCalls + '회</b></div>' +
      '</div>' +
    '</section>';

    /* 10회 목표 도장판 */
    h += '<section class="spk-card spk-stamps" aria-label="10회 목표 도장판">' +
      '<div class="spk-chead"><h2>🏅 10회 도장판</h2><span>' + (f.complete ? '10회 완성!' : (GOAL - f.doneN) + '개 남았어요') + '</span></div>' +
      stampsHtml(f) +
    '</section>';

    /* 다음 통화 추천 주제 · 오늘의 미션 · 어제 질문 · 통화 시작 */
    h += '<section class="spk-card spk-next" aria-label="다음 영어 통화 주제와 미션">' +
      '<div class="spk-chead"><h2>✨ 다음 통화 추천 주제</h2><span>오늘의 미션</span></div>' +
      '<div class="spk-topicbox"><span class="spk-tlabel">🗣️ 추천 주제 · Topic</span><p class="spk-topic">' + E(f.topic) + '</p>' +
        '<div class="spk-interest"><span>이런 주제도 좋아요</span>' + p.interests.map(function (t) { return '<i>' + E(t) + '</i>'; }).join('') + '</div>' +
      '</div>' +
      '<div class="spk-mission"><span class="spk-tlabel">🎯 오늘의 미션 · Mission</span><p>' + E(f.mission) + '</p></div>' +
      '<div class="spk-review"><span class="spk-tlabel">🔁 어제 질문 다시 물어보기</span>' +
        (f.lastQuestion ? '<p>' + E(f.lastQuestion) + '</p>' : '<p class="off">첫 통화가 끝나면 어제 물어본 질문이 여기에 떠요!</p>') +
      '</div>' +
      '<button class="spk-callbtn" type="button" data-spk="call">📞 영어 통화 시작하기</button>' +
      '<p class="spk-callhint">피클 앱이 열리지 않으면 하핑 톡에서 전화 버튼을 눌러 주세요!</p>' +
    '</section>';
    return h;
  }

  /* ---------- 💬 피드백 & 칭찬 ---------- */
  function sessionHtml(s) {
    var h = '<article class="spk-sess" data-no="' + s.no + '">';
    h += '<div class="spk-shead"><span class="spk-sno">' + s.no + '회차</span>' +
      (s.date ? '<span class="spk-sdate">' + E(fmtDate(s.date)) + '</span>' : '') +
      (s.durationMin ? '<span class="spk-sdur">⏱ ' + s.durationMin + '분</span>' : '') + '</div>';
    if (s.topic) {
      h += '<div class="spk-stopics"><span class="spk-tlabel">Topic</span><b>' + E(s.topic) + '</b></div>';
    }
    if (s.summary) {
      h += '<div class="spk-ssum"><span class="spk-tlabel">📝 오늘의 한 줄 요약</span><p>' + E(s.summary) + '</p></div>';
    }
    if (s.good.length) {
      h += '<div class="spk-good"><span class="spk-lab">🌟 아이가 잘한 표현 & 칭찬</span><ul>' +
        s.good.map(function (g) { return '<li>' + E(g) + '</li>'; }).join('') + '</ul></div>';
    }
    if (s.polish.length) {
      h += '<div class="spk-polish"><span class="spk-lab">🛠️ 다음에 다듬을 표현</span>';
      s.polish.slice(0, 2).forEach(function (p) {
        h += '<div class="spk-prow">' +
          (p.said ? '<span class="spk-said">“' + E(p.said) + '”</span><span class="spk-arr" aria-hidden="true">↓</span>' : '') +
          '<span class="spk-better">' + (p.said ? '→ ' : '') + '“' + E(p.better) + '”</span></div>';
      });
      h += '</div>';
    }
    if (s.memo) {
      h += '<div class="spk-memo"><span class="spk-lab">💌 코치 한 줄 메모</span>' + E(s.memo) + '</div>';
    }
    if (s.reviewQuestion) {
      h += '<div class="spk-sreview"><span class="spk-tlabel">🔁 다음에 다시 물어볼 질문</span><p>' + E(s.reviewQuestion) + '</p></div>';
    }
    h += '</article>';
    return h;
  }
  function feedbackHtml(f) {
    var h = '<section class="spk-card spk-sessions" aria-label="회차별 피드백">' +
      '<div class="spk-chead"><h2>💬 피드백 & 칭찬</h2><span>' + (f.sessions.length ? '총 ' + f.sessions.length + '회' : '아직 0회') + '</span></div>';
    if (!f.sessions.length) {
      h += '<div class="spk-empty"><div class="ic" aria-hidden="true">🎙️</div>' +
        '<p>아직 영어 통화 기록이 없어요!<br>첫 통화가 끝나면 하핑이 여기에<br>피드백과 도장 1개를 바로 채워 줄게요 ✨</p></div>';
    } else {
      f.sessions.forEach(function (s) { h += sessionHtml(s); });
    }
    h += '</section>';
    return h;
  }

  /* ---------- 📅 학습 캘린더 ---------- */
  function sessionsByDate(f) {
    var map = {};
    f.sessions.forEach(function (s) {
      var k = dateKey(s.date);
      if (!k) return;
      (map[k] = map[k] || []).push(s);
    });
    Object.keys(map).forEach(function (k) { map[k].sort(function (a, b) { return a.no - b.no; }); });
    return map;
  }
  function calHtml(f) {
    var byDate = sessionsByDate(f);
    var keys = Object.keys(byDate).sort();
    var today = todayStr();
    var ym = V.calYm;
    if (!ym) {
      if (keys.length) ym = keys[keys.length - 1].slice(0, 7);
      else ym = today.slice(0, 7);
      V.calYm = ym;
    }
    var my = Number(ym.slice(0, 4)), mm = Number(ym.slice(5, 7));
    var first = new Date(my, mm - 1, 1);
    var startDow = first.getDay();
    var days = new Date(my, mm, 0).getDate();
    if (!V.selDate || dateKey(V.selDate).slice(0, 7) !== ym) {
      /* 이 달에 기록이 있으면 그 달 마지막 기록 날, 없으면 이 달 1일 */
      var inMonth = keys.filter(function (k) { return k.slice(0, 7) === ym; });
      V.selDate = inMonth.length ? inMonth[inMonth.length - 1] : (ym + '-01');
    }
    var monthSess = 0, monthDur = 0;
    keys.forEach(function (k) {
      if (k.slice(0, 7) !== ym) return;
      byDate[k].forEach(function (s) { monthSess++; monthDur += s.durationMin || 0; });
    });

    var h = '<section class="spk-card spk-calwrap" aria-label="학습 캘린더">';
    h += '<div class="spk-chead"><h2>📅 학습 캘린더</h2><span>이 달 ' + monthSess + '회' + (monthDur ? ' · ' + monthDur + '분' : '') + '</span></div>';
    h += '<div class="spk-calhead">' +
      '<button type="button" class="spk-calnav" data-spk="cal-prev" aria-label="이전 달">◀</button>' +
      '<b class="spk-calym">' + my + '년 ' + mm + '월</b>' +
      '<button type="button" class="spk-calnav" data-spk="cal-next" aria-label="다음 달">▶</button></div>';
    h += '<div class="spk-calwd">' + WD.map(function (w, i) { return '<span' + (i === 0 ? ' class="sun"' : '') + '>' + w + '</span>'; }).join('') + '</div>';
    h += '<div class="spk-calgrid">';
    for (var b = 0; b < startDow; b++) h += '<span class="spk-calblank" aria-hidden="true"></span>';
    for (var d = 1; d <= days; d++) {
      var key = ym + '-' + pad2(d);
      var list = byDate[key] || [];
      var dur = 0;
      list.forEach(function (s) { dur += s.durationMin || 0; });
      var cls = 'spk-calday' + (list.length ? ' has' : '') + (key === today ? ' today' : '') + (key === V.selDate ? ' sel' : '');
      var aria = d + '일' + (list.length ? (' · ' + list.length + '회' + (dur ? ' · ' + dur + '분' : '')) : '');
      h += '<button type="button" class="' + cls + '" data-spk="cal-day" data-d="' + key + '" aria-label="' + aria + '"' + (key === V.selDate ? ' aria-pressed="true"' : '') + '>' +
        '<span class="spk-caln">' + d + '</span>' +
        (list.length ? '<span class="spk-calbdg">' + (dur ? dur + '분' : '✓') + '</span>' : '<span class="spk-caldot' + (list.length ? ' on' : '') + '"></span>') +
        (list.length > 1 ? '<span class="spk-calmore" aria-hidden="true">' + list.length + '</span>' : '') +
        '</button>';
    }
    h += '</div>';

    /* 선택한 날짜 한 줄 카드 */
    var sel = V.selDate;
    var selList = byDate[sel] || [];
    h += '<div class="spk-caldetail">';
    h += '<div class="spk-calds"><span class="spk-tlabel">📌 ' + E(dayLabelKo(sel)) + '</span>' +
      '<span class="spk-caldsum">' + (selList.length ? selList.length + '회' + (selList.reduce(function (a, s) { return a + (s.durationMin || 0); }, 0) ? ' · ' + selList.reduce(function (a, s) { return a + (s.durationMin || 0); }, 0) + '분' : '') : '기록 없음') + '</span></div>';
    if (!selList.length) {
      h += '<p class="spk-calempty">' + (keys.length ? '이 날은 영어 통화 기록이 없어요.' : '아직 영어 통화 기록이 없어요.<br>첫 통화가 끝나면 도장 찍은 날짜가 여기에 콕콕 생겨요!') + '</p>';
    } else {
      selList.forEach(function (s) {
        var line = s.summary || s.memo || (s.good && s.good[0]) || '';
        h += '<article class="spk-calcard">' +
          '<span class="spk-calno">' + s.no + '회차</span>' +
          '<div class="spk-caltx"><b>' + E(s.topic || '영어 스피킹') + '</b>' + (line ? '<p>' + E(line) + '</p>' : '') + '</div>' +
          (s.durationMin ? '<span class="spk-caldur">' + s.durationMin + '분</span>' : '') +
          '</article>';
      });
    }
    h += '</div>';
    h += '<p class="spk-calhint">도장 찍힌 날짜를 톡 누르면 그날 연습한 내용이 보여요</p>';
    h += '</section>';
    return h;
  }

  /* ---------- 그리기 ---------- */
  function enter() {
    var box = document.getElementById('spkBody');
    if (!box || !window.S || !S.root) return;
    var kid = kidOf(S.who || 'k1');
    var p = PROFILE[kid];
    var f = feed(kid);
    if (['home', 'feedback', 'cal'].indexOf(V.tab) < 0) V.tab = 'home';

    var h = '<div class="spk-wrap">';

    /* 상단: 아지트로 · 윤이/봄이 전환 (아지트 활성 아이와 연동) */
    h += '<div class="spk-toprow">' +
      '<button class="spk-back" type="button" data-spk="back" aria-label="아지트로"><i>‹</i> 아지트로</button>' +
      '<div class="spk-who" role="tablist" aria-label="아이 선택">' +
        '<button class="spk-wbt' + (kid === 'k1' ? ' on' : '') + '" type="button" role="tab" aria-selected="' + (kid === 'k1') + '" data-spk="who" data-kid="k1">윤이</button>' +
        '<button class="spk-wbt' + (kid === 'k2' ? ' on' : '') + '" type="button" role="tab" aria-selected="' + (kid === 'k2') + '" data-spk="who" data-kid="k2">봄이</button>' +
      '</div></div>';

    h += '<div class="spk-titlerow"><h1>🎙️ 영어 스피킹</h1><span class="spk-titletag">10회 도장 도전!</span></div>';
    h += '<p class="spk-sub">하핑이랑 영어로 수다 떨고, 도장 10개를 모아 봐요</p>';

    /* 📚 오늘의 학습 (상단 고정 · 접기/펼치기 · 기본 펼침) */
    h += learnHtml(kid, f);

    /* 알약형 서브 탭 3개 */
    h += '<div class="spk-tabs" role="tablist" aria-label="영어 스피킹 서브 메뉴">' +
      '<button type="button" role="tab" aria-selected="' + (V.tab === 'home') + '" class="spk-tab' + (V.tab === 'home' ? ' on' : '') + '" data-spk="tab" data-t="home"><span aria-hidden="true">🏠</span>홈/도장</button>' +
      '<button type="button" role="tab" aria-selected="' + (V.tab === 'feedback') + '" class="spk-tab' + (V.tab === 'feedback' ? ' on' : '') + '" data-spk="tab" data-t="feedback"><span aria-hidden="true">💬</span>피드백 &amp; 칭찬</button>' +
      '<button type="button" role="tab" aria-selected="' + (V.tab === 'cal') + '" class="spk-tab' + (V.tab === 'cal' ? ' on' : '') + '" data-spk="tab" data-t="cal"><span aria-hidden="true">📅</span>학습 캘린더</button>' +
    '</div>';

    h += '<div class="spk-panel" role="tabpanel" data-tab="' + V.tab + '">';
    if (V.tab === 'feedback') h += feedbackHtml(f);
    else if (V.tab === 'cal') h += calHtml(f);
    else h += homeHtml(kid, f, p);
    h += '</div>';

    h += '<p class="spk-foot">통화는 피클 앱의 하핑에게 말로 걸면 돼요<br>하핑이 통화를 마치면 이 화면에 피드백과 도장이 차곡차곡 쌓여요</p>';
    h += '</div>';
    box.innerHTML = h;
  }

  /* ---------- 📞 영어 통화 시작하기 ---------- */
  function tryCallLink() {
    try {
      var a = document.createElement('a');
      a.href = CALL_LINK;
      a.style.display = 'none';
      a.setAttribute('aria-hidden', 'true');
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); }, 1500);
      return true;
    } catch (e) {
      try { window.location.href = CALL_LINK; return true; } catch (e2) { return false; }
    }
  }
  function startCall() {
    var kid = kidOf((window.S && S.who) || 'k1');
    var p = PROFILE[kid];
    tryCallLink();
    if (typeof window.openSheet === 'function') {
      window.openSheet(
        '<div class="grab"></div>' +
        '<div class="spk-callsheet">' +
          '<div class="ic" aria-hidden="true">📞</div>' +
          '<h3>' + E(p.name) + ' 영어 통화 시작!</h3>' +
          '<p class="csmsg">피클 앱이 열리지 않으면<br><b>하핑 톡에서 전화 버튼</b>을 눌러 주세요!</p>' +
          '<p class="cssub">오늘 주제: ' + E(feed(kid).topic) + '<br>통화가 끝나면 하핑이 여기에 피드백과 도장 1개를 채워 줄게요 ✨</p>' +
        '</div>' +
        '<div class="foot"><button class="btn pri" data-act="sheet-close">좋아!</button></div>'
      );
    } else if (typeof window.toast === 'function') {
      window.toast('피클 앱이 열리지 않으면 하핑 톡에서 전화 버튼을 눌러 주세요!');
    }
  }

  function switchKid(kid) {
    if (!window.KIDS || !KIDS[kid] || kid === S.who) return;
    S.who = kid;
    try { localStorage.setItem(window.WHO_KEY || 'agit.who.v1', kid); } catch (e) { }
    V.calYm = null; V.selDate = null;   /* 아이가 바뀌면 달력은 그 아이 기록의 달로 다시 */
    if (typeof window.syncTheme === 'function') window.syncTheme();   /* 전체 민트 ↔ 코랄피치 즉시 전환 */
    if (typeof window.render === 'function') window.render(); else enter();
    if (typeof window.toast === 'function') window.toast(KIDS[kid].name + '이 영어 스피킹으로 바꿨어요');
  }
  function shiftMonth(delta) {
    if (!V.calYm) return;
    var y = Number(V.calYm.slice(0, 4)), m = Number(V.calYm.slice(5, 7)) + delta;
    while (m < 1) { m += 12; y--; }
    while (m > 12) { m -= 12; y++; }
    V.calYm = y + '-' + pad2(m);
    V.selDate = null;
    enter();
  }
  function pickDay(key) {
    if (!dateKey(key)) return;
    V.selDate = dateKey(key);
    enter();
  }
  function setTab(t) {
    if (['home', 'feedback', 'cal'].indexOf(t) < 0 || V.tab === t) return;
    V.tab = t;
    enter();
    if (typeof window.scrollTo === 'function') window.scrollTo(0, 0);
  }

  function pop() { return false; }
  function leave() { }

  /* ---------- 클릭 ---------- */
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-spk]') : null;
    if (!el) return;
    var a = el.getAttribute('data-spk');
    if (a === 'back') { if (typeof window.go === 'function') window.go('map'); }
    else if (a === 'who') { switchKid(el.getAttribute('data-kid')); }
    else if (a === 'call') { startCall(); }
    else if (a === 'tab') { setTab(el.getAttribute('data-t')); }
    else if (a === 'learn-toggle') {
      V.learnOpen = !V.learnOpen;
      var lc = document.getElementById('spkLearn'), lb = document.getElementById('spkLearnBody');
      var tg = lc ? lc.querySelector('.spk-leartog') : null;
      if (lc) lc.classList.toggle('closed', !V.learnOpen);
      if (lb) lb.hidden = !V.learnOpen;
      if (tg) { tg.textContent = V.learnOpen ? '접기 ▲' : '펼치기 ▼'; tg.setAttribute('aria-expanded', V.learnOpen); }
    }
    else if (a === 'cal-prev') { shiftMonth(-1); }
    else if (a === 'cal-next') { shiftMonth(1); }
    else if (a === 'cal-day') { pickDay(el.getAttribute('data-d')); }
  });

  window.SPK = {
    enter: enter, pop: pop, leave: leave,
    feed: feed,
    todayLearn: todayLearn,
    PROFILE: PROFILE,
    defaultFor: function (kid) { var p = PROFILE[kidOf(kid)]; return { topic: p.topic, mission: p.mission }; },
    /* 테스트용 */
    state: function () {
      var kid = kidOf((window.S && S.who) || 'k1');
      var f = feed(kid);
      return { kid: kid, tab: V.tab, learnOpen: V.learnOpen !== false, calYm: V.calYm, selDate: V.selDate,
        doneN: f.doneN, pct: f.pct, complete: f.complete, totalCalls: f.totalCalls,
        sessions: f.sessions.length, topic: f.topic, mission: f.mission, lastQuestion: f.lastQuestion, done: Object.keys(f.done) };
    },
    /* 테스트용: 탭·달력 상태 초기화 */
    _reset: function () { V.tab = 'home'; V.learnOpen = true; V.calYm = null; V.selDate = null; }
  };
})();
