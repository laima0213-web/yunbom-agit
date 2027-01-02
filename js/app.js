/* ===== 윤·봄 비밀 아지트 — app ===== */
'use strict';

/* ---------- 기본 설정 ---------- */
var FIREBASE_CONFIG = {
  apiKey: "AIzaSyDKviQMHHcZiBCHKH_G8YqHWSEZj_NrE2o",
  authDomain: "family-dashboard-782e7.firebaseapp.com",
  databaseURL: "https://family-dashboard-782e7-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "family-dashboard-782e7",
  storageBucket: "family-dashboard-782e7.firebasestorage.app",
  messagingSenderId: "530235893435",
  appId: "1:530235893435:web:a5f2030bc6310f1933eb9e"
};
var DB_PATH = "homes/6013b071e038aa90/agit/yunbom_agit_v1";   /* 이 잎 경로만 쓴다 */
var FAMILY_ID = "ourhome@family.local";                       /* 암호는 코드에 없다 */
var PIN_HASH = "e4782cfc2b471cd4e24686f692188416d8a313cccb62679dc08c348447c2507b";
var DASH_URL = "https://laima0213-web.github.io/family-dashboard/";
var CACHE_KEY = "agit.root.v1";
var WHO_KEY = "agit.who.v1";
var SEED_KEY = "agit.seed.v1";
var SDK = {
  app: "https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js",
  auth: "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js",
  db: "https://www.gstatic.com/firebasejs/10.14.1/firebase-database-compat.js"
};

var KIDS = {
  k1: { name: '윤', base: 5, av: 'av-yun.jpg', cls: 'yun', emb: '🐰', tag: '첫째' },
  k2: { name: '봄', base: 2, av: 'av-bom.jpg', cls: 'bom', emb: '🐶', tag: '둘째' }
};
var SUBJ = {
  korean: { name: '한국사', emoji: '🏯', cls: 'korean', color: '#5E9E86' },
  science: { name: '과학', emoji: '🔬', cls: 'science', color: '#54809F' },
  world: { name: '세계사', emoji: '🌍', cls: 'world', color: '#7A66B5' }
};
var AGIT_LV = [0, 3, 8, 15, 24, 34, 45, 57, 70, 84, 100, 120];   /* 12마리 x Lv.10 = 120 */
var AGIT_NAME = ['새싹 아지트', '나무집 아지트', '등불 아지트', '책방 아지트', '망원경 아지트', '별빛 아지트',
                 '달빛 아지트', '무지개 아지트', '은하수 아지트', '전설 아지트', '환상 아지트', '비밀왕국 아지트'];
var DEF_COUPONS = [
  { id: 'seed1', name: '간식 고르기권', cost: 5, emoji: '🍦' },
  { id: 'seed2', name: '보드게임 30분', cost: 3, emoji: '🎲' },
  { id: 'seed3', name: '만화 한 편 더', cost: 4, emoji: '📺' },
  { id: 'seed4', name: '치킨 먹는 날', cost: 8, emoji: '🍗' },
  { id: 'seed5', name: '늦잠 30분', cost: 6, emoji: '🛏️' }
];
var EMOJI_PICK = ['🍦', '🎲', '📺', '🍗', '🛏️', '🎮', '🍿', '🎨', '⚽', '🍰', '🎤', '📚'];

