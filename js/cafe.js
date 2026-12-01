/* ☕ 별빛 냥멍 카페 — 고양이 4마리 · 강아지 4마리 카페 운영 (잎 경로 cafe/* 만 쓴다) */
window.CAFE_STAFF = [
  { id: 'cat-1', kind: 'cat', name: '나른이',   img: 'cafe/cat-1.png', star: 25, sec: 4.5, cost: 60,
    line: '커피 내렸어요 ☕', desc: '늘 졸린 얼굴이지만 커피는 제일 잘 내려요.' },
  { id: 'cat-2', kind: 'cat', name: '치즈냥',   img: 'cafe/cat-2.png', star: 28, sec: 4.0, cost: 0,
    line: '치즈케이크 나왔어요🍰', desc: '치즈케이크를 좋아해서 가게에 치즈케이크를 팔아요.', starter: true },
  { id: 'cat-3', kind: 'cat', name: '까망이',   img: 'cafe/cat-3.png', star: 22, sec: 4.2, cost: 80,
    line: '라떼 여기 있어요 🥛', desc: '까만 털에 노란 눈. 조용하지만 손님을 잘 챙겨요.' },
  { id: 'cat-4', kind: 'cat', name: '꼬물이',   img: 'cafe/cat-4.png', star: 26, sec: 4.6, cost: 70,
    line: '어서오세요! 🐾', desc: '꼬물꼬물 움직이는 게 귀여운 아기 고양이예요.' },
  { id: 'dog-1', kind: 'dog', name: '크림푸들', img: 'cafe/dog-1.png', star: 24, sec: 4.5, cost: 0,
    line: '어서오세요! 🐶', desc: '곱슬곱슬 크림색 털. 손님맞이를 제일 좋아해요.', starter: true },
  { id: 'dog-2', kind: 'dog', name: '초코시츄', img: 'cafe/dog-2.png', star: 20, sec: 4.8, cost: 110,
    line: '케이크 잘라 드릴게요🍰', desc: '초콜릿색 털에 나비 리본을 달았어요.' },
  { id: 'dog-3', kind: 'dog', name: '비글',     img: 'cafe/dog-3.png', star: 18, sec: 4.0, cost: 90,
    line: '멍! 또 오세요 🐾', desc: '냄새를 잘 맡아서 손님을 제일 먼저 알아봐요.' },
  { id: 'dog-4', kind: 'dog', name: '말티즈',   img: 'cafe/dog-4.png', star: 21, sec: 4.6, cost: 150,
    line: '따뜻한 라떼 나왔어요', desc: '솜사탕 같은 하얀 털. 쟁반 나르기를 잘해요.' }
];

