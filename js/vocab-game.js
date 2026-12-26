/* 🎮 영단어 800 — 게임 모드 (60초 타임어택 · 하트 3개 서바이벌 · 스피드 짝 맞추기)
   기록은 새 잎 경로 vocabGame/<k1|k2>/... 과 localStorage 에만 저장한다.
   기존 학습 기록(k1|k2/voca · stickers)은 절대 건드리지 않는다. */
(function () {
  'use strict';

  var WORLD = [
    { tag: 'WORLD 01', name: '새싹 숲', from: 1, to: 5 },
    { tag: 'WORLD 02', name: '반짝 해변', from: 6, to: 10 },
    { tag: 'WORLD 03', name: '구름 산', from: 11, to: 15 },
    { tag: 'WORLD 04', name: '별빛 성', from: 16, to: 20 },
    { tag: 'WORLD 05', name: '무지개 다리', from: 21, to: 25 },
    { tag: 'WORLD 06', name: '햇살 들판', from: 26, to: 30 },
    { tag: 'WORLD 07', name: '달빛 호수', from: 31, to: 35 },
    { tag: 'WORLD 08', name: '우주 정거장', from: 36, to: 40 }
  ];
  var TIME_MS = 60000;
  var MATCH_XP = 20;
  var SAVE_PREFIX = 'vocabGame/';
  var LKEY = 'agit.vocabGame.v1.';

  /* ---------- 작은 도구 ---------- */
  function esc2(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function num(v) { v = Number(v); return (isFinite(v) && v > 0) ? v : 0; }
  function minPos(a, b) {
    a = num(a); b = num(b);
    if (a && b) return Math.min(a, b);
    return a || b || 0;
  }
  function nf2(n) {
    if (typeof window.nf === 'function') return window.nf(n);
    return String(Number(n) || 0).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function secText(ms) { return (Math.max(0, Number(ms) || 0) / 1000).toFixed(1) + '초'; }
  function toast2(msg) { if (typeof window.toast === 'function') window.toast(msg); }
  function sfx(kind) { if (window.VOCA && typeof VOCA.sfx === 'function') VOCA.sfx(kind); }
  function say(t) { if (window.VOCA && typeof VOCA.say === 'function') VOCA.say(t); }

  /* ---------- 현재 아이·단어 데이터 ---------- */
  function curWho() {
    var w = (window.S && S.who) || '';
    return (w === 'k1' || w === 'k2') ? w : 'k1';
  }
  function daysOf(who) {
    var D = window.VOCA_DATA || {};
    return D[who] || D.k1 || [];
  }
  function allPool(who) {
    var ds = daysOf(who), out = [], d, i;
    for (d = 0; d < ds.length; d++) {
      var ws = ds[d].w || [];
      for (i = 0; i < ws.length; i++) out.push({ d: d + 1, i: i, it: ws[i] });
    }
    return out;
  }
  function poolFor(who, rangeKey) {
    var all = allPool(who);
    if (!rangeKey || rangeKey === 'all') return all;
    var m = /^w(\d+)$/.exec(rangeKey);
    if (!m) return all;
    var w = WORLD[Number(m[1]) - 1];
    if (!w) return all;
    var out = all.filter(function (x) { return x.d >= w.from && x.d <= w.to; });
    return out.length ? out : all;
  }
  function rangeLabel(rangeKey) {
    if (!rangeKey || rangeKey === 'all') return '전체';
    var m = /^w(\d+)$/.exec(rangeKey);
    var w = m ? WORLD[Number(m[1]) - 1] : null;
    return w ? (w.name + ' ' + w.from + '~' + w.to + '일') : '전체';
  }

  /* ---------- 기록 (새 잎 경로 vocabGame/<who>/... + localStorage 병행) ---------- */
  function readLocal(who) {
    try {
      var raw = localStorage.getItem(LKEY + who);
      if (!raw) return {};
      var r = JSON.parse(raw);
      return (r && typeof r === 'object') ? r : {};
    } catch (e) { return {}; }
  }
  function writeLocal(who, rec) {
    try { localStorage.setItem(LKEY + who, JSON.stringify(rec)); } catch (e) { }
  }
  function recOf(who) {
    var rem = (((window.S && S.root && S.root.vocabGame) || {})[who]) || {};
    var loc = readLocal(who);
    var rb = (rem && rem.best) || {};
    var lb = (loc && loc.best) || {};
    return {
      xp: Math.max(num(rem.xp), num(loc.xp)),
      best: {
        timeattack: Math.max(num(rb.timeattack), num(lb.timeattack)),
        survivalStage: Math.max(num(rb.survivalStage), num(lb.survivalStage)),
        survivalScore: Math.max(num(rb.survivalScore), num(lb.survivalScore)),
        matchMs: minPos(rb.matchMs, lb.matchMs)
      }
    };
  }
  function commit(who, gainedXp, bestPatch) {
    var cur = recOf(who);
    var nb = {
      timeattack: cur.best.timeattack,
      survivalStage: cur.best.survivalStage,
      survivalScore: cur.best.survivalScore,
      matchMs: cur.best.matchMs
    };
    var upd = {}, changed = false, nx = cur.xp;
    if (gainedXp && gainedXp > 0) {
      nx = cur.xp + gainedXp;
      upd[SAVE_PREFIX + who + '/xp'] = nx;
      changed = true;
    }
    if (bestPatch) {
      for (var k in bestPatch) {
        if (!Object.prototype.hasOwnProperty.call(bestPatch, k)) continue;
        var v = Number(bestPatch[k]);
        if (!isFinite(v) || v <= 0) continue;
        if (k === 'matchMs') {
          if (!nb.matchMs || v < nb.matchMs) {
            nb.matchMs = v;
            upd[SAVE_PREFIX + who + '/best/matchMs'] = v;
            changed = true;
          }
        } else if (v > num(nb[k])) {
          nb[k] = v;
          upd[SAVE_PREFIX + who + '/best/' + k] = v;
          changed = true;
        }
      }
    }
    if (!changed) return;
    writeLocal(who, { xp: nx, best: nb, at: Date.now() });
    if (typeof window.writeMany === 'function') window.writeMany(upd);
  }

  /* ---------- 문제 만들기 ---------- */
  function makeOpts(it, bank) {
    var ans = it[1];
    var uniq = {}; uniq[ans] = 1;
    var opts = [ans];
    var src = shuffle(bank);
    for (var i = 0; i < src.length && opts.length < 4; i++) {
      var m = src[i].it[1];
      if (!m || uniq[m]) continue;
      uniq[m] = 1; opts.push(m);
    }
    return shuffle(opts);
  }
  function makeQ(x, bank) {
    var it = x.it;
    return { d: x.d, i: x.i, it: it, prompt: it[0], hint: it[2] || '', ans: it[1], opts: makeOpts(it, bank) };
  }
  function Bag(pool) { this.pool = pool; this.q = []; this.last = null; }
  Bag.prototype.next = function () {
    if (!this.q.length) {
      this.q = shuffle(this.pool);
      if (this.q.length > 1 && this.last && this.q[0] === this.last) {
        var t = this.q[0]; this.q[0] = this.q[1]; this.q[1] = t;
      }
    }
    var x = this.q.shift(); this.last = x; return x;
  };
  function nextQ(st) {
    var x = st.bag.next();
    if (!x) return null;
    st.qn = (st.qn || 0) + 1;
    var bank = st.pool;
    if (st.kind === 'timeattack' && bank.length < 8) bank = allPool(st.who);
    return makeQ(x, bank);
  }

  /* ---------- 상태 ---------- */
  var G = { open: false, state: null, range: 'all', tick: null, wait: null };

  function clearTimers() {
    if (G.tick) { clearInterval(G.tick); G.tick = null; }
    if (G.wait) { clearTimeout(G.wait); G.wait = null; }
  }
  function startTick() {
    if (G.tick) { clearInterval(G.tick); G.tick = null; }
    G.tick = setInterval(tickFn, 100);
  }
  function tickFn() {
    var st = G.state;
    if (!st || st.mode !== 'play') return;
    if (st.kind === 'timeattack') {
      var left = st.endAt - Date.now();
      if (left <= 0) { finishTime(); return; }
      updateTimeDom();
    } else if (st.kind === 'match') {
      if (st.startAt) updateMatchTimeDom(Date.now() - st.startAt);
    }
  }

  /* ---------- 게임 모드 홈 ---------- */
  function statCell(label, value) {
    return '<div class="vg-stat"><span>' + label + '</span><b>' + esc2(value) + '</b></div>';
  }
  function gameCard(kind, ico, title, sub, cls) {
    return '<button type="button" class="vg-game ' + cls + '" data-vg="start" data-kind="' + kind + '">' +
      '<span class="vg-gico" aria-hidden="true">' + ico + '</span>' +
      '<span class="vg-gtx"><b>' + title + '</b><small>' + sub + '</small></span>' +
      '<span class="vg-play" aria-hidden="true">▶</span></button>';
  }
  function homeHtml() {
    var who = curWho();
    var rec = recOf(who);
    var b = rec.best;
    var pool = poolFor(who, G.range);
    var allN = allPool(who).length;
    var h = '';
    h += '<div class="vg-home">';
    h += '<section class="vg-hero">' +
      '<div class="vg-hero-deco" aria-hidden="true"><i>✦</i><i>✧</i><i>✦</i><i>✧</i></div>' +
      '<div class="vg-hero-ttl"><span class="vg-hero-ico" aria-hidden="true">🎮</span>게임 모드</div>' +
      '<div class="vg-hero-sub">누적 <b>' + nf2(rec.xp) + ' XP</b> · 오늘도 재미있게!</div>' +
      '<div class="vg-stats">' +
        statCell('⚡ 타임어택 최고', b.timeattack ? b.timeattack + '점' : '-') +
        statCell('💗 서바이벌 최고', b.survivalStage ? 'Stg ' + b.survivalStage : '-') +
        statCell('🃏 짝 맞추기 최단', b.matchMs ? secText(b.matchMs) : '-') +
      '</div>' +
      '</section>';
    h += '<div class="vg-rangehd"><b>단어 범위</b><span>' + esc2(rangeLabel(G.range)) + ' · ' + pool.length + '개</span></div>';
    h += '<div class="vg-ranges" role="tablist" aria-label="단어 범위">';
    h += '<button type="button" role="tab" class="vg-rchip' + (G.range === 'all' ? ' on' : '') + '" data-vg="range" data-r="all" aria-selected="' + (G.range === 'all') + '">전체 (' + allN + ')</button>';
    for (var i = 0; i < WORLD.length; i++) {
      var key = 'w' + (i + 1), w = WORLD[i];
      h += '<button type="button" role="tab" class="vg-rchip' + (G.range === key ? ' on' : '') + '" data-vg="range" data-r="' + key + '" aria-selected="' + (G.range === key) + '" title="' + w.tag + ' · ' + w.from + '~' + w.to + '일">' + esc2(w.name) + '</button>';
    }
    h += '</div>';
    h += '<div class="vg-games">' +
      gameCard('timeattack', '⚡', '60초 타임어택', '60초 동안 최고 점수에 도전!', 'g-time') +
      gameCard('survival', '❤️', '하트 3개 서바이벌', '하트 3개로 스테이지 돌파!', 'g-surv') +
      gameCard('match', '🃏', '스피드 짝 맞추기', '영어–뜻 빠르게 짝 맞추기!', 'g-match') +
      '</div>';
    h += '</div>';
    return h;
  }

  /* ---------- 게임 열기·닫기 ---------- */
  function openGame(kind) {
    if (kind !== 'timeattack' && kind !== 'survival' && kind !== 'match') return;
    var who = curWho();
    var pool = poolFor(who, G.range);
    if (pool.length < 4) { toast2('단어를 불러오지 못했어요'); return; }
    var v = document.getElementById('vgView');
    if (!v) return;
    clearTimers();
    if (!G.open) {
      G.open = true;
      if (typeof window.histPush === 'function') window.histPush('vg');
    }
    v.classList.add('on');
    document.body.style.overflow = 'hidden';
    v.scrollTop = 0;
    G.state = { mode: 'ready', kind: kind, who: who, range: G.range, pool: pool };
    render();
  }
  function closeGame(noHist) {
    if (!G.open) return;
    clearTimers();
    var v = document.getElementById('vgView');
    if (v) v.classList.remove('on');
    document.body.style.overflow = '';
    G.open = false;
    G.state = null;
    if (!noHist && typeof window.histDrop === 'function') window.histDrop();
  }
  function goHome() {
    if (!G.open) return;
    closeGame(false);
    if (window.VOCA && typeof VOCA.refreshHome === 'function') VOCA.refreshHome();
  }
  function pop() {
    if (!G.open) return false;
    closeGame(true);
    if (window.VOCA && typeof VOCA.refreshHome === 'function') VOCA.refreshHome();
    return true;
  }

  /* ---------- 화면 그리기 ---------- */
  function paint() {
    var box = document.getElementById('vgLearn');
    if (!box) return;
    var st = G.state;
    if (!st) { box.innerHTML = ''; return; }
    if (st.mode === 'ready') box.innerHTML = readyHtml(st);
    else if (st.mode === 'play') box.innerHTML = playHtml(st);
    else if (st.mode === 'result') box.innerHTML = resultHtml(st);
  }
  var render = paint;

  function topBar(st, title) {
    return '<div class="vg-top">' +
      '<button type="button" class="vg-bk" data-vg="home" aria-label="게임 목록으로">←</button>' +
      '<div class="vg-ttl"><b>' + esc2(title) + '</b><small>' + esc2(rangeLabel(st.range)) + ' · ' + st.pool.length + '단어</small></div>' +
      '<span class="vg-badge">' + (st.who === 'k1' ? '윤이' : '봄이') + '</span>' +
      '</div>';
  }

  var READY_META = {
    timeattack: {
      em: '⚡', title: '60초 타임어택',
      lines: ['60초 동안 영어 단어를 보고', '알맞은 뜻을 빠르게 고르세요!'],
      tip: '맞히면 점수와 콤보가 쌓이고 XP도 올라가요 · 60초 뒤 자동 종료!'
    },
    survival: {
      em: '💗', title: '하트 3개 서바이벌',
      lines: ['하트 3개로 도전!', '5문제를 풀 때마다 Stage가 올라가요.'],
      tip: '틀리면 하트가 하나 줄어요 · 하트가 0이 되면 끝!'
    },
    match: {
      em: '🃏', title: '스피드 짝 맞추기',
      lines: ['영어 카드와 뜻 카드를', '빠르게 짝지어 보세요!'],
      tip: '첫 카드를 누르면 시간이 시작돼요 · 5쌍을 모두 맞히면 끝!'
    }
  };
  function readyHtml(st) {
    var m = READY_META[st.kind] || READY_META.timeattack;
    var h = topBar(st, m.title);
    h += '<div class="vg-ready">' +
      '<div class="vg-ready-em" aria-hidden="true">' + m.em + '</div>' +
      '<h2>' + m.title + '</h2>' +
      m.lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') +
      (st.kind === 'survival' ? '<div class="vg-heartdemo" aria-label="하트 3개">❤️❤️❤️</div>' : '') +
      '<div class="vg-tip">' + m.tip + '</div>' +
      '<button type="button" class="vg-startbtn" data-vg="go">시작! ▶</button>' +
      '</div>';
    return h;
  }

  function playHtml(st) {
    if (st.kind === 'timeattack') return timePlayHtml(st);
    if (st.kind === 'survival') return survPlayHtml(st);
    return matchHtml(st);
  }
  function qCardHtml(st) {
    var q = st.q;
    if (!q) return '';
    var opts = q.opts.map(function (o, i) {
      var cls = 'vg-opt';
      if (st.pick >= 0) {
        if (o === q.ans) cls += ' ok';
        else if (i === st.pick) cls += ' no';
      }
      return '<button type="button" class="' + cls + '" data-vg="pick" data-i="' + i + '"' + (st.pick >= 0 ? ' disabled' : '') + '>' + esc2(o) + '</button>';
    }).join('');
    var fb = '';
    if (st.pick >= 0) {
      var good = q.opts[st.pick] === q.ans;
      if (good) {
        fb = '<div class="vg-fb ok"><b>정답! +' + (st.lastPts || 10) + '점</b>' + (st.combo >= 2 ? ' 🔥 콤보 ' + st.combo + '!' : '') + '</div>';
      } else {
        fb = '<div class="vg-fb no"><b>아쉬워요!</b> 정답은 <b>' + esc2(q.ans) + '</b></div>';
      }
    }
    return '<div class="vg-qcard">' +
      '<div class="vg-qtype">뜻이 무엇일까요?</div>' +
      '<div class="vg-qword">' + esc2(q.it[0]) + '<small>[' + esc2(q.it[2] || '') + ']</small></div>' +
      '<button type="button" class="vg-say" data-vg="say" data-t="' + esc2(q.it[0]) + '">🔊 발음 듣기</button>' +
      '<div class="vg-opts">' + opts + '</div>' + fb + '</div>';
  }
  function timePlayHtml(st) {
    var left = Math.max(0, st.endAt - Date.now());
    var sec = Math.ceil(left / 1000);
    var pct = Math.max(0, Math.min(100, (left / TIME_MS) * 100));
    return topBar(st, '⚡ 60초 타임어택') +
      '<div class="vg-hud">' +
        '<div class="vg-hudpill time"><span>⏱</span><b id="vgTime">' + sec + '</b><small>초</small></div>' +
        '<div class="vg-hudpill score"><span>점수</span><b id="vgScore">' + nf2(st.score) + '</b></div>' +
        '<div class="vg-hudpill combo' + (st.combo >= 2 ? ' hot' : '') + '"><span>🔥 콤보</span><b id="vgCombo">' + st.combo + '</b></div>' +
      '</div>' +
      '<div class="vg-timebar"><i id="vgTimeBar" style="width:' + pct.toFixed(1) + '%"></i></div>' +
      qCardHtml(st) +
      '<div class="vg-foot">맞히면 점수와 콤보가 올라가요 · 60초 뒤 자동 종료!</div>';
  }
  function survPlayHtml(st) {
    var hearts = '';
    for (var i = 0; i < 3; i++) hearts += (i < st.hearts ? '❤️' : '🤍');
    var qInStage = Math.min(5, st.stageQ + 1);
    return topBar(st, '💗 하트 3개 서바이벌') +
      '<div class="vg-hud">' +
        '<div class="vg-hudpill time" aria-label="남은 하트 ' + st.hearts + '개"><b class="vg-hearts">' + hearts + '</b></div>' +
        '<div class="vg-hudpill score"><span>Stage ' + st.stage + '</span><b>' + qInStage + '/5</b></div>' +
        '<div class="vg-hudpill combo' + (st.combo >= 2 ? ' hot' : '') + '"><span>점수</span><b id="vgScore">' + nf2(st.score) + '</b></div>' +
      '</div>' +
      qCardHtml(st) +
      '<div class="vg-foot">' + (st.combo >= 2 ? '🔥 콤보 ' + st.combo + ' · ' : '') + '틀리면 하트가 하나 줄어요!</div>';
  }
  function matchHtml(st) {
    var cards = st.cards.map(function (c, idx) {
      var cls = 'vg-card ' + c.kind;
      if (st.doneSet && st.doneSet[c.k]) cls += ' done';
      if (st.sel === idx) cls += ' sel';
      if (st.bad && (st.bad[0] === idx || st.bad[1] === idx)) cls += ' bad';
      var dis = (st.doneSet && st.doneSet[c.k]) ? ' disabled' : '';
      return '<button type="button" class="' + cls + '" data-vg="card" data-i="' + idx + '"' + dis + '>' + esc2(c.text) + '</button>';
    }).join('');
    var remaining = st.pairs.length - st.matched;
    var elapsed = st.startAt ? (Date.now() - st.startAt) : 0;
    return topBar(st, '🃏 스피드 짝 맞추기') +
      '<div class="vg-hud">' +
        '<div class="vg-hudpill time"><span>⏱</span><b id="vgMatchTime">' + secText(elapsed) + '</b></div>' +
        '<div class="vg-hudpill score"><span>짝</span><b>' + st.matched + ' / ' + st.pairs.length + '</b></div>' +
        '<div class="vg-hudpill combo"><span>남은 카드</span><b>' + (remaining * 2) + '</b></div>' +
      '</div>' +
      '<div class="vg-mgrid">' + cards + '</div>' +
      '<div class="vg-foot">' + (st.startAt ? '같은 짝을 찾으면 카드가 사라져요!' : '첫 카드를 누르면 시간이 시작돼요!') + '</div>';
  }
  function updateTimeDom() {
    var st = G.state;
    if (!st || st.kind !== 'timeattack' || st.mode !== 'play') return;
    var left = Math.max(0, st.endAt - Date.now());
    var t = document.getElementById('vgTime');
    if (t) t.textContent = Math.ceil(left / 1000);
    var bar = document.getElementById('vgTimeBar');
    if (bar) bar.style.width = Math.max(0, Math.min(100, (left / TIME_MS) * 100)).toFixed(1) + '%';
  }
  function updateMatchTimeDom(ms) {
    var t = document.getElementById('vgMatchTime');
    if (t) t.textContent = secText(ms);
  }

  /* ---------- 시작 ---------- */
  function startPlay() {
    var st = G.state;
    if (!st) return;
    clearTimers();
    var kind = st.kind, who = st.who, pool = st.pool, range = st.range;
    var st2 = { mode: 'play', kind: kind, who: who, range: range, pool: pool, bag: new Bag(pool) };
    if (kind === 'timeattack') {
      st2.finished = false; st2.score = 0; st2.right = 0; st2.wrong = 0;
      st2.combo = 0; st2.maxCombo = 0; st2.xp = 0; st2.pick = -1; st2.locked = false; st2.qn = 0;
      st2.endAt = Date.now() + TIME_MS;
      st2.q = nextQ(st2);
      G.state = st2; paint(); startTick(); updateTimeDom();
    } else if (kind === 'survival') {
      st2.finished = false; st2.hearts = 3; st2.stage = 1; st2.stageQ = 0;
      st2.score = 0; st2.right = 0; st2.wrong = 0; st2.combo = 0; st2.maxCombo = 0; st2.xp = 0;
      st2.pick = -1; st2.locked = false; st2.qn = 0;
      st2.q = nextQ(st2);
      G.state = st2; paint();
    } else if (kind === 'match') {
      var pairs = buildPairs(pool);
      st2.pairs = pairs;
      st2.cards = buildCards(pairs);
      st2.doneSet = {}; st2.sel = null; st2.matched = 0; st2.locked = false;
      st2.startAt = 0; st2.bad = null; st2.finished = false;
      G.state = st2; paint(); startTick();
    }
  }
  function buildPairs(pool) {
    var target = Math.min(5, pool.length);
    var src = shuffle(pool), used = {}, pairs = [];
    for (var i = 0; i < src.length && pairs.length < target; i++) {
      var it = src[i].it;
      if (!it || used[it[0]] || used[it[1]]) continue;
      used[it[0]] = 1; used[it[1]] = 1;
      pairs.push({ it: it, d: src[i].d, i: src[i].i });
    }
    if (pairs.length < Math.min(4, pool.length)) {
      for (var j = 0; j < src.length && pairs.length < Math.min(4, pool.length); j++) {
        var x = src[j].it;
        if (!x || pairs.some(function (p) { return p.it === x; })) continue;
        pairs.push({ it: x, d: src[j].d, i: src[j].i });
      }
    }
    return pairs;
  }
  function buildCards(pairs) {
    var cards = [];
    pairs.forEach(function (p, k) {
      cards.push({ k: k, kind: 'en', text: p.it[0] });
      cards.push({ k: k, kind: 'ko', text: p.it[1] });
    });
    return shuffle(cards);
  }

  /* ---------- 정답 처리 ---------- */
  function pickAnswer(i) {
    var st = G.state;
    if (!st || st.mode !== 'play' || st.kind === 'match' || st.pick >= 0 || st.locked) return;
    var q = st.q;
    if (!q || !q.opts[i]) return;
    var good = q.opts[i] === q.ans;
    st.pick = i; st.locked = true; st.lastPts = 0;
    if (good) {
      st.right++;
      st.combo++;
      if (st.combo > st.maxCombo) st.maxCombo = st.combo;
      var pts = 10 + Math.min(st.combo - 1, 5) * 2;
      st.lastPts = pts;
      st.score += pts;
      st.xp += Math.round(pts / 2);
      if (st.kind === 'survival') st.stageQ++;
      sfx('ok');
    } else {
      st.wrong++;
      st.combo = 0;
      if (st.kind === 'survival') { st.hearts--; st.stageQ++; }
      sfx('no');
    }
    paint();
    var delay = good ? 430 : (st.kind === 'survival' ? 950 : 850);
    G.wait = setTimeout(function () {
      G.wait = null;
      var s = G.state;
      if (!s || s.mode !== 'play' || s !== st) return;
      if (st.kind === 'timeattack') {
        if (st.endAt - Date.now() <= 0) { finishTime(); return; }
        st.pick = -1; st.locked = false; st.q = nextQ(st); paint(); updateTimeDom();
      } else if (st.kind === 'survival') {
        if (st.hearts <= 0) { finishSurvival(); return; }
        if (st.stageQ >= 5) {
          st.stage++;
          st.stageQ = 0;
          toast2('🎉 Stage ' + st.stage + ' 돌파!');
        }
        st.pick = -1; st.locked = false; st.q = nextQ(st); paint();
      }
    }, delay);
  }

  /* ---------- 타임어택 종료 ---------- */
  function finishTime() {
    var st = G.state;
    if (!st || st.kind !== 'timeattack' || st.mode !== 'play' || st.finished) return;
    st.finished = true; st.mode = 'result';
    clearTimers();
    var who = st.who;
    var before = recOf(who);
    var score = st.score;
    var newRec = score > 0 && score > before.best.timeattack;
    var bestAfter = Math.max(before.best.timeattack, score);
    if (score > 0 || st.xp > 0) commit(who, st.xp, score > 0 ? { timeattack: score } : null);
    st.res = {
      kind: 'timeattack', score: score, right: st.right, wrong: st.wrong,
      maxCombo: st.maxCombo, xp: st.xp, newRec: newRec, best: bestAfter
    };
    paint();
    if (newRec) sfx('win'); else sfx('star');
  }

  /* ---------- 서바이벌 종료 ---------- */
  function finishSurvival() {
    var st = G.state;
    if (!st || st.kind !== 'survival' || st.mode !== 'play' || st.finished) return;
    st.finished = true; st.mode = 'result';
    clearTimers();
    var who = st.who;
    var before = recOf(who);
    var stage = st.stage, score = st.score;
    var newStage = score > 0 && stage > before.best.survivalStage;
    var newScore = score > 0 && score > before.best.survivalScore;
    if (score > 0 || st.xp > 0) {
      commit(who, st.xp, score > 0 ? { survivalStage: stage, survivalScore: score } : null);
    }
    st.res = {
      kind: 'survival', stage: stage, score: score, right: st.right, wrong: st.wrong,
      maxCombo: st.maxCombo, xp: st.xp, newStage: newStage, newScore: newScore,
      bestStage: Math.max(before.best.survivalStage, stage),
      bestScore: Math.max(before.best.survivalScore, score)
    };
    paint();
    if (newStage || newScore) sfx('win'); else sfx('star');
  }

  /* ---------- 짝 맞추기 ---------- */
  function tapCard(idx) {
    var st = G.state;
    if (!st || st.kind !== 'match' || st.mode !== 'play' || st.locked || st.finished) return;
    var card = st.cards[idx];
    if (!card || st.doneSet[card.k]) return;
    if (!st.startAt) st.startAt = Date.now();
    if (st.sel === idx) {
      st.sel = null; sfx('tap'); paint(); return;
    }
    if (st.sel == null) {
      st.sel = idx; sfx('tap'); paint(); return;
    }
    var a = st.cards[st.sel], b = card;
    if (a.k === b.k) {
      st.doneSet[a.k] = true;
      st.matched++;
      st.sel = null; st.bad = null;
      sfx('ok');
      if (st.matched >= st.pairs.length) { finishMatch(); return; }
      paint();
    } else {
      st.locked = true; st.bad = [st.sel, idx];
      sfx('no');
      paint();
      G.wait = setTimeout(function () {
        G.wait = null;
        var s = G.state;
        if (!s || s.mode !== 'play' || s !== st) return;
        s.bad = null; s.sel = null; s.locked = false;
        paint();
      }, 420);
    }
  }
  function finishMatch() {
    var st = G.state;
    if (!st || st.kind !== 'match' || st.mode !== 'play' || st.finished) return;
    st.finished = true; st.mode = 'result';
    clearTimers();
    var elapsed = Math.max(1, Date.now() - (st.startAt || Date.now()));
    var who = st.who;
    var before = recOf(who);
    var newRec = !before.best.matchMs || elapsed < before.best.matchMs;
    var best = before.best.matchMs ? Math.min(before.best.matchMs, elapsed) : elapsed;
    commit(who, MATCH_XP, { matchMs: elapsed });
    st.res = { kind: 'match', ms: elapsed, pairs: st.pairs.length, xp: MATCH_XP, newRec: newRec, best: best };
    paint();
    if (newRec) sfx('win'); else sfx('star');
  }

  /* ---------- 결과 화면 ---------- */
  function rcell(label, val) {
    return '<div class="vg-rcell"><span>' + label + '</span><b>' + esc2(val) + '</b></div>';
  }
  function resultHtml(st) {
    var r = st.res || {};
    var title = st.kind === 'timeattack' ? '⚡ 60초 타임어택'
      : st.kind === 'survival' ? '💗 하트 3개 서바이벌' : '🃏 스피드 짝 맞추기';
    var h = topBar(st, title);
    if (r.kind === 'timeattack') {
      h += '<div class="vg-result">' +
        '<div class="vg-rem" aria-hidden="true">' + (r.newRec ? '🏆' : '⚡') + '</div>' +
        '<h3>' + (r.newRec ? '신기록이에요!' : '시간 종료!') + '</h3>' +
        '<div class="vg-score">' + nf2(r.score) + '<small>점</small></div>' +
        (r.newRec
          ? '<div class="vg-newrec">🎉 타임어택 최고 기록 갱신!</div>'
          : '<div class="vg-bestline">타임어택 최고 기록 <b>' + nf2(r.best) + '점</b></div>') +
        '<div class="vg-rgrid">' +
          rcell('맞힌 개수', (r.right || 0) + '개') +
          rcell('최고 콤보', String(r.maxCombo || 0)) +
          rcell('획득 XP', '+' + (r.xp || 0)) +
        '</div>' +
        '<div class="vg-xpline">누적 <b>' + nf2(recOf(st.who).xp) + ' XP</b></div>' +
        '<div class="vg-rbtns"><button type="button" class="vg-rbtn" data-vg="home">돌아가기</button>' +
        '<button type="button" class="vg-rbtn pri" data-vg="again">다시 하기 ▶</button></div>' +
        '</div>';
    } else if (r.kind === 'survival') {
      var badges = '';
      if (r.newStage) badges += '<span class="vg-newrec">🎉 최고 Stage ' + r.stage + ' 갱신!</span> ';
      if (r.newScore) badges += '<span class="vg-newrec">🎉 최고 점수 갱신!</span>';
      h += '<div class="vg-result">' +
        '<div class="vg-rem" aria-hidden="true">💔</div>' +
        '<h3>하트를 모두 썼어요!</h3>' +
        '<div class="vg-score">' + nf2(r.score) + '<small>점</small></div>' +
        badges +
        '<div class="vg-bestline">최고 기록 <b>Stg ' + (r.bestStage || 0) + '</b> · <b>' + nf2(r.bestScore || 0) + '점</b></div>' +
        '<div class="vg-rgrid">' +
          rcell('도달 Stage', 'Stg ' + (r.stage || 1)) +
          rcell('맞힌 개수', (r.right || 0) + '개') +
          rcell('획득 XP', '+' + (r.xp || 0)) +
        '</div>' +
        '<div class="vg-xpline">최고 콤보 <b>' + (r.maxCombo || 0) + '</b> · 누적 <b>' + nf2(recOf(st.who).xp) + ' XP</b></div>' +
        '<div class="vg-rbtns"><button type="button" class="vg-rbtn" data-vg="home">돌아가기</button>' +
        '<button type="button" class="vg-rbtn pri" data-vg="again">다시 하기 ▶</button></div>' +
        '</div>';
    } else {
      h += '<div class="vg-result">' +
        '<div class="vg-rem" aria-hidden="true">🎉</div>' +
        '<h3>모두 맞췄어요!</h3>' +
        '<div class="vg-score">' + secText(r.ms) + '</div>' +
        (r.newRec
          ? '<div class="vg-newrec">🎉 짝 맞추기 최단 기록 갱신!</div>'
          : '<div class="vg-bestline">최단 기록 <b>' + secText(r.best) + '</b></div>') +
        '<div class="vg-rgrid">' +
          rcell('완료한 쌍', (r.pairs || 0) + '쌍') +
          rcell('걸린 시간', secText(r.ms)) +
          rcell('획득 XP', '+' + (r.xp || 0)) +
        '</div>' +
        '<div class="vg-xpline">누적 <b>' + nf2(recOf(st.who).xp) + ' XP</b></div>' +
        '<div class="vg-rbtns"><button type="button" class="vg-rbtn" data-vg="home">돌아가기</button>' +
        '<button type="button" class="vg-rbtn pri" data-vg="again">다시 하기 ▶</button></div>' +
        '</div>';
    }
    return h;
  }

  /* ---------- 클릭 ---------- */
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-vg]') : null;
    if (!el) return;
    var a = el.getAttribute('data-vg');
    if (a === 'range') {
      var r = el.getAttribute('data-r') || 'all';
      if (G.range === r) return;
      G.range = r;
      sfx('tap');
      if (window.VOCA && typeof VOCA.refreshHome === 'function') VOCA.refreshHome();
      return;
    }
    if (a === 'start') { openGame(el.getAttribute('data-kind')); return; }
    if (a === 'go') { startPlay(); return; }
    if (a === 'home') { goHome(); return; }
    if (a === 'again') { startPlay(); return; }
    if (a === 'pick') { pickAnswer(Number(el.getAttribute('data-i'))); return; }
    if (a === 'card') { tapCard(Number(el.getAttribute('data-i'))); return; }
    if (a === 'say') {
      if (ev.stopPropagation) ev.stopPropagation();
      sfx('tap');
      say(el.getAttribute('data-t'));
      return;
    }
  });

  /* ---------- 바깥에서 부르는 것 ---------- */
  window.VG = {
    homeHtml: homeHtml,
    open: openGame,
    pop: pop,
    close: function (noHist) { closeGame(noHist); },
    isOpen: function () { return !!G.open; }
  };
})();