/* ---------- 작은 도구 ---------- */
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function nf(n) { return (Number(n) || 0).toLocaleString('ko-KR'); }
function won(n) { return nf(n) + '원'; }
function pad2(n) { return (n < 10 ? '0' : '') + n; }
function ymd(d) { d = d || new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
function ym(d) { d = d || new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1); }
function today() { return ymd(new Date()); }
/* 한국 시간(Asia/Seoul) 기준 날짜 — 기기 시간대와 상관없이 같은 날짜 */
function kstYmd(ms) {
  var t = ms ? new Date(Number(ms)) : new Date();
  var k = new Date(t.getTime() + (t.getTimezoneOffset() + 540) * 60000);
  return k.getFullYear() + '-' + pad2(k.getMonth() + 1) + '-' + pad2(k.getDate());
}
function kstDay() { return kstYmd(null); }
var WD = ['일', '월', '화', '수', '목', '금', '토'];
function dayLabel(s) {
  if (!s) return '';
  var p = s.split('-');
  var dt = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  return Number(p[1]) + '월 ' + Number(p[2]) + '일 (' + WD[dt.getDay()] + ')';
}
function monthLabel(s) {
  var p = String(s).split('-');
  return p[0] + '년 ' + Number(p[1]) + '월';
}
function shiftMonth(s, d) {
  var p = String(s).split('-');
  var dt = new Date(Number(p[0]), Number(p[1]) - 1 + d, 1);
  return ym(dt);
}
function gradeOf(id) {
  var g = KIDS[id].base + (new Date().getFullYear() - 2026);
  if (g <= 6) return '초' + g;
  if (g <= 9) return '중' + (g - 6);
  return '고' + (g - 9);
}
function rid(p) { return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function toast(msg) {
  var t = $('#toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toast._t);
  toast._t = setTimeout(function () { t.classList.remove('on'); }, 2100);
}

/* ---------- 상태 ---------- */
var HIST = { n: 0, silent: 0 };                       /* 쌓인 히스토리 층 수 · 스스로 되돌린 표시 */
var LAYER = { app: false, sheet: false, gate: false, view: false };
var S = {
  who: null, view: 'map', root: null, want: null,
  online: false, authed: false, pending: {}, retry: 0,
  month: ym(), quiz: { sub: 'korean', set: null, i: 0, right: 0, picked: -1, practice: false, last: null },
  dex: { sort: 'no', box: 0 }, mom: false, momSel: null, editSel: null, booted: false,
  loaded: false   /* 원격 데이터 첫 수신(onRemote) 전에는 기본 쿠폰을 시드하지 않는다 */
};

function normKid(k) {
  k = k || {};
  return {
    money: { tx: (k.money && k.money.tx) || {} },
    quiz: { log: (k.quiz && k.quiz.log) || {}, solved: (k.quiz && k.quiz.solved) || {} },
    stickers: Number(k.stickers) || 0,
    earned: Number(k.earned) || 0,
    dex: k.dex || {},      /* 예전 포켓몬 도감 기록 — 지우지 않고 그대로 둔다 */
    pets: k.pets || {},    /* 🥚 아기 동물 12종 (잎 경로만 쓴다) */
    cafe: k.cafe || {},    /* 예전 ☕ 카페 기록 — 지우지 않고 그대로 둔다 */
    idiom: k.idiom || {},  /* 📚 사자성어·속담 30일 마스터 (잎 경로만 쓴다) */
    voca: k.voca || {},    /* 🌿 영단어 탐험 (잎 경로만 쓴다) */
    vocab: k.vocab || {},  /* 📖 하루 한 어휘 (잎 경로만 쓴다) */
    wquiz: k.wquiz || {},  /* 📐 주말 수학 퀴즈 (잎 경로만 쓴다) */
    listening: k.listening || {},  /* 🎧 영어 듣기 (화면에서 뺀 뒤에도 기록은 보존 · 잎 경로만 쓴다) */
    ebs: k.ebs || {},              /* 📺 배움방 — EBS 회차 완료 (k1|k2/ebs/<강좌>/<회차>: true, 잎 경로만) */
    tickets: k.tickets || {}
  };
}
function normRoot(r) {
  r = r || {};
  return { k1: normKid(r.k1), k2: normKid(r.k2), coupons: r.coupons || {}, wquizImgs: r.wquizImgs || {},
    vacation: (r.vacation && typeof r.vacation === 'object') ? r.vacation : {},   /* ✨ 슬기로운 겨울방학 — 새 잎 경로만 */
    vocabGame: (r.vocabGame && typeof r.vocabGame === 'object') ? r.vocabGame : {},   /* 🎮 영단어 게임 기록 — 새 잎 경로만 (기존 학습·별 기록은 그대로) */
    englishSpeaking: (r.englishSpeaking && typeof r.englishSpeaking === 'object') ? r.englishSpeaking : {},   /* 🎙️ 윤·봄 영어 스피킹 — 새 잎 경로 englishSpeaking/{k1|k2} 읽기만 (기존 기록 그대로) */
    worldHistoryYt: (r.worldHistoryYt && typeof r.worldHistoryYt === 'object') ? r.worldHistoryYt : {} };   /* 📺 겨울방학 세계사 유튜브 — 새 잎 경로 worldHistoryYt/{k1|k2}/{itemId}만 쓴다 */
}
function K() { return S.root[S.who]; }
function kidOf(id) { return S.root[id]; }

function cache() {
  try { localStorage.setItem(CACHE_KEY, JSON.stringify(S.root)); } catch (e) { }
}
function loadCache() {
  try {
    var raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    return normRoot(JSON.parse(raw));
  } catch (e) { return null; }
}

/* 잎 경로만 골라 쓰기 — 다른 가족 데이터(state·academy 등)는 절대 건드리지 않는다 */
function setPath(obj, parts, val) {
  var o = obj;
  for (var i = 0; i < parts.length - 1; i++) {
    var p = parts[i];
    if (!o[p] || typeof o[p] !== 'object') o[p] = {};
    o = o[p];
  }
  if (val === null) delete o[parts[parts.length - 1]];
  else o[parts[parts.length - 1]] = val;
}
function writeMany(map) {
  var k;
  for (k in map) {
    if (!Object.prototype.hasOwnProperty.call(map, k)) continue;
    setPath(S.root, k.split('/'), map[k]);
    S.pending[k] = map[k];
  }
  cache();
  if (S.booted) render();
  scheduleFlush(60);
}
function write(path, val) { var m = {}; m[path] = val; writeMany(m); }

var flushTimer = null, flushing = false;
function scheduleFlush(ms) {
  clearTimeout(flushTimer);
  flushTimer = setTimeout(flush, ms || 80);
}
function flush() {
  if (flushing) return;
  var keys = Object.keys(S.pending);
  if (!keys.length) return;
  if (!FB.ref || !FB.user) return;   /* 로그인 전에는 기기에만 쌓아 둔다 */
  var paths = {};
  keys.forEach(function (k) { paths[k] = S.pending[k]; });
  flushing = true;
  FB.ref.update(paths).then(function () {
    flushing = false;
    S.retry = 0;
    keys.forEach(function (k) {
      if (JSON.stringify(S.pending[k]) === JSON.stringify(paths[k])) delete S.pending[k];
    });
    if (Object.keys(S.pending).length) scheduleFlush(300);
  }).catch(function () {
    flushing = false;
    S.retry++;
    if (S.retry < 20) scheduleFlush(Math.min(30000, 1500 * S.retry));
  });
}

/* ---------- Firebase ---------- */
var FB = { app: null, auth: null, db: null, ref: null, user: null, tried: false };

function loadScript(src) {
  return new Promise(function (res, rej) {
    var s = document.createElement('script');
    s.src = src; s.async = true;
    s.onload = function () { res(); };
    s.onerror = function () { rej(new Error('load-fail ' + src)); };
    document.head.appendChild(s);
  });
}
function fbInit() {
  if (FB._p) return FB._p;
  FB._p = (async function () {
    await loadScript(SDK.app);
    await loadScript(SDK.auth);
    await loadScript(SDK.db);
    if (typeof firebase === 'undefined') throw new Error('sdk');
    if (!firebase.apps || !firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    FB.auth = firebase.auth();
    try { await FB.auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL); } catch (e) { }
    FB.user = await new Promise(function (res) {
      var done = false;
      var un = FB.auth.onAuthStateChanged(function (u) { if (done) return; done = true; un(); res(u || null); },
        function () { if (done) return; done = true; res(null); });
      setTimeout(function () { if (done) return; done = true; res(FB.auth.currentUser || null); }, 7000);
    });
    if (FB.user) connectDb();
    return FB.user;
  })().catch(function (e) { FB._p = null; throw e; });
  return FB._p;
}
function connectDb() {
  FB.db = firebase.database();
  FB.ref = FB.db.ref(DB_PATH);
  FB.ref.on('value', function (snap) { onRemote(snap.val()); }, function () { setOnline(false); });
  FB.db.ref('.info/connected').on('value', function (s) { setOnline(!!(s && s.val())); });
  setOnline(true);
  scheduleFlush(300);
  if (window.VACA && VACA.connect) VACA.connect();   /* ✨ 겨울방학: 학원 스케줄·윤봄패밀리 읽기 연동 */
}
function setOnline(v) {
  if (S.online === v) return;
  S.online = v;
  if (S.booted) { renderMapWarn(); if (!v) flush(); else scheduleFlush(100); }
}
function onRemote(val) {
  S.root = normRoot(val);
  S.loaded = true;   /* 이제 원격 데이터가 도착했다 — 기본 쿠폰 시드 허용 */
  Object.keys(S.pending).forEach(function (p) {
    if (S.pending[p] === null) setPath(S.root, p.split('/'), null);
    else setPath(S.root, p.split('/'), S.pending[p]);
  });
  cache();
  if (S.booted) { render(); maybeSeedCoupons(); }
  if (window.VACA && VACA.rootChanged) VACA.rootChanged();   /* ✨ 겨울방학 체크 저장이 다른 폰에서도 바로 보이게 */
}
function signInFamily(pw) {
  return fbInit().then(function () {
    if (FB.user) return FB.user;
    return FB.auth.signInWithEmailAndPassword(FAMILY_ID, String(pw)).then(function (cred) {
      FB.user = cred.user || FB.auth.currentUser;
      connectDb();
      return FB.user;
    });
  });
}
function authMsg(e) {
  var c = (e && e.code) || '';
  if (c === 'auth/wrong-password' || c === 'auth/invalid-credential' || c === 'auth/invalid-login-credentials') return '가족 암호가 맞지 않아요';
  if (c === 'auth/too-many-requests') return '잠시 뒤에 다시 해 주세요';
  if (c === 'auth/network-request-failed') return '인터넷 연결을 확인해 주세요';
  if ((e && e.message) === 'sdk') return '잠시 뒤 다시 시도해 주세요';
  return '열지 못했어요 · 다시 해 주세요';
}

/* ---------- 처음 화면 ---------- */
function showGate(mode) {
  var g = $('#gate'), inner = $('#gateInner');
  var was = g.classList.contains('on');
  g.classList.add('on');
  if (mode === 'lock') {
    inner.innerHTML =
      '<div class="logo">🔐</div>' +
      '<h1>아지트 문 열기</h1>' +
      '<p class="pick2">엄마가 가족 암호를 <b>한 번만</b> 넣어 주세요<br>다음부터는 저절로 열려요</p>' +
      '<input class="ipt" id="pwInput" type="password" inputmode="numeric" autocomplete="current-password" placeholder="가족 암호">' +
      '<div style="height:10px"></div>' +
      '<button class="btn pri" style="width:100%" data-act="unlock">열기</button>' +
      '<div style="height:8px"></div>' +
      '<button class="btn ghost" style="width:100%" data-act="skip">이 기기에만 받아 두기</button>' +
      '<p style="font-size:11.5px;color:#B39B88;margin-top:16px;line-height:1.7">기기에만 받아 두면 혼자 쓰는 동안은 저장되지만,<br>엄마 폰과 함께 맞춰지지는 않아요.</p>';
    setTimeout(function () { var i = $('#pwInput'); if (i) i.focus(); }, 200);
  } else {
    inner.innerHTML =
      '<div class="logo">🏰</div>' +
      '<h1>비밀 아지트</h1>' +
      '<p class="pick2">내 이름을 누르면 <b>내 것만</b> 보여요</p>' +
      '<button class="kidcard yun" data-act="pick" data-who="k1">' +
        '<img src="av-yun.jpg" alt="윤"><div style="flex:1"><div class="kn">윤</div><div class="kg">' + gradeOf('k1') + ' · ' + KIDS.k1.tag + '</div></div><span class="kgo">›</span></button>' +
      '<button class="kidcard bom" data-act="pick" data-who="k2">' +
        '<img src="av-bom.jpg" alt="봄"><div style="flex:1"><div class="kn">봄</div><div class="kg">' + gradeOf('k2') + ' · ' + KIDS.k2.tag + '</div></div><span class="kgo">›</span></button>' +
      '<p style="font-size:11.5px;color:#B39B88;margin-top:14px">용돈 · 퀴즈 · 카페 · 쿠폰은 서로 섞이지 않아요</p>';
  }
  /* 이미 아지트를 쓰던 중에 '바꾸기'로 연 이름 화면이면 뒤로가기로 닫을 수 있게 한 층 */
  if (!was && S.who && !LAYER.gate) { LAYER.gate = true; histPush('gate'); }
}
function hideGate(noHist) {
  var g = $('#gate');
  var was = g.classList.contains('on');
  g.classList.remove('on');
  if (was && LAYER.gate) { LAYER.gate = false; if (!noHist) histDrop(); }
}

/* ---------- 화면 전환 ---------- */
function go(view, noHist) {
  if (!S.who) { showGate('pick'); return; }
  S.view = view;
  document.body.classList.toggle('eb-open', view === 'ebs');   /* 📺 배움방: 넓은 화면에서도 넓혀 보기 */
  if (view !== 'listening' && window.LS && LS.leave) LS.leave();   /* 🎧 영어 듣기 소리 정지 (화면은 이제 없음) */
  $$('.screen').forEach(function (s) { s.classList.remove('on'); });
  var el = $('#view-' + view);
  if (el) el.classList.add('on');
  if (view === 'quiz' && !S.quiz.set) S.quiz.sub = S.quiz.sub || 'korean';
  render();
  window.scrollTo(0, 0);

  /* 뒤로가기: 아지트(맵)가 바닥, 다른 화면은 히스토리 한 층 */
  if (view === 'map') {
    if (LAYER.view) { LAYER.view = false; if (!noHist) histDrop(); }
  } else if (LAYER.view) {
    if (!noHist) histTap('view:' + view);      /* 화면만 바뀜 — 층은 그대로 */
  } else {
    LAYER.view = true;
    if (!noHist) histPush('view:' + view);
  }
}

/* 🎨 아이별 파스텔 테마 — html[data-kid] 로 CSS 변수만 바꾼다 (윤 k1 민트 / 봄 k2 코랄피치) */
function syncTheme() {
  var w = (S && (S.who === 'k1' || S.who === 'k2')) ? S.who : '';
  var root = document.documentElement;
  if (w) {
    if (root.getAttribute('data-kid') !== w) root.setAttribute('data-kid', w);
  } else if (root.hasAttribute('data-kid')) {
    root.removeAttribute('data-kid');
  }
}

function render() {
  if (!S.booted) return;
  syncTheme();
  $$('#tabbar button').forEach(function (b) {
    var v = b.getAttribute('data-view');
    /* 📚 하단 탭 5칸(아지트·배움방·공부방·스피킹·쿠폰) — 공부방 탭은 허브와 그 안의 5개 코너에서 켜진다 */
    b.classList.toggle('on', v === S.view || (v === 'study' && STUDY_SUBS.indexOf(S.view) >= 0));
  });
  if (!S.root || !S.who) return;
  renderMap();
  if (S.view === 'money') renderMoney();
  if (S.view === 'quiz') renderQuiz();
  if (S.view === 'quizpick') renderQuizPick();
  if (S.view === 'dex' && $('#dexBody')) renderPets();
  if (S.view === 'idiom') renderIdiom();
  if (S.view === 'vocab') renderVocab();
  if (S.view === 'voca') renderVoca();
  if (S.view === 'wquiz') renderWquiz();
  if (S.view === 'ebs') renderEbs();
  if (S.view === 'speak') renderSpeak();
  if (S.view === 'study') renderStudy();
  if (S.view === 'coupons') renderCoupons();
}
function renderIdiom() {
  if (window.IDIOM) window.IDIOM.enter();
}
function renderVocab() {
  if (window.HANJA) window.HANJA.enter();
}
function renderVoca() {
  if (window.VOCA) window.VOCA.enter();
}
function renderWquiz() {
  if (window.WQ) window.WQ.enter();
}
function renderListening() {
  if (window.LS) window.LS.enter();
}
function renderEbs() {
  if (window.EBS) window.EBS.enter();
}
function renderSpeak() {
  if (window.SPK) window.SPK.enter();
}

/* ---------- 아지트(맵) ---------- */
function loadInfo(k) {
  var owned = k.pets || {}, n = 0, power = 0;
  Object.keys(owned).forEach(function (id) { n++; power += petLv(owned[id]); });
  /* 예전 ☕ 카페 알바생 레벨은 아지트 힘으로 그대로 남겨 둔다 (기록 보존 → 레벨이 내려가지 않게) */
  var cst = (k.cafe && k.cafe.staff) || {};
  Object.keys(cst).forEach(function (id) {
    power += Math.min(10, Math.max(1, Number(cst[id] && cst[id].lv) || 1));
  });
  var lv = 1;
  for (var i = 0; i < AGIT_LV.length; i++) if (power >= AGIT_LV[i]) lv = i + 1;
  return { count: n, power: power, lv: lv, name: AGIT_NAME[lv - 1], next: AGIT_LV[lv] || null, prev: AGIT_LV[lv - 1] };
}
function renderMap() {
  var k = K(), id = S.who;
  var info = loadInfo(k);
  $('#mapStar').textContent = k.stickers;
  $$('.whochip').forEach(function (b) {
    b.classList.toggle('on', b.getAttribute('data-who') === id);
  });
  renderMapWarn();

  /* 오늘의 요약 — 읽기만 한다 */
  var tkey = today(), qdone = 0;
  ['korean', 'world', 'science'].forEach(function (s) { if ((k.quiz.log || {})[tkey + '|' + s]) qdone++; });
  var idiomDays = 0, idm = (k.idiom && k.idiom.days) || {};
  Object.keys(idm).forEach(function (d) { if (idm[d] && idm[d].learn) idiomDays++; });
  var vdone = (window.HANJA && HANJA.count) ? HANJA.count() : 0;
  var vstars = 0, vs = (k.voca && k.voca.stars) || {};
  Object.keys(vs).forEach(function (x) { if (vs[x]) vstars++; });
  /* 📺 배움방 — 완료한 EBS 강 수 (기록은 k1|k2/ebs 잎 경로에만) */
  var ebsDone = (window.EBS && EBS.totalDone) ? EBS.totalDone(id) : 0;
  var ebsTxt = ebsDone + '강 완료';
  /* 📐 주말 수학 퀴즈 — 예전 쿠폰 장수(k1/k2 wquiz.coupons)는 지우지 않고 보존만 한다.
     오늘 ⭐ 3개를 받았는지는 k.wquiz.lastRewardDay로 본다 (하루 1번 · 토·일) */
  var wqDoneToday = String((k.wquiz && k.wquiz.lastRewardDay) || '') === kstDay();

  /* 🎟️ 오늘 모은 별 — 오늘(한국시간) 실제로 지급된 별만 집계한다 (읽기만 · 저장 안 함)
     · 오늘 퀴즈: k.quiz.log[오늘|과목] (보상받은 첫 통과에만 생기는 기록)
     · 사자성어: k.idiom.lastRewardDay === 오늘 → ⭐ 3개 (하루 1Day)
     · 하루 한 어휘: k.vocab/n{번호}/rewardAt (처음 통과해 별을 받은 그 시점에만 기록, 재풀이로 덮이지 않음)
     · 영단어: k.voca/rewardAt/{트랙d단계} (그 스테이지를 처음 통과해 별을 받은 시점)
     · 수학 퀴즈: k.wquiz.lastRewardDay === 오늘 → ⭐ 3개 (토·일 하루 1번) */
  var tday = kstDay();
  var todayQuiz = 0, qlog = k.quiz.log || {};
  Object.keys(qlog).forEach(function (key) { if (key.indexOf(tday + '|') === 0 && qlog[key]) todayQuiz++; });
  var todayIdiom = String((k.idiom && k.idiom.lastRewardDay) || '') === tday ? 3 : 0;
  var todayVocab = 0, vbook = k.vocab || {};
  Object.keys(vbook).forEach(function (key) {
    if (!/^n\d+$/.test(key)) return;
    var r = vbook[key];
    if (r && r.rewardAt && kstYmd(r.rewardAt) === tday) todayVocab++;
  });
  var todayVoca = 0, vrew = (k.voca && k.voca.rewardAt) || {};
  Object.keys(vrew).forEach(function (key) { if (vrew[key] && kstYmd(vrew[key]) === tday) todayVoca++; });
  var todayMath = String((k.wquiz && k.wquiz.lastRewardDay) || '') === tday ? 3 : 0;
  var todayTotal = todayQuiz + todayIdiom + todayVocab + todayVoca + todayMath;
  var tparts = [];
  if (todayQuiz) tparts.push('퀴즈 ' + todayQuiz);
  if (todayIdiom) tparts.push('사자성어 ' + todayIdiom);
  if (todayVocab) tparts.push('어휘 ' + todayVocab);
  if (todayVoca) tparts.push('영단어 ' + todayVoca);
  if (todayMath) tparts.push('수학 ' + todayMath);
  var todaySub = tparts.length ? tparts.join(' · ') : '오늘 공부를 완료하면 ⭐이 쌓여요';
  var sumStar = '<button class="sumcoupon" data-act="go" data-view="coupons" aria-label="오늘 모은 별">' +
    '<span class="sc-row"><span class="sc-ic">🎟️</span><span class="sc-t">오늘 모은 별</span>' +
    '<span class="sc-n">⭐ ' + todayTotal + '<small>개</small></span>' +
    '<span class="sc-go">›</span></span>' +
    '<span class="sc-b">' + esc(todaySub) + '</span></button>';

  var box = $('#mapSum');
  if (!box) return;
  function cell(v, e, n, val, cls) {
    return '<button' + (cls ? ' class="' + cls + '"' : '') + ' data-act="go" data-view="' + v + '"><span class="si">' + e + ' <span class="sn">' + n + '</span></span>' +
      '<span class="sv">' + val + '</span></button>';
  }
  box.innerHTML =
    '<div class="sumtop"><b>' + esc(KIDS[id].name) + '이의 오늘</b>' +
    '<span>' + gradeOf(id) + ' · Lv.' + info.lv + ' ' + esc(info.name) + '</span></div>' +
    sumStar +
    '<div class="sumgrid">' +
      cell('ebs', '📺', '배움방', esc(ebsTxt), 'ebs-cell') +
      cell('quizpick', '🏛️', '오늘 퀴즈', qdone + ' / 3') +
      cell('idiom', '📚', '사자성어', idiomDays + ' / 30일') +
      cell('vocab', '📖', '하루 한 어휘', vdone + ' / ' + ((window.HANJA_DATA || []).length || 30)) +
      cell('voca', '🌿', '영단어', vstars + '개') +
      cell('wquiz', '📐', '수학 퀴즈', wqDoneToday ? '⭐ 완료' : '⭐ 3개') +
    '</div>';

  /* 오늘의 한 어휘 티저 — 다음에 볼 낱말 */
  var tt = $('#mapTeaser'), hd = window.HANJA_DATA || [];
  if (tt) {
    if (!hd.length) { tt.innerHTML = ''; return; }
    var nx = null;
    for (var i = 0; i < hd.length; i++) {
      if (!(k.vocab && k.vocab['n' + hd[i].no])) { nx = hd[i]; break; }
    }
    var allDone = !nx;
    if (!nx) nx = hd[0];
    var no3 = (nx.no < 100 ? '0' : '') + (nx.no < 10 ? '0' : '') + nx.no;
    tt.innerHTML = '<button class="teaser" data-act="go" data-view="vocab">' +
      '<span class="te">' + nx.emoji + '</span>' +
      '<span class="tt"><span class="ts">' + (allDone ? '📖 하루 한 어휘 · 복습' : '📖 오늘의 한 어휘 · No.' + no3) + '</span>' +
      '<span class="tn">' + esc(nx.verb) + '</span>' +
      '<span class="tc">' + nx.words.slice(0, 4).map(function (w) { return w.w; }).join(' · ') + ' …</span></span>' +
      '<span class="tgo">' + (allDone ? '복습 ▶' : '시작 ▶') + '</span></button>';
  }
}

/* ---------- 🏛️ 한국·세계·과학 선택 ---------- */
function renderQuizPick() {
  var body = $('#qpBody');
  if (!body) return;
  var log = K().quiz.log || {};
  var cards = [
    { id: 'korean', e: '🏛️', n: '한국사', s: '선사 · 삼국 · 고려 · 조선' },
    { id: 'world', e: '🌍', n: '세계사', s: '고대 문명부터 현대까지' },
    { id: 'science', e: '🔬', n: '과학 탐험', s: '우주 · 생물 · 물질 · 에너지' }
  ];
  body.innerHTML = cards.map(function (c) {
    var done = !!log[quizDoneKey(c.id)];
    return '<button class="qpcard ' + c.id + '" data-act="qp-sub" data-sub="' + c.id + '">' +
      '<span class="qe">' + c.e + '</span>' +
      '<span class="qt"><span class="qn">' + c.n + '</span><span class="qs">' + c.s + '</span>' +
      '<span class="qbadge" style="' + (done ? '' : 'display:none') + '">오늘 완료 ⭐</span></span>' +
      '<span class="qgo">›</span></button>';
  }).join('');
}
function renderMapWarn() {
  var box = $('#mapWarn');
  var need = S.root && S.pending && Object.keys(S.pending).length;
  var show = !FB.user;
  if (!box) {
    if (!show) { return; }
    box = document.createElement('div');
    box.id = 'mapWarn';
    box.className = 'warnbar';
    var head = $('.maphead');
    head.insertBefore(box, head.children[1] || null);
  }
  if (!show) { box.remove(); return; }
  box.innerHTML = '<span>🔒 기기에만 저장 중</span><button data-act="unlock-sheet">엄마, 열어주기</button>';
}

/* ---------- 용돈 통장 ---------- */
function txArr(month) {
  var tx = K().money.tx, out = [];
  Object.keys(tx).forEach(function (id) {
    var t = tx[id];
    if (!t || !t.d) return;
    if (t.t === 'in') return;                 /* 지출 전용 통장 — 예전 수입 기록은 목록에 넣지 않는다 */
    if (month && String(t.d).slice(0, 7) !== month) return;
    out.push({ id: id, d: t.d, t: t.t, p: t.p || '', m: t.m || '', a: Number(t.a) || 0, at: t.at || 0 });
  });
  out.sort(function (a, b) { return b.d.localeCompare(a.d) || b.at - a.at; });
  return out;
}
function renderMoney() {
  var name = KIDS[S.who].name;
  var month = S.month, arr = txArr(month), all = txArr(null);
  var out = 0;
  arr.forEach(function (t) { out += t.a; });

  $('#moneyHead').innerHTML =
    '<div class="phead"><div><h2>🪙 용돈 통장</h2><p class="sub">' + esc(name) + '이의 통장</p></div></div>' +
    '<div class="balcard">' +
      '<div class="lbl">이번 달 지출</div>' +
      '<div class="amt">' + nf(out) + '<small>원</small></div>' +
      '<div class="mrow"><div class="mnav"><button data-act="m-prev">◀</button><b>' + monthLabel(month) + '</b><button data-act="m-next">▶</button></div>' +
      '<span class="mcount">기록 ' + arr.length + '건</span></div>' +
    '</div>';

  var html = '';
  if (!arr.length) {
    html += '<div class="empty">' + monthLabel(month) + '에는 기록이 없어요.<br>아래 버튼으로 지출을 적어 보세요!' + '</div>';
  } else {
    var lastDay = '';
    arr.forEach(function (t) {
      if (t.d !== lastDay) { html += '<div class="dayhead">' + dayLabel(t.d) + '</div>'; lastDay = t.d; }
      var main = (t.p || '사용처') + ' · ' + (t.m || '내용');
      html += '<button class="tx out" data-act="tx-open" data-id="' + esc(t.id) + '">' +
        '<span class="tico">🛍️</span>' +
        '<span class="tmid"><span class="tmain">' + esc(main) + '</span>' +
        '<span class="tsub">' + dayLabel(t.d) + '</span></span>' +
        '<span class="tamt">−' + nf(t.a) + '원</span></button>';
    });
  }
  if (all.length > arr.length && month !== ym()) {
    html += '<div style="text-align:center;margin-top:10px"><button class="btn sm ghost" data-act="m-now">이번 달로 돌아가기</button></div>';
  }

  $('#moneyBody').innerHTML = html +
    '<div class="fabrow"><button class="btn out" data-act="m-add">− 지출 적기</button></div>';
}

function openMoneySheet() {
  openSheet(
    '<div class="grab"></div>' +
    '<h3>− 지출 적기</h3>' +
    '<p class="hint">어디서, 뭘 샀는지 적어 주세요</p>' +
    '<label class="fl">어디서 썼어요?</label>' +
    '<input id="fPlace" class="ipt" placeholder="예) 문구점">' +
    '<label class="fl">뭘 샀어요?</label>' +
    '<input id="fMemo" class="ipt" placeholder="예) 샤프">' +
    '<label class="fl">얼마였어요?</label>' +
    '<input id="fAmt" class="ipt" inputmode="numeric" placeholder="예) 2500">' +
    '<label class="fl">언제?</label>' +
    '<input id="fDate" class="ipt" type="date" value="' + today() + '">' +
    '<div class="foot"><button class="btn ghost" data-act="sheet-close">취소</button>' +
    '<button class="btn pri" data-act="m-save">저장</button></div>'
  );
}
function saveTx() {
  var place = ($('#fPlace') && $('#fPlace').value || '').trim();
  var memo = ($('#fMemo') && $('#fMemo').value || '').trim();
  var amtRaw = ($('#fAmt') && $('#fAmt').value || '').replace(/[^0-9]/g, '');
  var date = ($('#fDate') && $('#fDate').value) || today();
  var amt = parseInt(amtRaw, 10);
  if (!place) { toast('어디서 썼는지 적어 주세요'); return; }
  if (!memo) { toast('뭘 샀는지 적어 주세요'); return; }
  if (!amt || amt <= 0) { toast('금액을 숫자로 적어 주세요'); return; }
  var id = rid('t');
  var obj = { d: date, t: 'out', p: place, m: memo, a: amt, at: Date.now() };
  write(S.who + '/money/tx/' + id, obj);
  S.month = String(date).slice(0, 7);
  closeSheet();
  toast('−' + nf(amt) + '원 적었어요');
}
function openTxDetail(id) {
  var t = K().money.tx[id];
  if (!t) return;
  openSheet(
    '<div class="grab"></div>' +
    '<h3>🛍️ 지출</h3>' +
    '<p class="hint">' + dayLabel(t.d) + '</p>' +
    '<div class="card" style="margin-top:8px">' +
      '<div style="font-family:Jua;font-size:25px;color:#D0705F">−' + nf(t.a) + '원</div>' +
      '<div style="margin-top:8px;font-size:14px"><b>' + esc(t.p) + '</b> · ' + esc(t.m) + '</div>' +
    '</div>' +
    '<div class="foot"><button class="btn warn" data-act="tx-del" data-id="' + esc(id) + '">이 기록 지우기</button>' +
    '<button class="btn ghost" data-act="sheet-close">닫기</button></div>'
  );
}
function delTx(id) {
  var t = K().money.tx[id];
  if (!t) { closeSheet(); return; }
  write(S.who + '/money/tx/' + id, null);
  closeSheet();
  toast('기록을 지웠어요');
}

/* ---------- 퀴즈 ---------- */
function quizDoneKey(sub) { return today() + '|' + sub; }
/* 아이별 난이도 세트 — 윤이(k1) 고학년 / 봄이(k2) 저학년. 예전 QUIZ 하나뿐일 때도 동작한다 */
function quizData(sub) {
  var byKid = window.QUIZ_BY_KID && window.QUIZ_BY_KID[S.who];
  if (byKid && byKid[sub]) return byKid[sub];
  return window.QUIZ[sub];
}
function renderQuiz() {
  var k = K();
  var sub = S.quiz.sub;
  var log = k.quiz.log || {};
  var level = S.who === 'k1' ? '고학년' : '저학년';
  var html = '<div class="phead"><div><h2>📚 오늘의 퀴즈</h2><p class="sub">' + esc(KIDS[S.who].name) + '이의 ' + level + ' 문제 · 5문제에 도전!</p></div></div>';
  html += '<div class="subjrow">' + Object.keys(SUBJ).map(function (id) {
    var s = SUBJ[id], done = !!log[quizDoneKey(id)];
    return '<button class="subj ' + s.cls + (id === sub ? ' on' : '') + '" data-act="q-sub" data-sub="' + id + '">' +
      '<span class="se">' + s.emoji + '</span><span class="sn">' + s.name + '</span>' +
      '<span class="ss">' + (done ? '오늘 완료 ⭐' : '도전!') + '</span></button>';
  }).join('') + '</div>';

  if (!S.quiz.set) {
    var done = !!log[quizDoneKey(sub)];
    html += '<div class="qcard quizstart">' +
      '<div class="big">' + SUBJ[sub].emoji + '</div>' +
      '<h3>' + SUBJ[sub].name + ' 5문제</h3>' +
      '<p>' + (done ? '오늘 스티커는 이미 받았어요.<br>연습으로 한 번 더 풀 수 있어요!' : '5문제 중 <b>3개 이상</b> 맞히면<br>⭐ 스티커 1개를 받아요') + '</p>' +
      '<button class="btn pri" style="width:100%" data-act="q-start">' + (done ? '연습으로 풀기' : '시작하기') + '</button>' +
      '</div>';
  } else if (S.quiz.i < S.quiz.set.length) {
    var q = S.quiz.set[S.quiz.i];
    html += '<div class="qcard">' +
      '<div class="progress"><i style="width:' + Math.round((S.quiz.i / S.quiz.set.length) * 100) + '%"></i></div>' +
      '<div class="qtop"><span class="qn">' + (S.quiz.i + 1) + ' / ' + S.quiz.set.length + '</span>' +
      '<span>' + SUBJ[sub].emoji + ' ' + SUBJ[sub].name + '</span>' +
      (S.quiz.practice ? '<span style="margin-left:auto;color:#B39B88">연습</span>' : '') + '</div>' +
      '<div class="qtext">' + esc(q.q) + '</div>' +
      '<div class="opts">' + q.opts.map(function (o, i) {
        var cls = '';
        if (S.quiz.picked >= 0) {
          if (o.ok) cls = ' ok';
          else if (i === S.quiz.picked) cls = ' no';
        }
        return '<button class="opt' + cls + '" data-act="q-pick" data-i="' + i + '"' + (S.quiz.picked >= 0 ? ' disabled' : '') + '>' +
          '<span class="num">' + ['①', '②', '③', '④'][i] + '</span><span>' + esc(o.t) + '</span></button>';
      }).join('') + '</div>' +
      (S.quiz.picked >= 0 ? '<div class="exp"><b>' + (q.opts[S.quiz.picked].ok ? '정답이에요! ' : '아쉬워요. ') + '</b>' + esc(q.e) + '</div>' : '') +
      (S.quiz.picked >= 0 ? '<button class="btn pri" style="width:100%;margin-top:12px" data-act="q-next">' + (S.quiz.i + 1 < S.quiz.set.length ? '다음 문제' : '결과 보기') + '</button>' : '') +
      '</div>';
  } else {
    var r = S.quiz.last || { right: S.quiz.right, total: S.quiz.set.length, sticker: false };
    html += '<div class="qcard result">' +
      '<div class="em">' + (r.right >= 3 ? '🎉' : '💪') + '</div>' +
      '<h3>' + r.right + ' / ' + r.total + ' 문제 맞혔어요</h3>' +
      '<div class="sc">' + (r.sticker ? '⭐ 스티커 1개를 받았어요!' : (r.practice ? '오늘 스티커는 이미 받아서 연습으로 풀었어요.' : '3개 이상 맞히면 스티커를 받을 수 있어요. 한 번 더 도전!')) + '</div>' +
      (r.sticker ? '<button class="btn pri" style="width:100%;margin-bottom:8px" data-act="q-idiom">📚 사자성어 가기</button>' : '') +
      '<button class="btn ghost" style="width:100%" data-act="q-again">한 번 더 풀기</button>' +
      '</div>';
  }
  $('#quizBody').innerHTML = html;
}
function prepQ(q, idx) {
  var opts = q.o.map(function (t, j) { return { t: t, ok: j === q.a }; });
  for (var i = opts.length - 1; i > 0; i--) {
    var r = Math.floor(Math.random() * (i + 1));
    var tmp = opts[i]; opts[i] = opts[r]; opts[r] = tmp;
  }
  return { idx: idx, q: q.q, e: q.e, opts: opts };
}
function startQuiz() {
  var sub = S.quiz.sub;
  var k = K();
  var solved = k.quiz.solved[sub] || {};
  var bank = quizData(sub).qs;
  var all = bank.map(function (q, i) { return i; });
  all.sort(function (a, b) {
    var d = (solved[a] || 0) - (solved[b] || 0);
    if (d) return d;
    return Math.random() - 0.5;
  });
  S.quiz.set = all.slice(0, 5).map(function (i) { return prepQ(bank[i], i); });
  S.quiz.i = 0; S.quiz.right = 0; S.quiz.picked = -1; S.quiz.last = null;
  S.quiz.practice = !!k.quiz.log[quizDoneKey(sub)];
  renderQuiz();
}
function pickOpt(i) {
  if (S.quiz.picked >= 0) return;
  var q = S.quiz.set[S.quiz.i];
  S.quiz.picked = i;
  if (q.opts[i].ok) S.quiz.right++;
  renderQuiz();
}
function nextQ() {
  S.quiz.i++;
  S.quiz.picked = -1;
  if (S.quiz.i >= S.quiz.set.length) finishQuiz();
  else renderQuiz();
}
function finishQuiz() {
  var sub = S.quiz.sub, k = K(), key = quizDoneKey(sub);
  var total = S.quiz.set.length, right = S.quiz.right;
  var practice = !!k.quiz.log[key];
  var upd = {};
  S.quiz.set.forEach(function (q) {
    upd[S.who + '/quiz/solved/' + sub + '/' + q.idx] = (Number((k.quiz.solved[sub] || {})[q.idx]) || 0) + 1;
  });
  var reward = null;
  if (!practice && right >= total - 2) {
    var earned = k.earned + 1, stick = k.stickers + 1;
    upd[S.who + '/quiz/log/' + key] = right;
    upd[S.who + '/earned'] = earned;
    upd[S.who + '/stickers'] = stick;
    reward = { sticker: true };
  }
  S.quiz.last = { right: right, total: total, sticker: !!reward, practice: practice, reward: reward };
  writeMany(upd);
  renderQuiz();
  if (reward) setTimeout(openStickerGain, 420);
}

/* ---------- 스티커 획득 연출 ---------- */
function openStickerGain() {
  openSheet(
    '<div class="grab"></div>' +
    '<div class="hatchbox">' +
      '<div class="starbig">⭐</div>' +
      '<div><span class="newtag">+1</span></div>' +
      '<h3>스티커 1개!</h3>' +
      '<p>퀴즈를 통과했어요!<br>📚 사자성어도 한 Day 도전해 볼까요?</p>' +
    '</div>' +
    '<div class="foot"><button class="btn ghost" data-act="sheet-close">닫기</button>' +
    '<button class="btn pri" data-act="q-idiom">📚 사자성어 가보기</button></div>'
  );
}

/* ---------- 아기 동물 돌봄 (서프라이즈 알 · Lv.1~10) ---------- */
var MAX_LV = 10, FEED_FULL = 18, FEED_HAPPY = 12, PAT_HAPPY = 9;
function petList() { return window.PETS || []; }
function petLv(o) { return o ? Math.min(MAX_LV, Math.max(1, Number(o.lv) || 1)) : 0; }
function petAllMax(k) {
  var list = petList();
  if (!list.length) return false;
  return list.every(function (p) { return petLv(k.pets[String(p.id)]) >= MAX_LV; });
}

function renderPets() {
  var k = K(), info = loadInfo(k), list = petList(), all = list.length, n = info.count;
  var maxed = petAllMax(k);
  var prog = info.next ? Math.min(100, Math.round(((info.power - info.prev) / (info.next - info.prev)) * 100)) : 100;

  var html = '<div class="phead"><div><h2>🐣 아기 동물</h2><p class="sub">' + esc(KIDS[S.who].name) + '이의 서프라이즈 알 12종</p></div>' +
    '<div class="right"><button class="iconbtn" data-act="mom" aria-label="엄마 메뉴">⚙️</button></div></div>';

  /* 서프라이즈 알 카드 */
  var eggSub = maxed ? '12마리 모두 Lv.10 · 최고예요! 👑'
    : (n >= all ? '12종을 다 모았어요 · 보너스 성장' : '스티커 1개 · 아직 없는 친구가 나와요');
  html += '<button class="eggcard' + (k.stickers < 1 || maxed ? ' off' : '') + '" data-act="hatch">' +
      '<span class="eggi">🥚</span>' +
      '<span class="eggtx"><b>' + (maxed ? '모두 다 컸어요!' : '알 부화하기!') + '</b>' +
      '<span>' + eggSub + '</span></span>' +
      '<span class="eggcost">⭐ ' + (maxed ? '—' : '1개') + '</span></button>';

  /* 아지트 레벨 · 도감 · 스티커 */
  html += '<div class="dexstat">' +
    '<div class="lvbadge"><div class="t">아지트 레벨</div><div class="v">Lv.' + info.lv + ' · ' + info.name + '</div>' +
    '<div class="bar"><i style="width:' + prog + '%"></i></div>' +
    '<div class="t" style="margin-top:4px">' + (info.next ? '다음 레벨까지 ' + (info.next - info.power) : '최고 레벨!') + '</div></div>' +
    '<div class="dexcount"><div class="t">도감</div><div class="v">' + n + ' / ' + all + '</div></div>' +
    '<div class="dexcount"><div class="t">스티커</div><div class="v">⭐' + k.stickers + '</div></div>' +
    '</div>';

  html += '<div class="sec-title" style="margin-top:4px">내 아기 동물 <small>' + n + ' / ' + all + '마리</small></div>';

  html += '<div class="petgrid">' + list.map(function (p) {
    var o = k.pets[String(p.id)];
    if (!o) {
      return '<div class="petcard none">' +
        '<div class="ph"><img src="' + p.img + '" alt=""><span class="qmark">?</span></div>' +
        '<div class="pn">???</div>' +
        '<div class="pnone">알에서 만나요</div></div>';
    }
    var lv = petLv(o);
    var full = Math.min(100, Math.max(0, Number(o.full) || 0));
    var happy = Math.min(100, Math.max(0, Number(o.happy) || 0));
    return '<div class="petcard">' +
      '<div class="ph"><img src="' + p.img + '" alt="' + esc(p.name) + '">' +
        '<span class="plvb">Lv.' + lv + '/' + MAX_LV + '</span>' +
        (lv >= MAX_LV ? '<span class="crown">👑</span>' : '') + '</div>' +
      '<div class="pn">' + esc(p.name) + '</div>' +
      '<div class="gauge full"><span class="gl">포만감</span><span class="gb"><i style="width:' + full + '%"></i></span></div>' +
      '<div class="gauge happy"><span class="gl">행복도</span><span class="gb"><i style="width:' + happy + '%"></i></span></div>' +
      '<div class="prow">' +
        (lv >= MAX_LV
          ? '<button class="btn sm ghost pbtn" disabled>👑 다 컸어요</button>'
          : '<button class="btn sm pbtn" data-act="feed" data-id="' + p.id + '">밥 주기 🍓</button>') +
        '<button class="btn sm ghost pbtn" data-act="pat" data-id="' + p.id + '">쓰다듬기 💛</button>' +
      '</div></div>';
  }).join('') + '</div>';

  html += '<p class="phint">🍓 밥 주기는 ⭐ 스티커 1개 · 💛 쓰다듬기는 무료예요</p>' +
    '<div style="text-align:center;margin-top:10px"><button class="btn sm ghost" data-act="go" data-view="quiz">📚 퀴즈 풀고 스티커 모으기</button></div>';

  $('#dexBody').innerHTML = html;
}

function hatchEgg() {
  var k = K(), list = petList();
  if (!list.length) return;
  if (petAllMax(k)) { toast('12마리 모두 Lv.10이에요 · 최고! 👑'); return; }
  if (k.stickers < 1) { toast('스티커가 1개 필요해요 · 퀴즈로 모아 보세요'); return; }
  var ts = Date.now(), upd = {};
  var missing = list.filter(function (p) { return !k.pets[String(p.id)]; });
  upd[S.who + '/stickers'] = k.stickers - 1;

  if (missing.length) {
    var p = missing[Math.floor(Math.random() * missing.length)];
    upd[S.who + '/pets/' + p.id] = { lv: 1, at: ts, last: ts, full: 55, happy: 60 };
    writeMany(upd);
    openMoment(p, 'new');
    return;
  }
  /* 12종을 다 모았으면 가장 어린 친구가 한 살 더 자란다 */
  var low = null;
  list.forEach(function (p2) {
    var o2 = k.pets[String(p2.id)];
    if (petLv(o2) >= MAX_LV) return;
    if (!low || petLv(o2) < petLv(k.pets[String(low.id)])) low = p2;
  });
  if (!low) { toast('12마리 모두 Lv.10이에요 · 최고! 👑'); return; }
  var o = k.pets[String(low.id)];
  upd[S.who + '/pets/' + low.id + '/lv'] = petLv(o) + 1;
  upd[S.who + '/pets/' + low.id + '/full'] = Math.min(100, (Number(o.full) || 0) + FEED_FULL);
  upd[S.who + '/pets/' + low.id + '/happy'] = Math.min(100, (Number(o.happy) || 0) + FEED_HAPPY);
  upd[S.who + '/pets/' + low.id + '/last'] = ts;
  writeMany(upd);
  openMoment(low, 'bonus');
}

function feedPet(id) {
  var k = K(), o = k.pets[String(id)];
  if (!o) return;
  var p = petList().filter(function (x) { return x.id === Number(id); })[0];
  if (!p) return;
  var lv = petLv(o);
  if (lv >= MAX_LV) { toast(p.name + '는 이미 Lv.10 · 왕관을 썼어요 👑'); return; }
  if (k.stickers < 1) { toast('스티커가 1개 필요해요 · 퀴즈로 모아 보세요'); return; }
  var upd = {};
  upd[S.who + '/stickers'] = k.stickers - 1;
  upd[S.who + '/pets/' + id + '/lv'] = lv + 1;
  upd[S.who + '/pets/' + id + '/full'] = Math.min(100, (Number(o.full) || 0) + FEED_FULL);
  upd[S.who + '/pets/' + id + '/happy'] = Math.min(100, (Number(o.happy) || 0) + FEED_HAPPY);
  upd[S.who + '/pets/' + id + '/last'] = Date.now();
  writeMany(upd);
  if (lv + 1 >= MAX_LV) openMoment(p, 'crown');
  else toast('🍓 ' + p.name + '가 Lv.' + (lv + 1) + '이 됐어요!');
}

function patPet(id) {
  var k = K(), o = k.pets[String(id)];
  if (!o) return;
  var p = petList().filter(function (x) { return x.id === Number(id); })[0];
  if (!p) return;
  var happy = Math.min(100, Math.max(0, Number(o.happy) || 0));
  var upd = {};
  upd[S.who + '/pets/' + id + '/happy'] = Math.min(100, happy + PAT_HAPPY);
  upd[S.who + '/pets/' + id + '/last'] = Date.now();
  writeMany(upd);
  toast(happy >= 100 ? '💛 ' + p.name + '는 이미 아주 행복해요' : '💛 ' + p.name + '가 행복해해요');
}

function openMoment(p, mode) {
  var k = K(), lv = petLv(k.pets[String(p.id)]);
  var tag = mode === 'new' ? 'NEW!' : (mode === 'crown' ? '👑 Lv.10' : '🎉 보너스 성장');
  var line = mode === 'new' ? '알에서 나왔어요! Lv.1/' + MAX_LV
    : (mode === 'crown' ? 'Lv.' + MAX_LV + ' 달성 · 왕관을 썼어요!'
      : '12종을 다 모았어요! ' + p.name + '가 한 살 더 컸어요 · Lv.' + lv + '/' + MAX_LV);
  openSheet(
    '<div class="grab"></div>' +
    '<div class="hatchbox">' +
      '<div class="hatchimg"><img src="' + p.img + '" alt=""></div>' +
      '<div><span class="newtag">' + tag + '</span></div>' +
      '<h3>' + esc(p.name) + '</h3>' +
      '<p>' + line + '</p>' +
      '<div class="hdesc">' + esc(p.desc) + '</div>' +
    '</div>' +
    '<div class="foot"><button class="btn pri" data-act="sheet-close">좋아!</button></div>'
  );
}

/* ---------- 쿠폰 ---------- */
function couponList() {
  var c = S.root.coupons || {}, out = [];
  Object.keys(c).forEach(function (id) {
    var v = c[id]; if (!v) return;
    out.push({ id: id, name: v.name || '쿠폰', cost: Number(v.cost) || 1, emoji: v.emoji || '🎟️', at: v.at || 0 });
  });
  out.sort(function (a, b) { return a.cost - b.cost || a.at - b.at; });
  return out;
}
function renderCoupons() {
  var k = K(), list = couponList(), name = KIDS[S.who].name;
  var tickets = [];
  Object.keys(k.tickets || {}).forEach(function (id) {
    var t = k.tickets[id]; if (!t) return;
    tickets.push({ id: id, name: t.name, emoji: t.emoji || '🎟️', cost: t.cost || 0, at: t.at || 0, used: !!t.used });
  });
  tickets.sort(function (a, b) { return b.at - a.at; });
  var usable = tickets.filter(function (t) { return !t.used; });

  var html = '<div class="phead"><div><h2>🎟️ 소원 쿠폰</h2><p class="sub">' + esc(name) + '이의 쿠폰함</p></div>' +
    '<div class="right"><button class="iconbtn" data-act="mom" aria-label="엄마 메뉴">⚙️</button></div></div>';

  html += '<div class="stickerbig"><span class="s1">⭐</span><div><div class="st">내 스티커</div><div class="sv">' + k.stickers + '개</div></div>' +
    '<div class="sr">퀴즈 5개 중 3개 → ⭐ 1개<br>사자성어 1Day → ⭐ 3개</div></div>';

  html += '<div class="sec-title">엄마가 준비한 쿠폰 <small>' + list.length + '개</small></div>';
  if (!list.length) {
    html += '<div class="empty">아직 쿠폰이 없어요.<br>엄마가 ⚙️ 메뉴에서 쿠폰을 만들 수 있어요.</div>';
  } else {
    html += list.map(function (c) {
      var can = k.stickers >= c.cost;
      return '<div class="cp"><span class="ce">' + esc(c.emoji) + '</span>' +
        '<div><div class="cn">' + esc(c.name) + '</div><div class="cc">⭐ 스티커 ' + c.cost + '개 필요</div></div>' +
        '<button class="btn sm cbtn ' + (can ? 'pri' : 'ghost') + '" data-act="c-redeem" data-id="' + esc(c.id) + '"' + (can ? '' : ' disabled') + '>' +
        (can ? '교환' : (c.cost - k.stickers) + '개 더') + '</button></div>';
    }).join('');
  }

  html += '<div class="sec-title">내 쿠폰함 <small>' + (usable.length ? usable.length + '장 사용 가능' : '아직 없어요') + '</small></div>';
  if (!tickets.length) {
    html += '<div class="empty">스티커를 모아 쿠폰으로 바꿔 보세요!</div>';
  } else {
    html += tickets.map(function (t) {
      return '<div class="ticket' + (t.used ? ' used' : '') + '"><span class="te">' + esc(t.emoji) + '</span>' +
        '<div style="flex:1"><div class="tn">' + esc(t.name) + '</div><div class="td">' + dayLabel(ymd(new Date(t.at))) + ' 받음</div></div>' +
        '<button class="btn sm ' + (t.used ? 'ghost' : 'pri') + '" data-act="c-use" data-id="' + esc(t.id) + '">' +
        (t.used ? '사용 완료' : '사용했어요') + '</button></div>';
    }).join('');
  }
  $('#couponBody').innerHTML = html;
}
function redeem(id) {
  var c = couponList().filter(function (x) { return x.id === id; })[0];
  if (!c) return;
  var k = K();
  if (k.stickers < c.cost) { toast('스티커가 ' + (c.cost - k.stickers) + '개 더 필요해요'); return; }
  var tid = rid('k');
  var upd = {};
  upd[S.who + '/stickers'] = k.stickers - c.cost;
  upd[S.who + '/tickets/' + tid] = { name: c.name, emoji: c.emoji, cost: c.cost, at: Date.now(), used: false };
  writeMany(upd);
  openSheet('<div class="grab"></div><div style="text-align:center;padding:8px 0 4px">' +
    '<div style="font-size:52px">' + esc(c.emoji) + '</div>' +
    '<h3>' + esc(c.name) + '</h3>' +
    '<p class="hint">쿠폰을 받았어요! 엄마에게 보여 주세요 😊</p>' +
    '<div class="foot"><button class="btn pri" data-act="sheet-close">좋아!</button></div></div>');
}
function toggleTicket(id) {
  var t = K().tickets[id]; if (!t) return;
  write(S.who + '/tickets/' + id + '/used', !t.used);
  toast(!t.used ? '사용 완료로 표시했어요' : '다시 사용할 수 있게 했어요');
}

/* ---------- 엄마 메뉴 ---------- */
function openMom() {
  if (S.mom) { openMomMenu(); return; }
  openSheet(
    '<div class="grab"></div>' +
    '<h3>👩 엄마 메뉴</h3>' +
    '<p class="hint">엄마만 들어올 수 있어요 (숫자 4자리)</p>' +
    '<input class="ipt pinmask" id="pinInput" type="tel" inputmode="numeric" autocomplete="one-time-code" autocapitalize="off" spellcheck="false" data-lpignore="true" data-1p-ignore="true" data-form-type="other" maxlength="4" placeholder="엄마 비밀번호">' +
    '<div style="height:4px"></div>' +
    (FB.user ? '' : '<button class="btn sm ghost" style="width:100%;margin-top:6px" data-act="unlock-sheet">🔒 가족 암호로 서버 연결하기</button>') +
    '<div class="foot"><button class="btn ghost" data-act="sheet-close">닫기</button>' +
    '<button class="btn pri" data-act="pin-ok">들어가기</button></div>'
  );
  setTimeout(function () { var i = $('#pinInput'); if (i) i.focus(); }, 220);
}
async function checkPin() {
  var v = ($('#pinInput') && $('#pinInput').value || '').trim();
  var hex = '';
  try {
    if (window.crypto && crypto.subtle) {
      var buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v));
      hex = Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
    }
  } catch (e) { hex = ''; }
  var ok = hex ? (hex === PIN_HASH) : (v === atob('MDQyNw=='));
  if (!ok) { toast('비밀번호가 맞지 않아요'); return; }
  S.mom = true;
  openMomMenu();
}
/* ⭐ 별(스티커) 개수 조정 행 — 엄마 메뉴 안에서만 쓴다 (잎 경로 k1|k2/stickers 숫자만 갱신) */
function starEditRow(kidId, n) {
  var kd = KIDS[kidId];
  var nm = kd.name;
  return '<div class="card" data-star-row="' + kidId + '" style="margin:6px 0;padding:8px 10px;display:flex;align-items:center;gap:6px">' +
    '<img src="' + kd.av + '" alt="' + nm + '" style="width:28px;height:28px;border-radius:50%;object-fit:cover;flex:0 0 auto">' +
    '<b style="font-size:13.5px;flex:0 0 auto;min-width:14px">' + nm + '</b>' +
    '<button class="btn sm ghost" data-act="star-minus" data-kid="' + kidId + '" aria-label="' + nm + ' 별 1개 빼기" style="padding:6px 7px;font-size:12.5px;flex:0 0 auto">－1</button>' +
    '<input class="ipt" id="starInput-' + kidId + '" data-star-input="' + kidId + '" type="number" min="0" step="1" inputmode="numeric" value="' + n + '" aria-label="' + nm + ' 별 개수" style="flex:1 1 0;min-width:0;width:0;padding:7px 4px;text-align:center;font-size:14px">' +
    '<button class="btn sm ghost" data-act="star-plus" data-kid="' + kidId + '" aria-label="' + nm + ' 별 1개 더하기" style="padding:6px 7px;font-size:12.5px;flex:0 0 auto">＋1</button>' +
    '<button class="btn sm pri" data-act="star-save" data-kid="' + kidId + '" style="padding:6px 9px;font-size:12.5px;flex:0 0 auto">저장</button>' +
    '</div>';
}
function openMomMenu() {
  var list = couponList();
  var yun = kidOf('k1'), bom = kidOf('k2');
  var html = '<div class="grab"></div>' +
    '<h3>👩 엄마 메뉴</h3>' +
    '<p class="hint">소원 쿠폰을 만들고 · 고치고 · 지울 수 있어요</p>' +
    '<div class="card" style="margin:8px 0 4px;display:flex;gap:10px;align-items:center;font-size:12.5px">' +
      '<img src="av-yun.jpg" style="width:30px;height:30px;border-radius:50%;object-fit:cover"><b>윤</b> ⭐<span id="momStar-k1">' + yun.stickers + '</span> · ⚡Lv.' + loadInfo(yun).lv +
      '<span style="color:#DCD2C4">|</span>' +
      '<img src="av-bom.jpg" style="width:30px;height:30px;border-radius:50%;object-fit:cover"><b>봄</b> ⭐<span id="momStar-k2">' + bom.stickers + '</span> · ⚡Lv.' + loadInfo(bom).lv +
    '</div>' +
    '<div class="sec-title">⭐ 별(스티커) 개수 조정 <small>엄마만</small></div>' +
    starEditRow('k1', yun.stickers) + starEditRow('k2', bom.stickers) +
    '<p class="hint" style="font-size:11.5px;margin:8px 0 0">그 아이의 별(스티커) 개수만 바꿔요 · 용돈·퀴즈·사자성어 등 다른 기록은 그대로!</p>';

  html += '<label class="fl">새 쿠폰 이름</label>' +
    '<input class="ipt" id="cName" placeholder="예) 아이스크림 먹기">' +
    '<label class="fl">필요한 스티커</label>' +
    '<input class="ipt" id="cCost" inputmode="numeric" value="5">' +
    '<label class="fl">그림 고르기</label>' +
    '<div class="pillrow" id="cEmoji">' + EMOJI_PICK.map(function (e, i) {
      return '<button data-act="c-emoji" data-e="' + e + '" style="font-size:17px;padding:5px 9px">' + e + '</button>';
    }).join('') + '</div>' +
    '<div style="height:10px"></div>' +
    '<button class="btn pri" style="width:100%" data-act="mom-add">＋ 쿠폰 만들기</button>';

  html += '<div class="sec-title">쿠폰 목록 <small>' + list.length + '개</small></div>';
  if (!list.length) html += '<div class="empty">쿠폰이 없어요.</div>';
  else html += list.map(function (c) {
    return '<div class="cp"><span class="ce">' + esc(c.emoji) + '</span>' +
      '<div><div class="cn">' + esc(c.name) + '</div><div class="cc">⭐ ' + c.cost + '개</div></div>' +
      '<div class="cacts">' +
      '<button class="btn sm ghost" data-act="mom-edit" data-id="' + esc(c.id) + '">✏️ 수정</button>' +
      '<button class="btn sm warn" data-act="mom-del" data-id="' + esc(c.id) + '">지우기</button></div></div>';
  }).join('');

  html += '<div class="sec-title">📚 사자성어 기록 <small>엄마만</small></div>' +
    '<div style="display:flex;gap:8px">' +
    '<button class="btn sm ghost" style="flex:1" data-act="mom-ia-reset" data-kid="k1">📚 윤 사자성어 초기화</button>' +
    '<button class="btn sm ghost" style="flex:1" data-act="mom-ia-reset" data-kid="k2">📚 봄 사자성어 초기화</button>' +
    '</div>' +
    '<p class="hint" style="font-size:11.5px;margin:8px 0 0">그 아이의 사자성어·속담 기록만 지워요 · 스티커·용돈·퀴즈는 그대로!</p>' +
    '<div class="sec-title">🌿 영단어 기록 <small>엄마만</small></div>' +
    '<div style="display:flex;gap:8px">' +
    '<button class="btn sm ghost" style="flex:1" data-act="mom-vc-reset" data-kid="k1">🌿 윤 영단어 초기화</button>' +
    '<button class="btn sm ghost" style="flex:1" data-act="mom-vc-reset" data-kid="k2">🌿 봄 영단어 초기화</button>' +
    '</div>' +
    '<p class="hint" style="font-size:11.5px;margin:8px 0 0">그 아이의 영단어 탐험 기록(별·스테이지·오답)만 지워요 · 스티커·용돈·사자성어는 그대로!</p>' +
    '<div class="sec-title">📖 하루 한 어휘 기록 <small>엄마만</small></div>' +
    '<div style="display:flex;gap:8px">' +
    '<button class="btn sm ghost" style="flex:1" data-act="mom-hj-reset" data-kid="k1">📖 윤 어휘 초기화</button>' +
    '<button class="btn sm ghost" style="flex:1" data-act="mom-hj-reset" data-kid="k2">📖 봄 어휘 초기화</button>' +
    '</div>' +
    '<p class="hint" style="font-size:11.5px;margin:8px 0 0">그 아이의 하루 한 어휘 기록(완료·퀴즈 점수)만 지워요 · 스티커·용돈·사자성어·영단어는 그대로!</p>';

  html += '<div class="foot"><button class="btn ghost" data-act="sheet-close">닫기</button></div>';
  openSheet(html);
  S.momSel = EMOJI_PICK[0];
  $$('#cEmoji button').forEach(function (b) {
    if (b.getAttribute('data-e') === S.momSel) b.style.background = '#E6F4EC';
  });
}
/* 사자성어·속담 기록만 초기화 — 그 아이의 k1|k2/idiom 잎만 지운다 */
function askIdiomReset(kidId) {
  var nm = kidId === 'k1' ? '윤' : '봄';
  openSheet('<div class="grab"></div><h3>📚 ' + nm + ' 사자성어 초기화</h3>' +
    '<p class="hint">' + nm + '의 사자성어·속담 기록만 초기화할까요?<br>스티커·용돈·퀴즈는 그대로 남아요.</p>' +
    '<div class="foot"><button class="btn ghost" data-act="mom-back">취소</button>' +
    '<button class="btn warn" data-act="mom-ia-reset-yes" data-kid="' + kidId + '">초기화</button></div>');
}
function doIdiomReset(kidId) {
  var nm = kidId === 'k1' ? '윤' : '봄';
  write(kidId + '/idiom', null);      /* 잎 경로만 — 스티커·용돈·퀴즈는 그대로 */
  closeSheet();
  renderMap();
  renderIdiom();
  toast(nm + ' 사자성어·속담 기록을 초기화했어요');
}
/* 영단어 탐험 기록만 초기화 — 그 아이의 k1|k2/voca 잎만 지운다 */
function askVocaReset(kidId) {
  var nm = kidId === 'k1' ? '윤' : '봄';
  openSheet('<div class="grab"></div><h3>🌿 ' + nm + ' 영단어 초기화</h3>' +
    '<p class="hint">' + nm + '의 영단어 탐험 기록만 초기화할까요?<br>스티커·용돈·사자성어는 그대로 남아요.</p>' +
    '<div class="foot"><button class="btn ghost" data-act="mom-back">취소</button>' +
    '<button class="btn warn" data-act="mom-vc-reset-yes" data-kid="' + kidId + '">초기화</button></div>');
}
function doVocaReset(kidId) {
  var nm = kidId === 'k1' ? '윤' : '봄';
  write(kidId + '/voca', null);      /* 잎 경로만 — 스티커·용돈·사자성어는 그대로 */
  closeSheet();
  if (window.VOCA && VOCA.refreshHome) VOCA.refreshHome(); else renderVoca();
  toast(nm + ' 영단어 탐험 기록을 초기화했어요');
}
/* 📖 하루 한 어휘 기록만 초기화 — 그 아이의 k1|k2/vocab 잎만 지운다 */
function askHanjaReset(kidId) {
  var nm = kidId === 'k1' ? '윤' : '봄';
  openSheet('<div class="grab"></div><h3>📖 ' + nm + ' 하루 한 어휘 초기화</h3>' +
    '<p class="hint">' + nm + '의 하루 한 어휘 기록(완료·퀴즈 점수)만 초기화할까요?<br>스티커·용돈·사자성어·영단어는 그대로 남아요.</p>' +
    '<div class="foot"><button class="btn ghost" data-act="mom-back">취소</button>' +
    '<button class="btn warn" data-act="mom-hj-reset-yes" data-kid="' + kidId + '">초기화</button></div>');
}
function doHanjaReset(kidId) {
  var nm = kidId === 'k1' ? '윤' : '봄';
  write(kidId + '/vocab', null);     /* 잎 경로만 — 다른 기록은 그대로 */
  closeSheet();
  if (window.HANJA && HANJA.refreshHome) HANJA.refreshHome();
  renderMap();
  toast(nm + ' 하루 한 어휘 기록을 초기화했어요');
}
/* ⭐ 별(스티커) 개수 바꾸기 — 그 아이의 k1|k2/stickers 잎만 숫자로 갱신한다 (다른 기록은 그대로) */
function syncStarUI(kidId) {
  var k = kidOf(kidId);
  var n = k ? k.stickers : 0;
  var st = $('#momStar-' + kidId);
  if (st) st.textContent = n;
  var inp = $('#starInput-' + kidId);
  if (inp) inp.value = n;
  var ms = $('#mapStar');
  if (ms && S.who) ms.textContent = K().stickers;
  if (S.who) renderMap();
}
function setKidStickers(kidId, n) {
  if (!KIDS[kidId]) return false;
  n = Math.floor(Number(n));
  if (!isFinite(n) || n < 0) { toast('0 이상의 정수를 넣어 주세요'); return false; }
  if (n === 0) n = 0;
  var k = kidOf(kidId);
  if (!k) return false;
  var nm = KIDS[kidId].name;
  if (k.stickers !== n) {
    var upd = {};
    upd[kidId + '/stickers'] = n;     /* 잎 경로만 — 다른 기록은 절대 건드리지 않는다 */
    writeMany(upd);
  }
  syncStarUI(kidId);
  toast(nm + '이 별 ' + n + '개로 바꿨어요!');
  return true;
}
function stepStickers(kidId, delta) {
  var k = kidOf(kidId);
  if (!k) return;
  var cur = Number(k.stickers) || 0;
  var next = cur + delta;
  if (next < 0) { toast('별은 0개보다 적어질 수 없어요'); syncStarUI(kidId); return; }
  setKidStickers(kidId, next);
}
function saveStickerInput(kidId) {
  var inp = $('#starInput-' + kidId);
  var raw = inp ? String(inp.value == null ? '' : inp.value).trim() : '';
  var n = Number(raw);
  if (raw === '' || !isFinite(n) || Math.floor(n) !== n || n < 0) {
    toast('0 이상의 정수를 넣어 주세요');
    return;
  }
  setKidStickers(kidId, n);
}
function addCoupon() {
  var name = ($('#cName') && $('#cName').value || '').trim();
  var cost = parseInt((($('#cCost') && $('#cCost').value) || '').replace(/[^0-9]/g, ''), 10);
  if (!name) { toast('쿠폰 이름을 적어 주세요'); return; }
  if (!cost || cost <= 0) { toast('필요한 스티커 수를 적어 주세요'); return; }
  var id = rid('c');
  var upd = {};
  upd['coupons/' + id] = { name: name, cost: cost, emoji: S.momSel || '🎟️', at: Date.now() };
  writeMany(upd);
  toast('쿠폰을 만들었어요');
  openMomMenu();
}
function openCouponEdit(id) {
  var c = couponList().filter(function (x) { return x.id === id; })[0];
  if (!c) { openMomMenu(); return; }
  S.editSel = c.emoji;
  var picks = EMOJI_PICK.slice();
  if (c.emoji && picks.indexOf(c.emoji) < 0) picks.unshift(c.emoji);
  openSheet(
    '<div class="grab"></div>' +
    '<h3>✏️ 쿠폰 수정</h3>' +
    '<p class="hint">이름 · 필요한 스티커 · 그림을 바꿀 수 있어요</p>' +
    '<label class="fl">쿠폰 이름</label>' +
    '<input class="ipt" id="eName" value="' + esc(c.name) + '" placeholder="예) 아이스크림 먹기">' +
    '<label class="fl">필요한 스티커</label>' +
    '<input class="ipt" id="eCost" inputmode="numeric" value="' + c.cost + '">' +
    '<label class="fl">그림 고르기</label>' +
    '<div class="pillrow" id="eEmoji">' + picks.map(function (e) {
      return '<button data-act="e-emoji" data-e="' + e + '" style="font-size:17px;padding:5px 9px">' + e + '</button>';
    }).join('') + '</div>' +
    '<div class="foot"><button class="btn ghost" data-act="mom-back">취소</button>' +
    '<button class="btn pri" data-act="mom-edit-save" data-id="' + esc(id) + '">저장</button></div>'
  );
  paintEmoji('#eEmoji', S.editSel);
}
function paintEmoji(sel, val) {
  $$(sel + ' button').forEach(function (b) {
    b.style.background = b.getAttribute('data-e') === val ? '#E6F4EC' : '#F7F0E6';
  });
}
function saveCouponEdit(id) {
  var cur = couponList().filter(function (x) { return x.id === id; })[0];
  if (!cur) { openMomMenu(); return; }
  var name = ($('#eName') && $('#eName').value || '').trim();
  var cost = parseInt((($('#eCost') && $('#eCost').value) || '').replace(/[^0-9]/g, ''), 10);
  if (!name) { toast('쿠폰 이름을 적어 주세요'); return; }
  if (!cost || cost <= 0) { toast('필요한 스티커 수를 적어 주세요'); return; }
  var emoji = S.editSel || cur.emoji || '🎟️';
  var upd = {};
  /* 잎 경로만 바꾼다 — 쿠폰의 다른 값과 아이들 쿠폰함은 그대로 */
  upd['coupons/' + id + '/name'] = name;
  upd['coupons/' + id + '/cost'] = cost;
  upd['coupons/' + id + '/emoji'] = emoji;
  writeMany(upd);
  toast('쿠폰을 고쳤어요');
  openMomMenu();
}
function delCoupon(id) {
  write('coupons/' + id, null);
  toast('쿠폰을 지웠어요');
  openMomMenu();
}
function maybeSeedCoupons() {
  if (!S.root) return;
  /* 문 여는 화면(이름 고르기·가족 암호)이 열려 있으면 아직 시드하지 않는다 */
  var gate = $('#gate');
  if (gate && gate.classList.contains('on')) return;
  /* 원격 데이터 첫 수신 전에 빈 값으로 기본 쿠폰을 심으면 공용 DB에 겹쳐 버린다 */
  if (FB.user && !S.loaded) return;
  var c = S.root.coupons || {};
  if (Object.keys(c).length) return;
  try { if (localStorage.getItem(SEED_KEY)) return; } catch (e) { }
  var upd = {};
  DEF_COUPONS.forEach(function (x) { upd['coupons/' + x.id] = { name: x.name, cost: x.cost, emoji: x.emoji, at: Date.now() }; });
  try { localStorage.setItem(SEED_KEY, '1'); } catch (e) { }
  writeMany(upd);
}