(function () {
  'use strict';

  var LIST = window.CAFE_STAFF;
  var BY = {};
  LIST.forEach(function (p) { BY[p.id] = p; });

  var MAX_LV = 10, SNACK = 15, TAP_BASE = 2, GAUGE_STEP = 9, FEVER_MS = 10000;
  var SLOT_COST = { s3: 120, s4: 250 };
  var SND_KEY = 'agit.cafe.snd.v1';
  var MAX_MLV = 5, GAUGE_ORDER = 15, LIGHT_MAX = 3;
  var LIGHT_COST = [50, 120, 240];
  var SET_RATE = 0.45, SET_BONUS = 1.5, SET_GAUGE = 25;   /* 🧁 2개 세트 주문 */
  var RUSH_MS = 30000, RUSH_GAP = 180, RUSH_GEM = 5;      /* ⏱️ 30초 러시 */
  var DEX_AT = [3, 8, 15], DEX_BADGE = ['', '🥉', '🥈', '👑'];
  var DEX_NAME = ['', '단골', '찐단골', 'VVIP'], DEX_GEM = [0, 3, 5, 10];

  /* 📋 메뉴판 — 손님이 주문한 메뉴를 팔면 단가만큼 ⭐를 받는다 */
  var MENUS = [
    { id: 'americano', em: '☕', name: '아메리카노',  base: 5,  say: '아메리카노 1잔 주세요!' },
    { id: 'cookie',    em: '🍪', name: '버터쿠키',    base: 6,  say: '버터쿠키 2개 주세요!' },
    { id: 'cake',      em: '🍰', name: '치즈케이크',  base: 12, cost: 60,  say: '치즈케이크 1조각 주세요!' },
    { id: 'latte',     em: '🧋', name: '바닐라라떼',  base: 16, cost: 150, say: '바닐라라떼 1잔 주세요!' }
  ];
  var MBY = {};
  MENUS.forEach(function (m) { MBY[m.id] = m; if (!m.cost) m.free = true; });

  /* 🐾 카페에 오는 손님들 — 10종 (line = 단골 도감 한마디) */
  var GUESTS = [
    { em: '🐰', name: '토끼 손님',    line: '당근 라떼가 그리워서 또 왔어요!' },
    { em: '🐿️', name: '다람쥐 손님',  line: '도토리 쿠키는 언제 나와요?' },
    { em: '🐻', name: '곰돌이 손님',  line: '꿀 넣은 라떼가 제일 좋아요 🍯' },
    { em: '🦊', name: '여우 손님',    line: '여기 치즈케이크가 제일 맛있어요!' },
    { em: '🐼', name: '판다 손님',    line: '대나무 의자에서 쉬다 갈게요~' },
    { em: '🐱', name: '고양이 손님',  line: '창가 자리는 늘 제 자리예요 🐾' },
    { em: '🐶', name: '강아지 손님',  line: '꼬리 흔들며 기다렸어요!' },
    { em: '🦔', name: '고슴도치 손님', line: '따뜻한 라떼 한 잔 주세요' },
    { em: '🐤', name: '병아리 손님',  line: '삐약! 쿠키 하나만 더요!' },
    { em: '🐢', name: '거북이 손님',  line: '천천히 왔지만 꼭 다시 올게요' }
  ];

  var CF = {
    who: null, loaded: false, built: false,
    gem: 200, since: '', stars: 0,
    open: { s1: true, s2: true, s3: false, s4: false },
    slots: { s1: null, s2: null, s3: null, s4: null },
    staff: {}, acc: {},
    gauge: 0, fever: false, feverLeft: 0,
    last: 0, dirty: false, lastSave: 0, timer: null, sound: true, painted: {},
    menu: {}, light: 0, order: null, combo: 0, busy: false,
    rush: { on: false, left: 0, stars: 0, count: 0 }, rushBest: 0, guest: {}
  };
  try { CF.sound = localStorage.getItem(SND_KEY) !== '0'; } catch (e) { }

  /* ---------- 잎 경로 저장 (다른 기록은 건드리지 않는다) ---------- */
  function P(k) { return S.who + '/cafe/' + k; }
  function cwrite(map) {
    Object.keys(map).forEach(function (k) {
      setPath(S.root, k.split('/'), map[k]);
      S.pending[k] = map[k];
    });
    cache();
    scheduleFlush(80);
  }
  function gemOf(k) {
    var c = k && k.cafe;
    return (c && typeof c.gem !== 'undefined' && c.gem !== null) ? Number(c.gem) || 0 : 200;
  }

  /* ---------- 읽기 · 처음 만들기 ---------- */
  function load() {
    CF.who = S.who;
    var c = (S.root && S.root[S.who] && S.root[S.who].cafe) || null;
    var has = !!(c && c.slots && Object.keys(c.slots).length);
    if (!has) seed();
    else {
      CF.gem = gemOf(S.root[S.who]);
      CF.stars = Number(c.stars) || 0;
      CF.since = c.since || today();
      CF.open = { s1: true, s2: true, s3: false, s4: false };
      ['s1', 's2', 's3', 's4'].forEach(function (s) {
        if (c.open && typeof c.open[s] !== 'undefined' && c.open[s] !== null) CF.open[s] = !!c.open[s];
      });
      CF.staff = {};
      var st = c.staff || {};
      Object.keys(st).forEach(function (id) {
        if (!BY[id]) return;
        CF.staff[id] = { lv: Math.min(MAX_LV, Math.max(1, Number(st[id] && st[id].lv) || 1)) };
      });
      CF.slots = { s1: null, s2: null, s3: null, s4: null };
      ['s1', 's2', 's3', 's4'].forEach(function (s) {
        var id = (c.slots && c.slots[s]) || null;
        CF.slots[s] = (id && CF.staff[id]) ? id : null;
      });
    }
    CF.acc = {}; CF.gauge = 0; CF.fever = false; CF.feverLeft = 0;
    CF.combo = 0; CF.busy = false; CF.light = 0; CF.order = null;
    CF.rush = { on: false, left: 0, stars: 0, count: 0 }; CF.rushBest = 0; CF.guest = {};
    /* 📋 메뉴판 · 🏮 조명 · 🐾 지금 손님 — 새 필드만 읽는다 */
    CF.menu = {};
    MENUS.forEach(function (m) { CF.menu[m.id] = { lv: 1, open: !!m.free }; });
    var c2 = (S.root && S.root[S.who] && S.root[S.who].cafe) || null;
    if (c2) {
      var cm = c2.menu || {};
      MENUS.forEach(function (m) {
        var o = cm[m.id] || {};
        CF.menu[m.id] = {
          lv: Math.min(MAX_MLV, Math.max(1, Number(o.lv) || 1)),
          open: !!m.free || !!o.open
        };
      });
      CF.light = Math.min(LIGHT_MAX, Math.max(0, Number((c2.shop && c2.shop.light) || 0)));
      /* ⏱️ 러시 최고 기록 · 📖 단골 도감 방문 횟수 — 새 잎 필드만 읽는다 */
      CF.rushBest = Math.max(0, Number(c2.rushBest) || 0);
      var gs = c2.guests || {};
      for (var gi = 0; gi < GUESTS.length; gi++) {
        var gobj = gs['g' + gi] || {};
        CF.guest[gi] = Math.max(0, Number(gobj.n) || 0);
      }
      var od = c2.order || {};
      var okM = od.m && MBY[od.m] && CF.menu[od.m].open;
      var okM2 = od.m2 && MBY[od.m2] && CF.menu[od.m2].open;
      var gIdx = Math.min(GUESTS.length - 1, Math.max(0, Number(od.g) || 0));
      if (okM && od.set && okM2 && od.m2 !== od.m) {
        CF.order = { g: gIdx, m: od.m, m2: od.m2, set: true, picked: [] };
      } else if (okM) {
        CF.order = { g: gIdx, m: od.m, picked: [] };
      }
    }
    CF.loaded = true; CF.built = false; CF.painted = {};
  }
  function seed() {
    CF.gem = 200; CF.stars = 0; CF.since = today();
    CF.open = { s1: true, s2: true, s3: false, s4: false };
    CF.slots = { s1: 'cat-2', s2: 'dog-1', s3: null, s4: null };
    CF.staff = { 'cat-2': { lv: 1 }, 'dog-1': { lv: 1 } };
    var m = {};
    m[P('gem')] = CF.gem;
    m[P('since')] = CF.since;
    m[P('stars')] = 0;
    ['s1', 's2', 's3', 's4'].forEach(function (s) {
      m[P('open/' + s)] = CF.open[s];
      m[P('slots/' + s)] = CF.slots[s];
    });
    Object.keys(CF.staff).forEach(function (id) { m[P('staff/' + id + '/lv')] = 1; });
    cwrite(m);
  }

  /* ---------- 알바생 계산 ---------- */
  function lvOf(id) {
    var o = CF.staff[id];
    return Math.min(MAX_LV, Math.max(1, Number(o && o.lv) || 1));
  }
  function statOf(id) {
    var b = BY[id], lv = lvOf(id);
    return {
      lv: lv,
      star: b.star + (lv - 1) * 4,
      sec: Math.max(1.8, Math.round((b.sec - (lv - 1) * 0.19) * 10) / 10)
    };
  }
  function slotOf(id) {
    var out = null;
    ['s1', 's2', 's3', 's4'].forEach(function (s) { if (CF.slots[s] === id) out = s; });
    return out;
  }
  function slotLabel(s) { return { s1: '1번', s2: '2번', s3: '3번', s4: '4번' }[s] || ''; }
  function emptySlot() {
    var out = null;
    ['s1', 's2', 's3', 's4'].forEach(function (s) { if (!out && CF.open[s] && !CF.slots[s]) out = s; });
    return out;
  }
  function dayN() {
    if (!CF.since) return 1;
    var a = String(CF.since).split('-'), b = today().split('-');
    var d1 = Date.UTC(+a[0], +a[1] - 1, +a[2]), d2 = Date.UTC(+b[0], +b[1] - 1, +b[2]);
    return Math.max(1, Math.floor((d2 - d1) / 86400000) + 1);
  }

  /* ---------- 소리 ---------- */
  var AC = null;
  function sfx(kind) {
    if (!CF.sound) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      var t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain();
      var f1 = 620, f2 = 900;
      if (kind === 'fever') { f1 = 660; f2 = 1320; }
      else if (kind === 'coin') { f1 = 880; f2 = 1180; }
      else if (kind === 'buy') { f1 = 520; f2 = 780; }
      else if (kind === 'nope') { f1 = 430; f2 = 240; }
      o.type = 'sine';
      o.frequency.setValueAtTime(f1, t);
      o.frequency.exponentialRampToValueAtTime(f2, t + 0.09);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(kind === 'fever' ? 0.08 : 0.05, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      o.connect(g); g.connect(AC.destination);
      o.start(t); o.stop(t + 0.22);
    } catch (e) { }
  }

  /* ---------- 그리기 ---------- */
  function setText(id, v) {
    if (CF.painted[id] === v) return;
    var el = document.getElementById(id);
    if (!el) return;
    el.textContent = v;
    CF.painted[id] = v;
  }
  function actorsHTML() {
    var out = '';
    ['s1', 's2', 's3', 's4'].forEach(function (s) {
      var id = CF.slots[s];
      if (!CF.open[s] || !id) return;
      var p = BY[id];
      out += '<div class="cf-actor">' +
        '<div class="cf-bubble" id="cfBub-' + s + '"></div>' +
        '<img src="' + p.img + '" alt="' + esc(p.name) + '">' +
        '<div class="cf-nametag">' + esc(p.name) + '</div></div>';
    });
    return out || '<div class="cf-empty-stage">아직 카운터에 알바생이 없어요<br>아래에서 친구를 배치해 주세요</div>';
  }
  function slotHTML(i) {
    var s = 's' + i;
    var head = '<span class="cf-num">' + i + '</span>';
    if (!CF.open[s]) {
      return '<div class="cf-slot lock">' + head +
        '<div class="cf-lockbox">🔒</div>' +
        '<div class="cf-sname">잠긴 자리</div>' +
        '<div class="cf-sstat">해금 필요</div>' +
        '<button class="cf-btn" data-cact="unlock" data-slot="' + s + '" id="cfUnlock-' + s + '">💎 ' + SLOT_COST[s] + '</button>' +
        '</div>';
    }
    var id = CF.slots[s];
    if (!id) {
      return '<div class="cf-slot empty">' + head +
        '<div class="cf-lockbox">🪑</div>' +
        '<div class="cf-sname">빈 자리</div>' +
        '<div class="cf-sstat">친구를 넣어 주세요</div>' +
        '<button class="cf-btn ghost" data-cact="picker" data-slot="' + s + '">알바생 넣기</button>' +
        '</div>';
    }
    var p = BY[id], st = statOf(id);
    return '<div class="cf-slot">' + head +
      '<button class="cf-smini" data-cact="friend" data-id="' + id + '" aria-label="' + esc(p.name) + ' 정보">☕</button>' +
      '<img class="cf-simg" src="' + p.img + '" alt="' + esc(p.name) + '" data-cact="slot" data-slot="' + s + '">' +
      '<div class="cf-sname">' + esc(p.name) + '</div>' +
      '<div class="cf-sstat"><span>⭐ ' + st.star + '</span><span>⏱ ' + st.sec + '초</span></div>' +
      '<div class="cf-sbar"><i id="cfBar-' + s + '"></i></div>' +
      (st.lv >= MAX_LV
        ? '<button class="cf-btn ghost" disabled>👑 Lv.' + MAX_LV + ' 최고</button>'
        : '<button class="cf-btn" data-cact="snack" data-slot="' + s + '">간식주기 💎' + SNACK + '</button>') +
      '</div>';
  }
  function friendHTML(p) {
    var owned = !!CF.staff[p.id], cur = slotOf(p.id);
    var st = owned ? statOf(p.id) : { lv: 1, star: p.star, sec: p.sec };
    var badge = cur ? '<span class="cf-fbadge on">배치 중</span>'
      : owned ? '<span class="cf-fbadge rest">대기</span>'
        : '<span class="cf-fbadge">💎 ' + p.cost + '</span>';
    return '<button class="cf-friend' + (owned ? ' own' : '') + (cur ? ' cur' : '') + '" data-cact="friend" data-id="' + p.id + '">' +
      badge +
      '<img src="' + p.img + '" alt="' + esc(p.name) + '">' +
      '<div class="cf-fname">' + esc(p.name) + '</div>' +
      '<div class="cf-fstat">⭐' + st.star + ' · ' + st.sec + '초</div>' +
      '<div class="cf-fbar"><i style="width:' + Math.round((st.lv / MAX_LV) * 100) + '%"></i></div>' +
      '<div class="cf-flv">Lv.' + st.lv + '/' + MAX_LV + '</div>' +
      '</button>';
  }
  function html() {
    var body = '';
    body += '<div class="cf-top">' +
      '<span class="cf-pill day">🌙 Day <b id="cfDay">' + dayN() + '</b></span>' +
      '<span class="cf-pill gem">💎 <b id="cfGem">0</b></span>' +
      '<span class="cf-pill star">⭐ <b id="cfStars">0</b></span>' +
      '<span class="cf-topbtns">' +
      '<button class="cf-ico" data-cact="sound" id="cfSnd">' + (CF.sound ? '🔊' : '🔇') + '</button>' +
      '<button class="cf-ico" data-cact="help">❓</button>' +
      '</span></div>';

    body += '<div class="cf-stage" id="cfStage" data-cact="tap">' +
      '<div class="cf-fever">' +
      '<div class="cf-fever-lbl">피버 게이지</div>' +
      '<div class="cf-gauge"><i id="cfGaugeFill"></i></div>' +
      '<div class="cf-paw">🐾</div>' +
      '</div>' +
      '<div class="cf-actors">' + actorsHTML() + '</div>' +
      '<div class="cf-tapcare">카운터를 콕콕!</div>' +
      '</div>';

    /* 🐾 손님 주문 바 + 메뉴 버튼 (카운터 바로 아래) */
    body += orderHTML() + rushHTML() + padHTML();

    body += '<div class="cf-body">' +
      boardHTML() +
      '<div class="cf-sechead"><span>🐾 냥멍 알바생 배치</span><small>' + (Object.keys(CF.staff).length) + '/8 영입</small></div>' +
      '<div class="cf-slots">' + slotHTML(1) + slotHTML(2) + slotHTML(3) + slotHTML(4) + '</div>' +
      '<div class="cf-sechead"><span>🐾 대기 중인 친구들</span><small>고양이 4 · 강아지 4</small></div>' +
      '<div class="cf-friends">' + LIST.map(friendHTML).join('') + '</div>' +
      '<div class="cf-tip">📚 퀴즈 5문제 중 3개 이상 맞히면 <b>💎 40</b>을 받아요</div>' +
      '</div>';
    return '<div class="cf-root">' + body + '</div>';
  }
  function paint() {
    if (!CF.loaded) return;
    setText('cfDay', String(dayN()));
    setText('cfGem', nf(CF.gem));
    setText('cfStars', nf(Math.round(CF.stars)));
    var fill = document.getElementById('cfGaugeFill');
    if (fill) fill.style.height = (CF.fever ? 100 : CF.gauge) + '%';
    var stage = document.getElementById('cfStage');
    if (stage) stage.classList.toggle('fever', !!CF.fever);
    ['s1', 's2', 's3', 's4'].forEach(function (s) {
      var bar = document.getElementById('cfBar-' + s);
      if (!bar) return;
      var id = CF.slots[s];
      if (!CF.open[s] || !id) { bar.style.width = '0%'; return; }
      var st = statOf(id);
      var w = ((CF.acc[s] || 0) / (st.sec * 1000)) * 100;
      bar.style.width = Math.max(0, Math.min(100, w)).toFixed(1) + '%';
    });
    var snd = document.getElementById('cfSnd');
    if (snd) snd.textContent = CF.sound ? '🔊' : '🔇';
    ['s3', 's4'].forEach(function (s) {
      var b = document.getElementById('cfUnlock-' + s);
      if (b) b.disabled = CF.gem < SLOT_COST[s];
    });
    setText('cfBoardStar', '⭐ ' + nf(Math.round(CF.stars)));
    var cb2 = document.getElementById('cfCombo');
    if (cb2) {
      var ct = CF.combo ? '🔥 콤보 ' + CF.combo : '';
      if (cb2.textContent !== ct) cb2.textContent = ct;
    }
    MENUS.forEach(function (m) {
      var b = document.getElementById('cfBuy-' + m.id);
      if (!b) return;
      b.disabled = CF.stars < (CF.menu[m.id].open ? mUpCost(m.id) : m.cost);
    });
    var lb = document.getElementById('cfBuy-light');
    if (lb) lb.disabled = CF.light >= LIGHT_MAX || CF.stars < LIGHT_COST[CF.light];
    if (CF.rush.on) {
      setText('cfRushT', (Math.max(0, CF.rush.left) / 1000).toFixed(1));
      setText('cfRushS', nf(Math.round(CF.rush.stars)));
      setText('cfRushC', String(CF.rush.count));
    } else {
      setText('cfRushBest', nf(Math.round(CF.rushBest)));
    }
  }
  function render(force) {
    var body = document.getElementById('cafeBody');
    if (!body) return;
    if (!force && CF.built && body.querySelector('.cf-root')) { paint(); return; }
    body.innerHTML = html();
    CF.built = true; CF.painted = {};
    paint();
  }

  /* ---------- 놀이 ---------- */
  function floatStar(ev, n) {
    var stage = document.getElementById('cfStage');
    if (!stage) return;
    var r = stage.getBoundingClientRect();
    var el = document.createElement('div');
    el.className = 'cf-float';
    el.textContent = '+' + n + '⭐';
    var x = (ev && ev.clientX) ? ev.clientX - r.left : r.width / 2;
    var y = (ev && ev.clientY) ? ev.clientY - r.top : r.height * 0.62;
    el.style.left = Math.max(16, Math.min(r.width - 46, x)) + 'px';
    el.style.top = Math.max(6, y) + 'px';
    stage.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 900);
  }
  function bubble(sid, text) {
    var b = document.getElementById('cfBub-' + sid);
    if (!b) return;
    b.textContent = text;
    b.classList.add('on');
    clearTimeout(b._t);
    b._t = setTimeout(function () { b.classList.remove('on'); }, 1700);
  }
  function tapCounter(ev) {
    if (!CF.loaded) return;
    var gain = TAP_BASE * (CF.fever ? 2 : 1);
    CF.stars += gain;
    CF.dirty = true;
    if (!CF.fever) {
      CF.gauge = Math.min(100, CF.gauge + GAUGE_STEP);
      if (CF.gauge >= 100) startFever();
    }
    sfx('coin');
    floatStar(ev, gain);
    paint();
  }
  function startFever() {
    CF.fever = true; CF.feverLeft = FEVER_MS; CF.gauge = 0;
    sfx('fever');
    toast('🔥 피버 타임! 10초 동안 ⭐ 2배');
    paint();
  }
  function endFever() {
    CF.fever = false; CF.feverLeft = 0; CF.gauge = 0;
    toast('피버 타임 끝! 또 모아 보세요');
    paint();
  }
  function earn(sid, id, gain) {
    CF.stars += gain;
    var p = BY[id];
    bubble(sid, p.line);
  }
  function tick() {
    if (!CF.loaded) return;
    if (typeof S !== 'undefined' && S.view !== 'cafe') { stop(); return; }
    var now = Date.now();
    var dt = Math.min(1500, now - (CF.last || now));
    CF.last = now;
    if (document.hidden) return;
    ['s1', 's2', 's3', 's4'].forEach(function (s) {
      var id = CF.slots[s];
      if (!CF.open[s] || !id) return;
      var st = statOf(id), need = st.sec * 1000;
      CF.acc[s] = (CF.acc[s] || 0) + dt;
      var guard = 0;
      while (CF.acc[s] >= need && guard < 6) {
        CF.acc[s] -= need;
        earn(s, id, st.star * (CF.fever ? 2 : 1));
        CF.dirty = true;
        guard++;
      }
    });
    if (CF.fever) {
      CF.feverLeft -= dt;
      if (CF.feverLeft <= 0) endFever();
    }
    if (CF.rush.on) {
      CF.rush.left -= dt;
      if (CF.rush.left <= 0) { endRush(); return; }
    }
    paint();
    if (CF.dirty && now - (CF.lastSave || 0) > 5000) { saveStars(); CF.lastSave = now; }
  }
  function saveStars() {
    if (!CF.loaded) return;
    var m = {};
    m[P('stars')] = Math.round(CF.stars);
    cwrite(m);
    CF.dirty = false;
  }
  function start() {
    if (CF.timer) return;
    CF.last = Date.now();
    CF.timer = setInterval(tick, 200);
  }
  function stop() {
    if (CF.timer) { clearInterval(CF.timer); CF.timer = null; }
    if (CF.dirty) saveStars();
  }
  function enter() {
    if (!S.root || !S.who) return;
    if (CF.who !== S.who || !CF.loaded) load();
    render(false);
    start();
  }

  /* ---------- 🐾 손님 주문 · 📋 메뉴판 ---------- */
  function mLvOf(id) {
    var o = CF.menu[id];
    return Math.min(MAX_MLV, Math.max(1, Number(o && o.lv) || 1));
  }
  function mPrice(id) {
    var m = MBY[id];
    if (!m) return 0;
    var inc = Math.max(1, Math.round(m.base * 0.6));
    return m.base + inc * (mLvOf(id) - 1);
  }
  function mUpCost(id) {
    var m = MBY[id];
    return m ? Math.round(m.base * 3 * mLvOf(id)) : 0;
  }
  function orderText() {
    var o = CF.order;
    if (!o) return '';
    var m = MBY[o.m];
    if (!m) return '';
    var m2 = o.set ? MBY[o.m2] : null;
    if (m2) return m.em + ' ' + m.name + ' + ' + m2.em + ' ' + m2.name + ' 세트 주세요!';
    return m.em + ' ' + m.say;
  }
  function newOrder() {
    var pool = MENUS.filter(function (m) { return CF.menu[m.id].open; });
    if (!pool.length) pool = MENUS.slice(0, 1);
    var prev = CF.order && CF.order.m;
    var m = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1 && m && m.id === prev) m = pool[(pool.indexOf(m) + 1) % pool.length];
    if (!m) m = MENUS[0];
    var g = Math.floor(Math.random() * GUESTS.length);
    if (GUESTS.length > 1 && CF.order && g === CF.order.g) g = (g + 1) % GUESTS.length;
    /* 🧁 열린 메뉴가 2개 이상이면 45% 확률로 2개 세트 주문 */
    var m2 = null;
    if (pool.length >= 2 && Math.random() < SET_RATE) {
      var others = pool.filter(function (x) { return x.id !== m.id; });
      if (others.length) m2 = others[Math.floor(Math.random() * others.length)].id;
    }
    CF.order = m2
      ? { g: g, m: m.id, m2: m2, set: true, picked: [] }
      : { g: g, m: m.id, picked: [] };
    var w = {};
    w[P('order/g')] = CF.order.g;
    w[P('order/m')] = CF.order.m;
    w[P('order/set')] = !!CF.order.set;
    w[P('order/m2')] = CF.order.m2 || null;
    cwrite(w);
    paintOrder();
    var box = document.getElementById('cfOrder');
    if (box) {
      box.classList.remove('pop'); void box.offsetWidth; box.classList.add('pop');
      box.classList.toggle('set', !!CF.order.set);
    }
  }
  function setLineHTML() {
    var o = CF.order;
    if (!o || !o.set) return '';
    var picked = o.picked || [];
    var a = picked[0] ? MBY[picked[0]] : null;
    var b = picked[1] ? MBY[picked[1]] : null;
    return '<i class="cf-schip' + (a ? ' on' : '') + '">' + (a ? a.em : '1') + '</i>' +
      '<i class="cf-schip' + (b ? ' on' : '') + '">' + (b ? b.em : '2') + '</i>' +
      '<em>세트</em>';
  }
  function paintOrder() {
    if (!CF.order) return;
    var g = GUESTS[CF.order.g] || GUESTS[0];
    setText('cfGemo', g.em);
    setText('cfGnm', g.name);
    var tx = document.getElementById('cfGtx');
    if (tx) {
      if (!tx._fb) { tx.textContent = orderText(); tx.className = 'cf-gtx'; }
      tx.classList.toggle('setorder', !!CF.order.set);
    }
    var sl = document.getElementById('cfSetLine');
    if (sl) {
      sl.innerHTML = setLineHTML();
      sl.className = 'cf-setline' + (CF.order.set ? ' on' : '');
    }
    var box = document.getElementById('cfOrder');
    if (box) box.classList.toggle('set', !!CF.order.set);
    var cb = document.getElementById('cfCombo');
    if (cb) cb.textContent = CF.combo ? '🔥 콤보 ' + CF.combo : '';
  }
  function say(text, cls, ms) {
    var tx = document.getElementById('cfGtx');
    if (!tx) return;
    clearTimeout(tx._t);
    tx._fb = true;
    tx.textContent = text;
    tx.className = 'cf-gtx fb ' + (cls || '');
    tx._t = setTimeout(function () {
      tx._fb = false;
      tx.className = 'cf-gtx' + (CF.order && CF.order.set ? ' setorder' : '');
      tx.textContent = orderText();
    }, ms || 900);
  }
  function hop() {
    var el = document.getElementById('cfGemo');
    if (!el) return;
    el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop');
  }
  function floatAt(el, n) {
    var host = document.getElementById('cfOrder');
    if (!host) { floatStar(null, n); return; }
    var hr = host.getBoundingClientRect();
    var r = el ? el.getBoundingClientRect() : hr;
    var box = document.createElement('div');
    box.className = 'cf-float2';
    box.textContent = '+' + n + '⭐';
    box.style.left = Math.max(6, Math.min(hr.width - 54, r.left - hr.left + r.width / 2 - 18)) + 'px';
    box.style.top = '-2px';
    host.appendChild(box);
    setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 900);
  }
  function orderHTML() {
    if (!CF.order) newOrder();
    var g = GUESTS[(CF.order && CF.order.g) || 0] || GUESTS[0];
    return '<div class="cf-order' + (CF.order && CF.order.set ? ' set' : '') + '" id="cfOrder">' +
      '<span class="cf-gwrap"><span class="cf-gemo" id="cfGemo">' + g.em + '</span></span>' +
      '<span class="cf-say"><b id="cfGnm">' + esc(g.name) + '</b>' +
      '<i class="cf-gtx' + (CF.order && CF.order.set ? ' setorder' : '') + '" id="cfGtx">' + esc(orderText()) + '</i>' +
      '<span class="cf-setline' + (CF.order && CF.order.set ? ' on' : '') + '" id="cfSetLine">' + setLineHTML() + '</span></span>' +
      '<b class="cf-combo" id="cfCombo">' + (CF.combo ? '🔥 콤보 ' + CF.combo : '') + '</b>' +
      '</div>';
  }
  /* ⏱️ 30초 러시 바 + 📖 도감 버튼 */
  function rushHTML() {
    if (CF.rush.on) {
      return '<div class="cf-rushbar live" id="cfRush">' +
        '<span class="rl time"><b id="cfRushT">' + (Math.max(0, CF.rush.left) / 1000).toFixed(1) + '</b><i>초</i></span>' +
        '<span class="rl"><i class="lb">⭐</i><b id="cfRushS">' + nf(Math.round(CF.rush.stars)) + '</b></span>' +
        '<span class="rl"><i class="lb">손님</i><b id="cfRushC">' + CF.rush.count + '</b><i>명</i></span>' +
        '<button class="cf-rsend" data-cact="rushend">그만</button>' +
        '</div>';
    }
    return '<div class="cf-rushbar" id="cfRush">' +
      '<button class="cf-rushbtn" data-cact="rush">' +
      '<span class="rb1">⏱️ 30초 러시 시작!</span>' +
      '<span class="rb2">BEST ⭐ <b id="cfRushBest">' + nf(Math.round(CF.rushBest)) + '</b></span>' +
      '</button>' +
      '<button class="cf-rushdex" data-cact="dex"><span class="em">📖</span><span class="lb">도감</span></button>' +
      '</div>';
  }
  function padHTML() {
    return '<div class="cf-pad">' + MENUS.map(function (m) {
      var o = CF.menu[m.id];
      if (!o.open) {
        return '<button class="cf-mbtn lock" id="cfPad-' + m.id + '" data-cact="sell" data-menu="' + m.id + '">' +
          '<span class="em">' + m.em + '</span><span class="nm">' + esc(m.name) + '</span>' +
          '<span class="pc">🔒 ⭐' + m.cost + '</span></button>';
      }
      return '<button class="cf-mbtn" id="cfPad-' + m.id + '" data-cact="sell" data-menu="' + m.id + '">' +
        '<span class="em">' + m.em + '</span><span class="nm">' + esc(m.name) + '</span>' +
        '<span class="pc" id="cfPc-' + m.id + '">⭐ ' + mPrice(m.id) + '</span></button>';
    }).join('') + '</div>';
  }
  function pipsHTML(lv) {
    var out = '';
    for (var i = 1; i <= MAX_MLV; i++) out += '<i' + (i <= lv ? ' class="on"' : '') + '></i>';
    return out;
  }
  function boardHTML() {
    var out = '<div class="cf-sechead"><span>📋 메뉴판 · 업그레이드</span>' +
      '<small id="cfBoardStar">⭐ ' + nf(Math.round(CF.stars)) + '</small></div>';
    out += '<div class="cf-board">' + MENUS.map(function (m) {
      var o = CF.menu[m.id];
      if (!o.open) {
        return '<div class="cf-mcard lock" id="cfCard-' + m.id + '">' +
          '<div class="cf-mtop"><span class="em">' + m.em + '</span><b>' + esc(m.name) + '</b></div>' +
          '<div class="cf-mline">🔒 아직 안 열었어요</div>' +
          '<div class="cf-mline" style="font-size:10.5px">열면 손님이 주문해요</div>' +
          '<button class="cf-btn" id="cfBuy-' + m.id + '" data-cact="menuopen" data-menu="' + m.id + '">⭐ ' + m.cost + ' 열기</button>' +
          '</div>';
      }
      var lv = mLvOf(m.id);
      return '<div class="cf-mcard" id="cfCard-' + m.id + '">' +
        '<div class="cf-mtop"><span class="em">' + m.em + '</span><b>' + esc(m.name) + '</b>' +
        '<i class="cf-mlv">Lv.' + lv + '</i></div>' +
        '<div class="cf-mline">손님 주문 단가 <b>⭐ ' + mPrice(m.id) + '</b></div>' +
        '<div class="cf-pips">' + pipsHTML(lv) + '</div>' +
        (lv >= MAX_MLV
          ? '<button class="cf-btn ghost" disabled>👑 최고 단가</button>'
          : '<button class="cf-btn" id="cfBuy-' + m.id + '" data-cact="menulv" data-menu="' + m.id + '">레벨업 ⭐ ' + mUpCost(m.id) + '</button>') +
        '</div>';
    }).join('') + '</div>';
    out += '<div class="cf-light">' +
      '<span class="cf-lemo">🏮</span>' +
      '<span class="cf-ltx"><b>따뜻한 조명</b><i>Lv.' + CF.light + '/' + LIGHT_MAX + ' · ' +
      (CF.light ? '주문 팔 때 ⭐ +' + CF.light : '켜면 주문 팔 때 ⭐ +1') + '</i></span>' +
      (CF.light >= LIGHT_MAX
        ? '<button class="cf-btn ghost" disabled>👑 최고</button>'
        : '<button class="cf-btn" id="cfBuy-light" data-cact="light">⭐ ' + LIGHT_COST[CF.light] + '</button>') +
      '</div>';
    return out;
  }
  function sell(el, id) {
    var m = MBY[id];
    if (!m || !CF.menu[id]) return;
    if (!CF.menu[id].open) {
      toast(m.em + ' ' + m.name + '은 메뉴판에서 ⭐ ' + m.cost + '으로 열 수 있어요');
      flashCard(id);
      return;
    }
    if (CF.busy) return;
    if (!CF.order) { newOrder(); return; }
    if (CF.order.set) { sellSet(el, id); return; }
    if (CF.order.m !== id) { wrong(el); return; }
    var gain = (mPrice(id) + CF.light) * (CF.fever ? 2 : 1);
    CF.stars += gain;
    CF.dirty = true;
    CF.combo++;
    if (CF.rush.on) CF.rush.stars += gain;
    if (!CF.fever) {
      CF.gauge = Math.min(100, CF.gauge + GAUGE_ORDER);
      if (CF.gauge >= 100) startFever();
    }
    sfx('coin');
    floatAt(el, gain);
    hop();
    say(['맛있어요! 😋', '와, 딱 맞아요! 😍', '최고예요! 🥰'][(CF.combo - 1) % 3], 'good', 620);
    visitGuest(CF.order.g);
    if (CF.rush.on) CF.rush.count++;
    CF.busy = true;
    paint();
    setTimeout(function () {
      CF.busy = false;
      if (CF.rush.on && CF.rush.left <= 0) { paint(); return; }
      newOrder(); paint();
    }, CF.rush.on ? RUSH_GAP : 620);
  }
  /* 🧁 2개 세트 주문 — 두 메뉴를 하나씩 고르면 합산 단가 ×1.5 */
  function sellSet(el, id) {
    var o = CF.order;
    if (!o || !o.set) return;
    if (id !== o.m && id !== o.m2) { wrong(el, '앗, 다시 골라볼까요!', true); return; }
    if (!o.picked) o.picked = [];
    if (o.picked.indexOf(id) >= 0) { wrong(el, '그건 이미 골랐어요! 하나 더 골라요', true); return; }
    o.picked.push(id);
    if (o.picked.length < 2) {
      sfx('coin');
      say('좋아요! 하나 더 골라 주세요 🧁', 'good', 1100);
      paintOrder();
      paint();
      return;
    }
    var sum = mPrice(o.m) + mPrice(o.m2);
    var gain = Math.round(sum * SET_BONUS) + CF.light;
    if (CF.fever) gain *= 2;
    CF.stars += gain;
    CF.dirty = true;
    CF.combo++;
    if (CF.rush.on) CF.rush.stars += gain;
    if (!CF.fever) {
      CF.gauge = Math.min(100, CF.gauge + SET_GAUGE);
      if (CF.gauge >= 100) startFever();
    }
    sfx('fever');
    floatAt(el, gain);
    hop();
    say('세트 완성! 🧁 ×1.5 보너스!', 'good', 1000);
    paintOrder();
    visitGuest(o.g);
    if (CF.rush.on) CF.rush.count++;
    CF.busy = true;
    paint();
    setTimeout(function () {
      CF.busy = false;
      if (CF.rush.on && CF.rush.left <= 0) { paint(); return; }
      newOrder(); paint();
    }, CF.rush.on ? RUSH_GAP + 120 : 780);
  }
  function wrong(el, msg, keepCombo) {
    if (!keepCombo) CF.combo = 0;
    if (CF.order && CF.order.set) CF.order.picked = [];
    if (el) { el.classList.remove('no'); void el.offsetWidth; el.classList.add('no'); }
    sfx('nope');
    say(msg || '앗, 다른 메뉴예요!', 'bad', 1000);
    paintOrder();
    paint();
  }

  /* 📖 단골 손님 도감 — 손님에게 주문을 팔 때마다 방문 횟수가 오른다 */
  function dexGrade(n) {
    return n >= DEX_AT[2] ? 3 : n >= DEX_AT[1] ? 2 : n >= DEX_AT[0] ? 1 : 0;
  }
  function visitGuest(g) {
    if (typeof g !== 'number' || !GUESTS[g]) return;
    var before = CF.guest[g] || 0;
    var n = before + 1;
    CF.guest[g] = n;
    var before2 = dexGrade(before), now2 = dexGrade(n);
    var w = {};
    w[P('guests/g' + g + '/n')] = n;
    if (now2 > before2) {
      CF.gem += DEX_GEM[now2];
      w[P('gem')] = CF.gem;
    }
    cwrite(w);
    if (now2 > before2) {
      var gg = GUESTS[g];
      setTimeout(function () {
        sfx('fever');
        toast(gg.em + ' ' + gg.name + ' → ' + DEX_NAME[now2] + ' ' + DEX_BADGE[now2] + ' · 💎 +' + DEX_GEM[now2]);
        paint();
      }, 340);
    }
  }
  function openDex() {
    var tot = 0, reg = 0;
    GUESTS.forEach(function (g, i) {
      var n = CF.guest[i] || 0;
      tot += n;
      if (n >= DEX_AT[0]) reg++;
    });
    var cards = GUESTS.map(function (g, i) {
      var n = CF.guest[i] || 0, gr = dexGrade(n);
      return '<div class="cf-dexcard' + (gr ? ' g' + gr : '') + (n ? '' : ' none') + '">' +
        '<div class="dc-top"><span class="dc-em">' + g.em + '</span>' +
        (gr ? '<span class="dc-badge g' + gr + '">' + DEX_BADGE[gr] + ' ' + DEX_NAME[gr] + '</span>'
            : (n ? '<span class="dc-badge dim">첫 손님</span>' : '')) + '</div>' +
        '<div class="dc-nm">' + esc(g.name) + '</div>' +
        '<div class="dc-n">' + (n ? n + '번 만났어요' : '아직 못 만났어요') + '</div>' +
        '<div class="dc-line">' + (n ? '“' + esc(g.line) + '”' : '카페에 오면 만날 수 있어요') + '</div>' +
        '</div>';
    }).join('');
    openSheet(
      '<div class="grab"></div>' +
      '<h3>📖 단골 손님 도감</h3>' +
      '<p class="hint">손님 ' + GUESTS.length + '종 · 단골 ' + reg + '명 · 다 같이 ' + tot + '번 만났어요</p>' +
      '<div class="cf-dexstep"><span>' + DEX_AT[0] + '번 🥉단골</span><span>' + DEX_AT[1] + '번 🥈찐단골</span><span>' + DEX_AT[2] + '번 👑VVIP</span></div>' +
      '<div class="cf-dexgrid">' + cards + '</div>' +
      '<div class="cf-tipline">배지가 오를 때마다 💎 보너스도 와요!</div>' +
      '<div class="foot"><button class="btn pri" data-act="sheet-close">좋아!</button></div>'
    );
  }

  /* ⏱️ 30초 타임어택 러시 */
  function startRush() {
    if (!CF.loaded || CF.rush.on) return;
    CF.rush = { on: true, left: RUSH_MS, stars: 0, count: 0 };
    CF.combo = 0;
    CF.busy = false;
    sfx('fever');
    render(true);
    newOrder();
    toast('⏱️ 30초 러시 시작! 손님이 숨 쉴 틈 없이 와요!');
  }
  function endRush() {
    if (!CF.rush.on) return;
    var r = { stars: Math.round(CF.rush.stars), count: CF.rush.count };
    CF.rush = { on: false, left: 0, stars: 0, count: 0 };
    CF.busy = false;
    var best = Math.max(0, Number(CF.rushBest) || 0);
    var rec = r.stars > best;
    if (rec) {
      CF.rushBest = r.stars;
      CF.gem += RUSH_GEM;
      var w = {};
      w[P('rushBest')] = r.stars;
      w[P('gem')] = CF.gem;
      cwrite(w);
      sfx('fever');
    }
    saveStars();
    render(true);
    setTimeout(function () { rushResult(r, rec); }, 260);
  }
  function rushResult(r, rec) {
    var best = Math.round(CF.rushBest);
    var msg = r.count >= 10 ? '손님을 아주 바쁘게 모셨어요! 👏'
      : r.count >= 5 ? '좋아요, 손놀림이 빨라졌어요!'
        : '괜찮아요, 한 번 더 해 봐요!';
    openSheet(
      '<div class="grab"></div>' +
      '<h3>' + (rec ? '🎉 신기록 달성!' : '⏱️ 러시 끝!') + '</h3>' +
      '<p class="hint">30초 동안 손님 ' + r.count + '명에게 주문을 팔았어요</p>' +
      '<div class="cf-rres' + (rec ? ' rec' : '') + '">' +
      '<div class="rr-big">⭐ <b>' + nf(r.stars) + '</b></div>' +
      '<div class="rr-msg">' + msg + '</div>' +
      '<div class="rr-row"><span>완료한 손님</span><b>' + r.count + '명</b></div>' +
      '<div class="rr-row"><span>최고 기록 BEST</span><b>⭐ ' + nf(best) + '</b></div>' +
      (rec ? '<div class="rr-bonus">💎 +' + RUSH_GEM + ' 보너스!</div>'
           : (best > 0
             ? '<div class="rr-tip">BEST ⭐ ' + nf(best) + '까지 ' + nf(Math.max(1, best - r.stars + 1)) + '개!</div>'
             : '<div class="rr-tip">주문을 하나라도 팔면 첫 BEST가 돼요!</div>')) +
      '</div>' +
      '<div class="foot"><button class="btn ghost" data-act="sheet-close">닫기</button>' +
      '<button class="btn pri" data-cact="rush">한 번 더!</button></div>'
    );
  }
  function flashCard(id) {
    var c = document.getElementById('cfCard-' + id);
    if (!c) return;
    c.classList.remove('flash'); void c.offsetWidth; c.classList.add('flash');
    try { if (c.scrollIntoView) c.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { }
  }
  function menuOpen(id) {
    var m = MBY[id];
    if (!m || !m.cost || !CF.menu[id] || CF.menu[id].open) return;
    if (CF.stars < m.cost) { toast('⭐ ' + m.cost + '이 필요해요 · 손님 주문으로 모아 보세요'); return; }
    CF.stars -= m.cost;
    CF.menu[id].open = true;
    var w = {};
    w[P('menu/' + id + '/open')] = true;
    w[P('stars')] = Math.round(CF.stars);
    cwrite(w);
    sfx('buy');
    render(true);
    toast(m.em + ' ' + m.name + ' 메뉴가 열렸어요! 이제 손님이 주문해요');
  }
  function menuLvUp(id) {
    var m = MBY[id];
    if (!m || !CF.menu[id] || !CF.menu[id].open) return;
    var lv = mLvOf(id);
    if (lv >= MAX_MLV) { toast('이미 Lv.' + MAX_MLV + ' · 최고 단가예요 👑'); return; }
    var cost = mUpCost(id);
    if (CF.stars < cost) { toast('⭐ ' + cost + '이 필요해요 · 손님 주문으로 모아 보세요'); return; }
    CF.stars -= cost;
    CF.menu[id].lv = lv + 1;
    var w = {};
    w[P('menu/' + id + '/lv')] = lv + 1;
    w[P('stars')] = Math.round(CF.stars);
    cwrite(w);
    sfx('buy');
    render(true);
    var pc = document.getElementById('cfPc-' + id);
    if (pc) pc.textContent = '⭐ ' + mPrice(id);
    toast(m.em + ' ' + m.name + ' Lv.' + (lv + 1) + ' · 단가 ⭐ ' + mPrice(id));
  }
  function lightUp() {
    if (CF.light >= LIGHT_MAX) { toast('조명은 이미 최고예요 👑'); return; }
    var cost = LIGHT_COST[CF.light];
    if (CF.stars < cost) { toast('⭐ ' + cost + '이 필요해요 · 손님 주문으로 모아 보세요'); return; }
    CF.stars -= cost;
    CF.light++;
    var w = {};
    w[P('shop/light')] = CF.light;
    w[P('stars')] = Math.round(CF.stars);
    cwrite(w);
    sfx('buy');
    render(true);
    toast('🏮 조명 Lv.' + CF.light + ' · 주문 팔 때 ⭐ +' + CF.light);
  }

  /* ---------- 시트 ---------- */
  function openSlotSheet(sid) {
    var id = CF.slots[sid];
    if (!CF.open[sid]) return;
    if (!id) { openPicker(sid); return; }
    var p = BY[id], st = statOf(id);
    openSheet(
      '<div class="grab"></div>' +
      '<h3>' + esc(p.name) + '</h3>' +
      '<p class="hint">' + (p.kind === 'cat' ? '고양이' : '강아지') + ' 알바생 · ' + slotLabel(sid) + ' 자리 · Lv.' + st.lv + '/' + MAX_LV + '</p>' +
      '<div class="card" style="display:flex;gap:12px;align-items:center;margin-top:8px">' +
      '<img src="' + p.img + '" alt="" style="width:72px;height:72px;border-radius:18px;background:#0C1222;flex:0 0 auto">' +
      '<div><div style="font-family:Jua;font-size:17px">⭐ ' + st.star + ' · ⏱ ' + st.sec + '초</div>' +
      '<div style="font-size:12px;color:var(--brown-2);margin-top:3px;line-height:1.45">' + esc(p.desc) + '</div></div>' +
      '</div>' +
      '<div class="foot">' +
      (st.lv >= MAX_LV
        ? '<button class="btn ghost" disabled>👑 Lv.' + MAX_LV + ' 최고</button>'
        : '<button class="btn pri" data-cact="snack" data-slot="' + sid + '">간식주기 💎' + SNACK + '</button>') +
      '<button class="btn ghost" data-cact="picker" data-slot="' + sid + '">교체하기</button>' +
      '</div>' +
      '<div class="foot" style="margin-top:8px">' +
      '<button class="btn ghost" data-cact="remove" data-slot="' + sid + '">쉬게 하기</button>' +
      '<button class="btn ghost" data-act="sheet-close">닫기</button>' +
      '</div>'
    );
  }
  function openPicker(sid) {
    var owned = Object.keys(CF.staff);
    var out = '<div class="grab"></div><h3>알바생 고르기</h3>' +
      '<p class="hint">' + slotLabel(sid) + ' 자리에 세울 친구를 골라 주세요</p>';
    if (!owned.length) {
      out += '<div class="empty">아직 영입한 친구가 없어요.<br>아래 대기 중인 친구들에서 먼저 영입해 주세요.</div>';
    } else {
      out += owned.map(function (id) {
        var p = BY[id], st = statOf(id), cur = slotOf(id);
        return '<button class="cf-pickrow" data-cact="place" data-slot="' + sid + '" data-id="' + id + '">' +
          '<img src="' + p.img + '" alt="">' +
          '<span class="cf-picktx"><b>' + esc(p.name) + '</b>' +
          '<i>Lv.' + st.lv + ' · ⭐' + st.star + ' · ' + st.sec + '초' + (cur ? ' · ' + slotLabel(cur) + ' 자리' : '') + '</i></span>' +
          '<span class="cf-pickgo">' + (cur === sid ? '지금' : '›') + '</span></button>';
      }).join('');
    }
    out += '<div class="foot"><button class="btn ghost" data-act="sheet-close">닫기</button></div>';
    openSheet(out);
  }
  function openFriendSheet(id) {
    var p = BY[id];
    if (!p) return;
    var owned = !!CF.staff[id], cur = slotOf(id);
    var st = owned ? statOf(id) : { lv: 1, star: p.star, sec: p.sec };
    var out = '<div class="grab"></div>' +
      '<h3>' + esc(p.name) + '</h3>' +
      '<p class="hint">' + (p.kind === 'cat' ? '고양이' : '강아지') + ' 친구' + (cur ? ' · ' + slotLabel(cur) + ' 자리에서 일하는 중' : (owned ? ' · 쉬는 중' : ' · 아직 영입 전')) + '</p>' +
      '<div class="card" style="display:flex;gap:12px;align-items:center;margin-top:8px">' +
      '<img src="' + p.img + '" alt="" style="width:72px;height:72px;border-radius:18px;background:#0C1222;flex:0 0 auto">' +
      '<div><div style="font-family:Jua;font-size:17px">⭐ ' + st.star + ' · ⏱ ' + st.sec + '초</div>' +
      '<div style="font-size:12px;color:var(--brown-2);margin-top:3px;line-height:1.45">' + esc(p.desc) + '</div></div>' +
      '</div>';
    if (!owned) {
      out += '<div class="foot"><button class="btn ghost" data-act="sheet-close">다음에</button>' +
        '<button class="btn pri" data-cact="recruit" data-id="' + id + '">💎 ' + p.cost + ' 영입하기</button></div>';
    } else {
      out += '<div class="foot">' +
        (cur
          ? '<button class="btn pri" data-cact="remove" data-slot="' + cur + '">쉬게 하기</button>'
          : (emptySlot()
            ? '<button class="btn pri" data-cact="quickplace" data-id="' + id + '">카페에 배치하기</button>'
            : '<button class="btn ghost" disabled>빈 자리가 없어요</button>')) +
        (st.lv >= MAX_LV ? '<button class="btn ghost" disabled>👑 최고</button>'
          : '<button class="btn ghost" data-cact="snackid" data-id="' + id + '">간식주기 💎' + SNACK + '</button>') +
        '</div>';
    }
    openSheet(out);
  }
  function openHelp() {
    openSheet(
      '<div class="grab"></div>' +
      '<h3>☕ 별빛 냥멍 카페</h3>' +
      '<p class="hint">고양이 4 · 강아지 4가 함께 만드는 밤 카페</p>' +
      '<div class="card" style="margin-top:8px;font-size:13px;line-height:1.85;color:var(--brown-2)">' +
      '· 카운터에 선 알바생은 <b>저절로 ⭐</b>를 벌어요<br>' +
      '· 🐾 <b>손님 주문</b>이 오면 아래 메뉴 버튼을 눌러 팔아요 — 단가만큼 ⭐!<br>' +
      '· 주문을 맞히면 <b>피버 게이지 +15%</b>, 콤보가 쌓여요<br>' +
      '· 🧁 <b>2개 세트 주문</b>이 오면 두 메뉴를 차례로 눌러요 — <b>합산 단가 ×1.5!</b><br>' +
      '· ⏱️ <b>30초 러시</b>로 손님을 얼마나 많이 모시는지 겨뤄요 (BEST 기록!)<br>' +
      '· 📖 <b>단골 도감</b> — 손님 10종에게 3번 🥉 · 8번 🥈 · 15번 👑 단골 배지!<br>' +
      '· 📋 <b>메뉴판</b>에서 ⭐로 새 메뉴를 열고 <b>단가를 올려요</b><br>' +
      '· 카운터를 <b>콕콕 찍으면</b> ⭐가 바로 쌓이고 피버 게이지가 올라가요<br>' +
      '· 게이지 <b>100%</b> → 10초 동안 <b>⭐ 2배 피버 타임!</b><br>' +
      '· <b>간식주기 💎' + SNACK + '</b> → 그 친구가 자라요 (최대 Lv.' + MAX_LV + ')<br>' +
      '· <b>교체하기</b>로 다른 친구와 자리를 바꿀 수 있어요<br>' +
      '· 3번 자리 💎' + SLOT_COST.s3 + ' · 4번 자리 💎' + SLOT_COST.s4 + '로 열려요<br>' +
      '· 📚 퀴즈 통과 → <b>💎 40</b>을 받아요' +
      '</div>' +
      '<div class="foot"><button class="btn pri" data-act="sheet-close">좋아!</button></div>'
    );
  }

  /* ---------- 동작 ---------- */
  function snack(sid) {
    var id = CF.slots[sid];
    if (!id) return;
    snackId(id, sid);
  }
  function snackId(id, sid) {
    if (!CF.staff[id]) return;
    var st = statOf(id);
    if (st.lv >= MAX_LV) { toast('이미 Lv.' + MAX_LV + ' · 최고예요 👑'); return; }
    if (CF.gem < SNACK) { toast('💎 ' + SNACK + '이 필요해요 · 퀴즈로 모아 보세요'); return; }
    CF.gem -= SNACK;
    CF.staff[id].lv = st.lv + 1;
    var m = {};
    m[P('gem')] = CF.gem;
    m[P('staff/' + id + '/lv')] = st.lv + 1;
    cwrite(m);
    sfx('buy');
    render(true);
    /* 열려 있던 시트를 새 값으로 다시 그린다 */
    if (sid && CF.slots[sid] === id) openSlotSheet(sid);
    else openFriendSheet(id);
    var nst = statOf(id);
    toast('🍰 ' + BY[id].name + '가 Lv.' + nst.lv + ' · ⭐' + nst.star + ' (' + nst.sec + '초)');
  }
  function unlock(sid) {
    var cost = SLOT_COST[sid];
    if (!cost) return;
    if (CF.gem < cost) { toast('💎 ' + cost + '이 필요해요 · 퀴즈로 모아 보세요'); return; }
    CF.gem -= cost;
    CF.open[sid] = true;
    var m = {};
    m[P('gem')] = CF.gem;
    m[P('open/' + sid)] = true;
    cwrite(m);
    sfx('buy');
    render(true);
    toast('새 자리가 열렸어요! 친구를 넣어 보세요');
  }
  function place(sid, id) {
    if (!CF.staff[id] || !CF.open[sid]) return;
    var cur = slotOf(id);
    var m = {};
    if (cur && cur !== sid) {
      var other = CF.slots[sid] || null;
      CF.slots[cur] = other;
      CF.slots[sid] = id;
      m[P('slots/' + cur)] = other;
      m[P('slots/' + sid)] = id;
      CF.acc[cur] = 0;
    } else if (cur === sid) {
      closeSheet();
      return;
    } else {
      CF.slots[sid] = id;
      m[P('slots/' + sid)] = id;
    }
    CF.acc[sid] = 0;
    cwrite(m);
    sfx('buy');
    closeSheet();
    render(true);
    toast(BY[id].name + ' 배치 완료!');
  }
  function removeStaff(sid) {
    if (!CF.slots[sid]) return;
    var id = CF.slots[sid];
    CF.slots[sid] = null;
    CF.acc[sid] = 0;
    var m = {};
    m[P('slots/' + sid)] = null;
    cwrite(m);
    closeSheet();
    render(true);
    toast(BY[id].name + '는 잠깐 쉬어요');
  }
  function recruit(id) {
    var p = BY[id];
    if (!p || CF.staff[id]) return;
    if (CF.gem < p.cost) { toast('💎 ' + p.cost + '이 필요해요 · 퀴즈로 모아 보세요'); return; }
    CF.gem -= p.cost;
    CF.staff[id] = { lv: 1 };
    var m = {};
    m[P('gem')] = CF.gem;
    m[P('staff/' + id + '/lv')] = 1;
    cwrite(m);
    sfx('buy');
    closeSheet();
    render(true);
    var sid = emptySlot();
    if (sid) {
      setTimeout(function () { toast(p.name + ' 영입! ' + slotLabel(sid) + ' 자리에 넣을까요?'); }, 300);
    } else {
      toast(p.name + ' 영입 완료!');
    }
  }
  function quickPlace(id) {
    var sid = emptySlot();
    if (!sid) { toast('빈 자리가 없어요 · 자리를 열거나 교체해 주세요'); return; }
    place(sid, id);
  }
  function toggleSound() {
    CF.sound = !CF.sound;
    try { localStorage.setItem(SND_KEY, CF.sound ? '1' : '0'); } catch (e) { }
    var snd = document.getElementById('cfSnd');
    if (snd) snd.textContent = CF.sound ? '🔊' : '🔇';
    if (CF.sound) sfx('coin');
    toast(CF.sound ? '소리 켬' : '소리 끔');
  }

  /* ---------- 퀴즈 보상 ---------- */
  function award(n) {
    if (!S.root || !S.who) return;
    if (!CF.loaded || CF.who !== S.who) load();
    CF.gem += n;
    var m = {};
    m[P('gem')] = CF.gem;
    cwrite(m);
    if (CF.built) paint();
  }
  function power() {
    var c = (S.root && S.who && S.root[S.who] && S.root[S.who].cafe) || null;
    var st = (c && c.staff) || {};
    var n = 0;
    Object.keys(st).forEach(function (id) {
      if (!BY[id]) return;
      n += Math.min(MAX_LV, Math.max(1, Number(st[id] && st[id].lv) || 1));
    });
    return n;
  }

  /* ---------- 클릭 ---------- */
  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('[data-cact]') : null;
    if (!el) return;
    var a = el.getAttribute('data-cact');
    var slot = el.getAttribute('data-slot');
    var id = el.getAttribute('data-id');
    switch (a) {
      case 'tap': tapCounter(ev); break;
      case 'sound': toggleSound(); break;
      case 'help': openHelp(); break;
      case 'slot': openSlotSheet(slot); break;
      case 'snack': snack(slot); break;
      case 'snackid': snackId(id, null); break;
      case 'unlock': unlock(slot); break;
      case 'picker': openPicker(slot); break;
      case 'place': place(slot, id); break;
      case 'remove': removeStaff(slot); break;
      case 'friend': openFriendSheet(id); break;
      case 'recruit': recruit(id); break;
      case 'quickplace': quickPlace(id); break;
      case 'sell': sell(el, el.getAttribute('data-menu')); break;
      case 'rush': closeSheet(); startRush(); break;
      case 'rushend': endRush(); break;
      case 'dex': openDex(); break;
      case 'menuopen': menuOpen(el.getAttribute('data-menu')); break;
      case 'menulv': menuLvUp(el.getAttribute('data-menu')); break;
      case 'light': lightUp(); break;
    }
  }, true);

  document.addEventListener('visibilitychange', function () {
    if (document.hidden && CF.dirty) saveStars();
  });
  window.addEventListener('pagehide', function () { if (CF.dirty) saveStars(); });

  window.CAFE = {
    enter: enter,
    render: function () { render(false); },
    stop: stop,
    award: award,
    power: power,
    gemOf: gemOf,
    dayN: dayN
  };
})();
