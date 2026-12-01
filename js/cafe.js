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

  var CF = {
    who: null, loaded: false, built: false,
    gem: 200, since: '', stars: 0,
    open: { s1: true, s2: true, s3: false, s4: false },
    slots: { s1: null, s2: null, s3: null, s4: null },
    staff: {}, acc: {},
    gauge: 0, fever: false, feverLeft: 0,
    last: 0, dirty: false, lastSave: 0, timer: null, sound: true, painted: {}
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

    body += '<div class="cf-body">' +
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