/* ---------- 시트/모달 ---------- */
function openSheet(html) {
  var sh = $('#sheet');
  var was = sh.classList.contains('on');
  sh.innerHTML = html;
  sh.classList.add('on');
  $('#backdrop').classList.add('on');
  /* 시트가 새로 열릴 때만 히스토리 한 층 (안에서 내용만 바뀌면 그대로) */
  if (!was && !LAYER.sheet) { LAYER.sheet = true; histPush('sheet'); }
}
function closeSheet(noHist) {
  var sh = $('#sheet');
  var was = sh.classList.contains('on');
  sh.classList.remove('on');
  $('#backdrop').classList.remove('on');
  if (was && LAYER.sheet) { LAYER.sheet = false; if (!noHist) histDrop(); }
}
function closeModal() { $('#pmodal').classList.remove('on'); }

/* ---------- 윤봄패밀리 — 앱 안에서 열고 뒤로가기로 아지트 복귀 ---------- */
/* iframe 안 이동은 부모 히스토리에 칸을 더하지 않도록 replace로 바꿔 끼운다 */
function avGo(url) {
  var f = $('#avFrame');
  if (!f) return;
  try { f.contentWindow.location.replace(url); }
  catch (e) { f.src = url; }
}
function openApp() {
  var v = $('#appView');
  if (!v) { window.open(DASH_URL, '_blank', 'noopener'); return; }
  if (LAYER.app) return;
  LAYER.app = true;
  histPush('app');
  $('#avTitle').textContent = '윤봄패밀리';
  $('#avExt').href = DASH_URL;
  avGo(DASH_URL);
  v.classList.add('on');
  document.body.classList.add('appon');
  $$('#tabbar button').forEach(function (b) { b.classList.remove('on'); });
}
function closeApp(noHist) {
  var v = $('#appView');
  if (!v || !v.classList.contains('on')) return;
  v.classList.remove('on');
  document.body.classList.remove('appon');
  avGo('about:blank');                     /* 소리·메모리 남지 않게 걷어 낸다 */
  $$('#tabbar button').forEach(function (b) {
    b.classList.toggle('on', b.getAttribute('data-view') === S.view);
  });
  if (LAYER.app) { LAYER.app = false; if (!noHist) histDrop(); }
}

/* ---------- 안드로이드 뒤로가기 — 앱이 꺼지지 않고 한 칸씩 되돌아오기 ---------- */
/* 화면 한 층마다 히스토리 칸을 하나 쌓아 두고, 뒤로가기(popstate)가 오면
   가장 위 층(앱 뷰어 → 시트 → 이름 고르기 → 서브 화면)만 닫는다. */
function histPush(kind) {
  try { history.pushState({ agit: kind }, ''); HIST.n++; } catch (e) { }
}
function histTap(kind) {
  try { if (history.state && history.state.agit) history.replaceState({ agit: kind }, ''); } catch (e) { }
}
function histDrop() {
  if (HIST.n <= 0) return;
  HIST.n--;
  HIST.silent++;
  try { history.back(); } catch (e) { HIST.silent = Math.max(0, HIST.silent - 1); return; }
  /* popstate가 오지 않는 경우(앱 뷰어 안 이동 등)의 안전판 */
  setTimeout(function () { if (HIST.silent > 0) HIST.silent--; }, 800);
}
window.addEventListener('popstate', function () {
  if (HIST.silent > 0) { HIST.silent--; return; }   /* 우리가 스스로 닫은 것 — 화면 정리는 이미 끝 */
  if (HIST.n > 0) HIST.n--;
  if (window.IDIOM && IDIOM.pop && IDIOM.pop()) return;   /* 📚 사자성어 학습 화면 한 칸 닫기 */
  if (window.VG && VG.pop && VG.pop()) return;            /* 🎮 영단어 게임 화면 한 칸 닫기 */
  if (window.VOCA && VOCA.pop && VOCA.pop()) return;      /* 🌿 영단어 탐험 화면 한 칸 닫기 */
  if (window.HANJA && HANJA.pop && HANJA.pop()) return;   /* 📖 하루 한 어휘 화면 한 칸 닫기 */
  if (window.WQ && WQ.pop && WQ.pop()) return;            /* 📐 주말 수학 퀴즈 화면 한 칸 닫기 */
  if (window.VACA && VACA.pop && VACA.pop()) return;      /* ✨ 슬기로운 겨울방학 화면 닫기 */
  if (window.LS && LS.pop && LS.pop()) return;            /* 🎧 영어 듣기 화면 한 칸 닫기 */
  if (LAYER.app) { closeApp(true); return; }
  if (LAYER.sheet) { closeSheet(true); return; }
  if (LAYER.gate) { hideGate(true); return; }
  /* 📚 공부방 안 5개 코너에서 뒤로가기 → 공부방 허브로(층 하나 유지), 그 다음 뒤로가기 → 아지트(맵) */
  if (LAYER.view) {
    if (STUDY_SUBS.indexOf(S.view) >= 0) { go('study', true); histPush('view:study'); return; }
    go('map', true); return;
  }
});

/* ---------- 이벤트 ---------- */
document.addEventListener('click', function (ev) {
  var el = ev.target.closest ? ev.target.closest('[data-act]') : null;
  if (!el) return;
  var act = el.getAttribute('data-act');
  switch (act) {
    case 'go': go(el.getAttribute('data-view')); break;
    case 'vac-open': if (window.VACA) VACA.open(); break;
    case 'family': openApp(); break;
    case 'av-back': closeApp(); break;
    case 'switch': showGate('pick'); break;
    case 'who': {
      var wid = el.getAttribute('data-who');
      if (!KIDS[wid] || wid === S.who) break;
      S.who = wid;
      syncTheme();   /* 아이 전환 즉시 화면 전체 테마 전환 */
      S.quiz.set = null; S.quiz.i = 0; S.quiz.right = 0; S.quiz.picked = -1; S.quiz.last = null;   /* 아이가 바뀌면 풀던 문제를 비운다(난이도 세트가 다르므로) */
      try { localStorage.setItem(WHO_KEY, S.who); } catch (e) { }
      if (S.view === 'map') { renderMap(); }
      else if (S.view === 'study') { render(); }   /* 📚 공부방: 화면에 머문 채로 아이 테마·진행도만 바꾼다 */
      else { go('map'); }
      toast(KIDS[wid].name + '이 아지트로 바꿨어요');
      break;
    }
    case 'qp-sub': {
      S.quiz.sub = el.getAttribute('data-sub');
      S.quiz.set = null; S.quiz.i = 0; S.quiz.right = 0;
      S.quiz.picked = -1; S.quiz.last = null;
      go('quiz');
      break;
    }
    case 'pick':
      S.who = el.getAttribute('data-who');
      S.quiz.set = null; S.quiz.i = 0; S.quiz.right = 0; S.quiz.picked = -1; S.quiz.last = null;
      try { localStorage.setItem(WHO_KEY, S.who); } catch (e) { }
      hideGate(); S.view = 'map'; go('map'); maybeSeedCoupons(); break;

    case 'unlock': {
      var pw = ($('#pwInput') && $('#pwInput').value) || '';
      if (!pw) { toast('가족 암호를 넣어 주세요'); break; }
      el.disabled = true; el.textContent = '여는 중…';
      signInFamily(pw).then(function () {
        S.authed = true; S.retry = 0;
        closeSheet();
        hideGate();
        scheduleFlush(200);
        toast('연결됐어요!');
        if (!S.who) showGate('pick'); else go(S.view === 'map' ? 'map' : S.view);
        renderMapWarn();
        maybeSeedCoupons();
      }).catch(function (e) {
        el.disabled = false; el.textContent = '열기';
        toast(authMsg(e));
      });
      break;
    }
    case 'skip':
      hideGate();
      if (!S.who) showGate('pick'); else { S.view = 'map'; go('map'); }
      maybeSeedCoupons();
      break;
    case 'unlock-sheet':
      openSheet('<div class="grab"></div><h3>🔒 가족 암호</h3><p class="hint">엄마가 가족 암호를 넣으면 폰끼리 함께 저장돼요</p>' +
        '<input class="ipt" id="pwInput" type="password" inputmode="numeric" placeholder="가족 암호">' +
        '<div class="foot"><button class="btn ghost" data-act="sheet-close">닫기</button>' +
        '<button class="btn pri" data-act="unlock">열기</button></div>');
      break;

    case 'm-prev': S.month = shiftMonth(S.month, -1); renderMoney(); break;
    case 'm-next': S.month = shiftMonth(S.month, 1); renderMoney(); break;
    case 'm-now': S.month = ym(); renderMoney(); break;
    case 'm-add': openMoneySheet(); break;
    case 'm-save': saveTx(); break;
    case 'tx-open': openTxDetail(el.getAttribute('data-id')); break;
    case 'tx-del': delTx(el.getAttribute('data-id')); break;

    case 'q-sub':
      if (S.quiz.set && S.quiz.i < S.quiz.set.length) { /* 문제 푸는 중이면 그대로 */ }
      S.quiz.sub = el.getAttribute('data-sub');
      S.quiz.set = null; S.quiz.picked = -1; S.quiz.last = null;
      renderQuiz(); break;
    case 'q-start': startQuiz(); break;
    case 'q-pick': pickOpt(Number(el.getAttribute('data-i'))); break;
    case 'q-next': nextQ(); break;
    case 'q-again': S.quiz.set = null; S.quiz.last = null; renderQuiz(); break;
    case 'q-idiom':
      closeSheet();
      if (S.view !== 'idiom') go('idiom');
      break;
    case 'q-egg':
      closeSheet();
      if (S.view !== 'idiom') go('idiom');
      break;

    case 'hatch': hatchEgg(); break;
    case 'feed': feedPet(el.getAttribute('data-id')); break;
    case 'pat': patPet(el.getAttribute('data-id')); break;

    case 'c-redeem': redeem(el.getAttribute('data-id')); break;
    case 'c-use': toggleTicket(el.getAttribute('data-id')); break;

    case 'mom': openMom(); break;
    case 'pin-ok': checkPin(); break;
    case 'mom-add': addCoupon(); break;
    case 'mom-del': delCoupon(el.getAttribute('data-id')); break;
    case 'mom-edit': openCouponEdit(el.getAttribute('data-id')); break;
    case 'mom-edit-save': saveCouponEdit(el.getAttribute('data-id')); break;
    case 'mom-back': openMomMenu(); break;
    case 'star-minus': stepStickers(el.getAttribute('data-kid'), -1); break;
    case 'star-plus': stepStickers(el.getAttribute('data-kid'), 1); break;
    case 'star-save': saveStickerInput(el.getAttribute('data-kid')); break;
    case 'mom-ia-reset': askIdiomReset(el.getAttribute('data-kid')); break;
    case 'mom-ia-reset-yes': doIdiomReset(el.getAttribute('data-kid')); break;
    case 'mom-vc-reset': askVocaReset(el.getAttribute('data-kid')); break;
    case 'mom-vc-reset-yes': doVocaReset(el.getAttribute('data-kid')); break;
    case 'mom-hj-reset': askHanjaReset(el.getAttribute('data-kid')); break;
    case 'mom-hj-reset-yes': doHanjaReset(el.getAttribute('data-kid')); break;
    case 'c-emoji': {
      S.momSel = el.getAttribute('data-e');
      $$('#cEmoji button').forEach(function (b) { b.style.background = '#F7F0E6'; });
      el.style.background = '#E6F4EC';
      break;
    }
    case 'e-emoji': {
      S.editSel = el.getAttribute('data-e');
      paintEmoji('#eEmoji', S.editSel);
      break;
    }
    case 'sheet-close': closeSheet(); break;
  }
});
document.addEventListener('keydown', function (ev) {
  if ((ev.key === 'Enter' || ev.key === ' ') && ev.target && ev.target.id === 'winterDday') {
    ev.preventDefault();
    if (window.VACA) VACA.open();
    return;
  }
  if (ev.key !== 'Enter') return;
  if (ev.target.getAttribute && ev.target.getAttribute('data-star-input')) {
    ev.preventDefault();
    saveStickerInput(ev.target.getAttribute('data-star-input'));
    return;
  }
  if (ev.target.id === 'pwInput') { var b = $('[data-act="unlock"]'); if (b) b.click(); }
  if (ev.target.id === 'pinInput') { var p = $('[data-act="pin-ok"]'); if (p) p.click(); }
});

/* ---------- 🎄 겨울방학 디데이 배너 (12-21) — 오늘 날짜 기준 자동
   · 방학식 2026-12-24(목) · 방학 기간 2026-12-25(금)~2027-01-27(수) 34일·평일 24일 · 개학식 2027-01-28(목) · 종업식 2027-02-12(금)
   · 순수 화면 표시만 — 저장·전송 없음 (agit/yunbom_agit_v1 건드리지 않음) */
function renderWinterDday() {
  var el = $('#winterDday'); if (!el) return;
  function dnum(y, m, d) { return Math.round(Date.UTC(y, m - 1, d) / 86400000); }
  var START = dnum(2026, 12, 24), BACK = dnum(2027, 1, 28), END = dnum(2027, 2, 12);
  var VSTART = dnum(2026, 12, 25), VEND = dnum(2027, 1, 27);   /* 방학은 12/25(금)부터 1/27(수)까지 */
  var TOTAL = BACK - START, VTOTAL = VEND - VSTART + 1, WEEKDAYS = 0, i;
  for (i = 0; i < VTOTAL; i++) {
    var wd = new Date((VSTART + i) * 86400000).getUTCDay();
    if (wd >= 1 && wd <= 5) WEEKDAYS++;
  }
  var tn = new Date();
  var t = dnum(tn.getFullYear(), tn.getMonth() + 1, tn.getDate());
  if (t > END) { el.hidden = true; el.innerHTML = ''; return; }
  var icon, badge, isLong = false, title, hl;
  if (t < START) {
    var dd = START - t;
    icon = '❄️'; badge = 'D-' + dd; title = '겨울방학 D-' + dd + ' · 12월 24일(목) 방학식!'; hl = 'start';
  } else if (t === START) {
    icon = '❄️'; badge = 'D-DAY'; isLong = true;
    title = '오늘 방학식! 🎄 · 1월 28일(목) 개학식까지 ' + TOTAL + '일'; hl = 'back';
  } else if (t < BACK) {
    var n = t - START, d2 = BACK - t;
    icon = '❄️'; badge = 'D-' + d2; title = '겨울방학 ' + n + '일째 · 개학까지 D-' + d2; hl = 'back';
  } else if (t === BACK) {
    icon = '🎒'; badge = '개학'; isLong = true;
    title = '오늘 개학식! 🎒 · 종업식까지 D-' + (END - BACK); hl = 'end';
  } else if (t < END) {
    var d3 = END - t;
    icon = '🎒'; badge = 'D-' + d3; title = '종업식 D-' + d3 + ' · 2월 12일(금)'; hl = 'end';
  } else {
    icon = '🎓'; badge = '종업'; isLong = true;
    title = '오늘 종업식! 🎓 · 봄방학 시작'; hl = 'end';
  }
  var items = [
    ['start', '12월 24일(목) 방학식'],
    ['back', '1월 28일(목) 개학식'],
    ['end', '2월 12일(금) 종업식']
  ];
  var sub = items.map(function (it) {
    return it[0] === hl ? '<b>' + it[1] + '</b>' : it[1];
  }).join('<i>·</i>');
  el.hidden = false;
  el.innerHTML = '<div class="wdb-in">'
    + '<div class="wdb-period">방학기간: <b>2026.12.25(금)</b> - <b>2027.01.27(수)</b> · 방학 ' + VTOTAL + '일 · 평일 ' + WEEKDAYS + '일</div>'
    + '<div class="wdb-main">'
    +   '<span class="wdb-ico" aria-hidden="true">' + icon + '</span>'
    +   '<div class="wdb-title">' + title + '</div>'
    +   '<span class="wdb-badge' + (isLong ? ' long' : '') + '">' + badge + '</span>'
    + '</div>'
    + '<div class="wdb-sub">' + sub + '</div>'
    + '<div class="wdb-go"><span class="wdb-cue">✨ 슬기로운 방학 보기 ›</span></div>'
    + '</div>';
}

/* ---------- 📚 공부방 허브 (2026-12-26 · agit-v72) ---------- */
/* 예전 메인 맵의 5개 말풍선(주말 수학 퀴즈·하루 한 어휘·사자성어·한국·세계·과학·영단어 탐험)이
   공부방 하나로 모였다 — 각 코너 화면은 그대로이고 뒤로가기만 공부방으로 돌아온다.
   진행도는 renderMap 과 똑같은 규칙으로 읽기만 한다 (저장 없음). */
var STUDY_SUBS = ['wquiz', 'vocab', 'idiom', 'quizpick', 'voca', 'quiz'];
function studyInfo() {
  var k = K() || {}, tday = today();
  var vocabDone = 0, vb = k.vocab || {};
  Object.keys(vb).forEach(function (key) { if (/^n\d+$/.test(key) && vb[key]) vocabDone++; });
  var vocabTotal = (window.HANJA_DATA || []).length || 30;
  var idiomDays = 0, idm = (k.idiom && k.idiom.days) || {};
  Object.keys(idm).forEach(function (d) { if (idm[d] && idm[d].learn) idiomDays++; });
  var quizToday = 0, qlog = (k.quiz && k.quiz.log) || {};
  Object.keys(qlog).forEach(function (key) { if (key.indexOf(tday + '|') === 0 && qlog[key]) quizToday++; });
  var vstars = 0, vs = (k.voca && k.voca.stars) || {};
  Object.keys(vs).forEach(function (x) { if (vs[x]) vstars++; });
  return {
    vocab: vocabDone + '/' + vocabTotal,
    idiom: idiomDays + '/30일',
    quiz: quizToday + '/3',
    voca: nf(vstars) + '개 · 게임'
  };
}
function renderStudy() {
  var box = $('#studyBody');
  if (!box || !S.root || !S.who) return;
  var id = S.who, inf = studyInfo();
  var cards = [
    { v: 'wquiz', ic: '📐', t: '주말 수학 퀴즈', pill: '★ 3개' },
    { v: 'vocab', ic: '📖', t: '하루 한 어휘', pill: inf.vocab },
    { v: 'idiom', ic: '📜', t: '사자성어·속담', pill: inf.idiom },
    { v: 'quizpick', ic: '🏛️', t: '한국·세계·과학', pill: inf.quiz },
    { v: 'voca', ic: '🌿', t: '영단어 탐험', pill: inf.voca }
  ];
  box.innerHTML =
    '<div class="st-bg" aria-hidden="true"></div>' +
    '<div class="st-wrap">' +
      '<div class="st-top">' +
        '<button class="st-back" data-act="go" data-view="map" aria-label="아지트로"><i>‹</i> 아지트로</button>' +
        '<div class="st-who" role="tablist" aria-label="아이 선택">' +
          '<button class="st-wbt' + (id === 'k1' ? ' on' : '') + '" type="button" role="tab" aria-selected="' + (id === 'k1') + '" data-act="who" data-who="k1">윤이</button>' +
          '<button class="st-wbt' + (id === 'k2' ? ' on' : '') + '" type="button" role="tab" aria-selected="' + (id === 'k2') + '" data-act="who" data-who="k2">봄이</button>' +
        '</div>' +
      '</div>' +
      '<div class="st-head">' +
        '<h1 class="st-title">📚 공부방</h1>' +
        '<p class="st-sub">' + esc(KIDS[id].name) + '이의 공부 코너 5개 · 누르면 바로 열려요</p>' +
      '</div>' +
      '<div class="st-cards">' + cards.map(function (c) {
        return '<button class="st-card" data-act="go" data-view="' + c.v + '">' +
          '<span class="st-ic" aria-hidden="true">' + c.ic + '</span>' +
          '<span class="st-t">' + esc(c.t) + '</span>' +
          '<span class="st-pill">' + esc(c.pill) + '</span>' +
          '<span class="st-go" aria-hidden="true">›</span></button>';
      }).join('') + '</div>' +
    '</div>';
}

/* ---------- 시작 ---------- */
function boot() {
  renderWinterDday();
  S.who = null;
  try { S.who = localStorage.getItem(WHO_KEY) || null; } catch (e) { }
  if (S.who && !KIDS[S.who]) S.who = null;
  syncTheme();   /* 저장된 아이가 있으면 첫 화면부터 그 아이 테마로 */
  S.root = loadCache() || normRoot({});
  S.booted = true;
  $('#backdrop').addEventListener('click', function () { closeSheet(); });

  var hadCache = !!localStorage.getItem(CACHE_KEY);
  if (!hadCache) {
    showGate('lock');
  } else if (!S.who) {
    showGate('pick');
  } else {
    go('map');
  }
  /* 서버 연결은 뒤에서 조용히 시도 */
  fbInit().then(function (u) {
    if (u) {
      S.authed = true;
      /* 이미 저장된 로그인이 있으면 암호를 다시 묻지 않는다 */
      if ($('#gate').classList.contains('on')) {
        if (!S.who) showGate('pick');
        else { hideGate(); go(S.view || 'map'); }
      }
      renderMapWarn();
      maybeSeedCoupons();
    } else {
      renderMapWarn();
    }
  }).catch(function () { renderMapWarn(); });

  setTimeout(maybeSeedCoupons, 1500);
}

/* ebs.js·vacation.js 처럼 화면마다 따로 아이를 전환하는 버튼도 클릭 직후 테마를 맞춘다 */
document.addEventListener('click', function () { setTimeout(syncTheme, 0); });

if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').catch(function () { });
  });
}
boot();
