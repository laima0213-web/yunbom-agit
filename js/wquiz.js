/* ===== 📐 주말 수학 퀴즈 — 그림 원리(× 곱셈 · ÷ 나눗셈 · 🍕 분수) =====
   저장은 잎 경로만 쓴다. (기존 기록은 지우거나 덮어쓰지 않는다)
     k1/wquiz/coupons · k2/wquiz/coupons   (예전에 받은 쿠폰 장수 — 보존만, 사용 안 함)
     k1/wquiz/history · k2/wquiz/history   (최근에 푼 문제 key)
     k1/wquiz/lastRewardDay · k2/wquiz/lastRewardDay (⭐ 3개를 받은 마지막 날 — 하루 1번)
     k1/wquiz/lastCouponDay · k2/wquiz/lastCouponDay (예전 쿠폰을 받은 마지막 날 — 보존만)
     k1/stickers · k2/stickers (⭐ 3개 보상은 기존처럼 잎 경로로 +3)
   ⭐ 3개는 토·일요일에만, 한 세트 5문제 중 4문제 이상 맞히면, 아이마다 하루 1번.
   평일은 자유 연습 모드.
*/
'use strict';
(function () {
  var G = {
    g2: { kid: 'k2', name: '봄이', label: '2학년 문제', desc: '× 곱셈 · ÷ 나눗셈 · 🍕 분수', emoji: '🐶', img: 'bomi' },
    g5: { kid: 'k1', name: '윤이', label: '5학년 문제', desc: '× 곱셈 · ÷ 나눗셈 · 🍕 분수', emoji: '🐰', img: 'yuni' }
  };
  var QS = {
    open: false, screen: 'home', grade: null,
    area: 'mul', sub: null,
    list: [], i: 0, right: 0, marks: [], answered: false, pick: -1, hint: false, awarded: false,
    given: false, block: '', pending: null
  };

  function esc2(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  /* 한국 시간(Asia/Seoul) 기준 — 기기 시간대와 상관없이 같은 날짜·요일 */
  function kstNow() {
    var t = new Date();
    return new Date(t.getTime() + (t.getTimezoneOffset() + 540) * 60000);
  }
  function kstDay() {
    var d = kstNow();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function isWeekend() { var w = kstNow().getDay(); return w === 0 || w === 6; }
  function wonToday(grade) {
    var r = rec(grade), d = kstDay();
    return String(r.lastRewardDay || '') === d || String(r.lastCouponDay || '') === d;
  }
  /* ⭐ 3개는 토·일요일에만, 아이마다 하루 1번 */
  function canWin(grade) { return isWeekend() && !wonToday(grade); }
  function rec(grade) {
    try {
      var k = window.kidOf ? kidOf(G[grade].kid) : (S.root ? S.root[G[grade].kid] : null);
      return (k && k.wquiz) || {};
    } catch (e) { return {}; }
  }
  function history(grade) {
    var h = rec(grade).history;
    if (!h) return [];
    if (Array.isArray(h)) return h.filter(function (x) { return typeof x === 'string'; });
    var out = [];
    Object.keys(h).forEach(function (k) { if (typeof h[k] === 'string') out.push(h[k]); });
    return out;
  }
  function saveHistory(grade, list) {
    if (!window.write) return;
    write(G[grade].kid + '/wquiz/history', list.slice(-120));
  }
  function imgSrc(grade) {
    try {
      var m = S.root && S.root.wquizImgs;
      var v = m && m[G[grade].img];
      return typeof v === 'string' && v.slice(0, 5) === 'data:' ? v : '';
    } catch (e) { return ''; }
  }
  function shuffleArr(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function areaDef(id) {
    var arr = (window.WQDATA && WQDATA.AREAS) || [];
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return arr[0];
  }
  function subLabel(area, sub) {
    var a = areaDef(area);
    if (!a) return '';
    for (var i = 0; i < a.subs.length; i++) if (a.subs[i].id === sub) return a.subs[i].label;
    return '';
  }

  var STAR = function (on) {
    return '<svg class="wq-star' + (on ? ' on' : '') + '" viewBox="0 0 24 24" aria-hidden="true">' +
      '<path d="M12 2.7l2.85 5.86 6.45.9-4.68 4.55 1.12 6.4L12 17.4l-5.74 3.01 1.12-6.4L2.7 9.46l6.45-.9z"/></svg>';
  };
  function stars(n) {
    var h = '';
    for (var i = 0; i < 5; i++) h += STAR(i < n);
    return h;
  }

  /* ---------- 홈 (학년 카드) ---------- */
  function faceHtml(grade) {
    var src = imgSrc(grade);
    return '<span class="wq-face"><span class="wq-emo">' + G[grade].emoji + '</span>' +
      (src ? '<img src="' + src + '" alt="' + G[grade].name + '" onerror="this.style.display=\'none\'">' : '') +
      '</span>';
  }
  function renderHome() {
    var box = document.getElementById('wqBody');
    if (!box) return;
    var weekend = isWeekend();
    var gotAny = wonToday('g2') || wonToday('g5');
    var banner;
    if (!weekend) {
      banner = '<div class="wq-mode"><b>📅 평일은 연습 모드!</b>한 세트 5문제 중 4문제 이상 맞히면 ⭐ 3개 · ⭐는 토·일요일에만 나와요</div>';
    } else if (gotAny) {
      banner = '<div class="wq-mode"><b>오늘 ⭐ 3개를 이미 받았어요!</b>내일(또는 다음 주말)에 다시 도전해 봐요 · 지금 풀면 연습이에요</div>';
    } else {
      banner = '<div class="wq-mode"><b>⭐ 주말엔 5문제 중 4문제!</b>4문제 이상 맞히면 ⭐ 3개 · 아이마다 하루 1번</div>';
    }
    var who = '';
    try { who = (window.S && S.who) || ''; } catch (e) { }
    var order = who === 'k1' ? ['g5', 'g2'] : ['g2', 'g5'];
    /* ⭐ 3개로 통일하면서 예전 쿠폰함(사용 -1) 카드는 홈에서 뗐다.
       k1/k2 wquiz.coupons 값은 지우지 않고 저장된 기록으로만 둔다. */
    box.innerHTML =
      '<div class="wq-lbar"><button class="wq-bk" data-wq="tomap" aria-label="공부방으로">←</button>' +
        '<div><div class="wq-lt">📐 주말 수학 퀴즈</div><div class="wq-ls">' +
        (weekend ? '주말이에요 · 하루 ⭐ 3개!' : '평일은 연습 모드') + '</div></div>' +
      '</div>' +
      '<div class="wq-intro"><b>오늘은 어떤 수학을 풀어볼까?</b>' +
        '<span>학년을 골라봐요. × 곱셈 · ÷ 나눗셈 · 🍕 분수!<br>그림을 보며 5문제를 풀고, 4문제 이상 맞히면 ⭐ 3개예요.</span></div>' +
      banner +
      '<div class="wq-grades">' +
        order.map(function (g) {
          return '<button class="wq-grade ' + g + '" data-wq="start" data-g="' + g + '">' +
            faceHtml(g) +
            '<span class="wq-gtitle">' + G[g].label.replace(' 문제', '') + '</span>' +
            '<span class="wq-gname">' + G[g].name + '</span>' +
            '<span class="wq-gdesc">' + G[g].desc + '</span>' +
            '<span class="wq-start">' + (canWin(g) ? '시작하기 →' : (wonToday(g) ? '오늘 ⭐ 받음 ✓' : '연습으로 풀기 →')) + '</span></button>';
        }).join('') +
      '</div>' +
      '<p class="wq-foot">틀려도 괜찮아요. 💡 그림 힌트 보기를 누르면<br>그림으로 원리를 볼 수 있어요!</p>';
  }

  /* ---------- 문제 고르기 ----------
     매번 새 문제를 만들고, 최근에 낸 문제(key)는 되도록 피한다. */
  function shuffleOpts(q) {
    var opts = q.opts.map(function (o, i) { return { html: o.html, text: o.text, ok: i === q.ans }; });
    shuffleArr(opts);
    q.opts = opts.map(function (o) { return { html: o.html, text: o.text }; });
    q.ans = 0;
    for (var i = 0; i < opts.length; i++) if (opts[i].ok) { q.ans = i; break; }
  }
  function pickSet(grade, area, sub) {
    if (!window.WQDATA) return [];
    var hist = history(grade), recent = {};
    hist.forEach(function (k) { recent[k] = 1; });
    var out = [], keys = {}, tries = 0;
    while (out.length < 5 && tries < 300) {
      tries++;
      var q = WQDATA.make(area, sub);
      if (!q) break;
      if (keys[q.key]) continue;
      if (recent[q.key] && tries < 200) continue;
      keys[q.key] = 1; out.push(q);
    }
    tries = 0;
    while (out.length < 5 && tries < 200) {
      tries++;
      var q2 = WQDATA.make(area, sub);
      if (q2 && !keys[q2.key]) { keys[q2.key] = 1; out.push(q2); }
    }
    try {
      var list = hist.concat(out.map(function (it) { return it.key; }));
      saveHistory(grade, list);
    } catch (e) { }
    out.forEach(shuffleOpts);
    return out;
  }

  /* ---------- 놀이 화면 열고 닫기 ---------- */
  function openPlay(grade) {
    if (!window.WQDATA) { toast('문제를 불러오지 못했어요'); return; }
    QS.grade = grade;
    var def = (WQDATA.DEFAULTS && WQDATA.DEFAULTS[grade]) || { mul: 'one', div: 'one', frac: 'pic' };
    QS.sub = { mul: def.mul, div: def.div, frac: def.frac };
    QS.area = 'mul';
    QS.pending = null;
    var v = document.getElementById('wqView');
    if (!v) return;
    if (!QS.open) { QS.open = true; if (window.histPush) histPush('wquiz'); }
    startSet();
    v.classList.add('on');
    document.body.style.overflow = 'hidden';
    v.scrollTop = 0;
  }
  function startSet() {
    if (!QS.grade) return;
    QS.list = pickSet(QS.grade, QS.area, QS.sub[QS.area]);
    QS.i = 0; QS.right = 0; QS.marks = []; QS.answered = false; QS.pick = -1; QS.hint = false;
    QS.awarded = false; QS.given = false; QS.block = '';
    QS.screen = 'quiz';
    renderPlay();
    var v = document.getElementById('wqView');
    if (v) v.scrollTop = 0;
  }
  function closePlay(noHist) {
    var v = document.getElementById('wqView');
    if (!v || !QS.open) return;
    QS.open = false;
    v.classList.remove('on');
    document.body.style.overflow = '';
    if (!noHist && window.histDrop) histDrop();
    renderHome();
  }
  function pop() {
    if (!QS.open) return false;
    closePlay(true);
    return true;
  }
  function toHome() {
    QS.screen = 'home'; QS.pending = null;
    closePlay();
  }

  /* ---------- 놀이 화면 ---------- */
  function topHtml() {
    return '<div class="wq2-top">' +
      '<button class="wq2-bk" data-wq="close" aria-label="뒤로">←</button>' +
      '<div class="wq2-ttl">📐 주말 수학 퀴즈</div>' +
      '<span class="wq2-badge">4문제 맞히면 ⭐ 3개</span>' +
      '</div>';
  }
  function renderPlay() {
    var box = document.getElementById('wqLearn');
    if (!box) return;
    var body = QS.screen === 'result' ? resultHtml() : playHtml();
    box.innerHTML = '<div class="wq2-conf" id="wqConf"></div>' + body;
  }

  function playHtml() {
    var q = QS.list[QS.i];
    if (!q) return topHtml() + '<div class="wq2-card"><p class="wq2-story">문제를 준비하지 못했어요.</p></div>';
    var aDef = areaDef(QS.area);
    var curSub = QS.sub[QS.area];

    var dots = '';
    for (var k = 0; k < 5; k++) dots += '<i class="' + (k < QS.i ? 'done' : (k === QS.i ? 'cur' : '')) + '"></i>';

    var tabs = '<div class="wq2-tabs" role="tablist">' +
      WQDATA.AREAS.map(function (a) {
        var on = a.id === QS.area;
        return '<button class="wq2-tab' + (on ? ' on' : '') + '" role="tab" aria-selected="' + (on ? 'true' : 'false') + '" data-wq="tab" data-area="' + a.id + '">' + a.label + '</button>';
      }).join('') + '</div>';

    var chips = '<div class="wq2-chips">' +
      aDef.subs.map(function (s) {
        return '<button class="wq2-chip' + (s.id === curSub ? ' on' : '') + '" data-wq="sub" data-val="' + s.id + '">' + s.label + '</button>';
      }).join('') + '</div>';

    var opts = q.opts.map(function (o, i) {
      var cls = 'wq2-opt o' + (i + 1);
      var mark = '';
      if (QS.answered) {
        if (i === q.ans) { cls += ' ok'; mark = '<span class="wq2-optmark">✓</span>'; }
        else if (i === QS.pick) { cls += ' bad'; mark = '<span class="wq2-optmark">✕</span>'; }
        else cls += ' dim';
      }
      return '<button class="' + cls + '" data-wq="pick" data-i="' + i + '"' + (QS.answered ? ' disabled' : '') + '>' + o.html + mark + '</button>';
    }).join('');

    var ex = '';
    if (QS.answered) {
      var ok = QS.pick === q.ans;
      ex = '<div class="wq2-ex ' + (ok ? 'ok' : 'bad') + '">' +
        '<p class="wq2-ext">' + (ok ? '정답! 멋져요 👏' : '아쉬워요! 정답은 ' + q.opts[q.ans].html + '이에요') + '</p>' +
        '<p class="wq2-exb">' + q.expHtml + '</p></div>' +
        '<button class="wq2-next" data-wq="next">' + (QS.i === 4 ? '결과 보기 →' : '다음 문제 →') + '</button>';
    }

    return topHtml() +
      '<div class="wq2-prog"><div class="wq2-dots">' + dots + '</div>' +
        '<span class="wq2-count">' + (QS.i + 1) + ' / 5 문제</span>' +
        '<div class="wq2-stars">' + stars(QS.right) + '</div></div>' +
      tabs + chips +
      '<div class="wq2-card">' +
        '<div class="wq2-prompt">' + q.promptHtml + '</div>' +
        '<div class="wq2-viz" id="wq2Viz">' + (QS.hint ? q.hint : q.viz) + '</div>' +
      '</div>' +
      '<button class="wq2-hintbtn' + (QS.hint ? ' on' : '') + '" id="wq2HintBtn" data-wq="hint" aria-pressed="' + (QS.hint ? 'true' : 'false') + '">' +
        (QS.hint ? '💡 그림 힌트 숨기기' : '💡 그림 힌트 보기') + '</button>' +
      '<div class="wq2-opts">' + opts + '</div>' + ex;
  }

  function toggleHint() {
    if (QS.screen !== 'quiz') return;
    var q = QS.list[QS.i];
    if (!q) return;
    QS.hint = !QS.hint;
    var v = document.getElementById('wq2Viz');
    if (v) v.innerHTML = QS.hint ? q.hint : q.viz;
    var b = document.getElementById('wq2HintBtn');
    if (b) {
      b.classList.toggle('on', QS.hint);
      b.setAttribute('aria-pressed', QS.hint ? 'true' : 'false');
      b.innerHTML = QS.hint ? '💡 그림 힌트 숨기기' : '💡 그림 힌트 보기';
    }
  }

  function resultHtml() {
    var grade = QS.grade, info = G[grade];
    var win = QS.right >= 4, block = QS.block || '';
    var chips = QS.marks.map(function (m) {
      return '<span class="wq2-rchip ' + (m ? 'y' : 'n') + '">' + (m ? '✓' : '✗') + '</span>';
    }).join('');
    var big, small;
    if (win && block === 'weekday') {
      big = '👏 4문제 이상 맞혔어요!';
      small = '평일은 <b>연습 모드</b>! ⭐ 3개는 토·일요일에 하루 한 번 나와요. 주말에 다시 도전해 봐요!';
    } else if (win && block === 'today') {
      big = '오늘 ⭐ 3개를 이미 받았어요!';
      small = '내일(또는 다음 주말)에 다시 도전해 봐요 · 지금은 연습으로 풀었어요.';
    } else if (win) {
      big = '⭐ 축하해요! 별 3개를 받았어요!';
      small = info.name + '의 ⭐가 3개 늘었어요. 아지트에 차곡차곡 쌓여요!';
    } else {
      big = '아쉽지만 4문제 이상 맞히면 ⭐ 3개가 나와요!';
      small = '다시 도전해 볼까요? 그림 힌트와 설명을 읽으면 다음엔 더 잘할 수 있어요.';
    }
    var solved = areaDef(QS.area).label + ' · ' + subLabel(QS.area, QS.sub[QS.area]);
    return topHtml() +
      '<div class="wq2-card wq2-result">' +
        '<div class="wq2-rtop"><p class="wq2-rk">' + info.name + '의 오늘 결과 · ' + solved + '</p>' +
          '<p class="wq2-rs"><b>' + QS.right + '</b> / 5문제</p>' +
          '<div class="wq2-rstars">' + stars(QS.right) + '</div></div>' +
        '<div class="wq2-rcard ' + (win ? 'win' : 'lose') + '">' +
          '<p class="wq2-rbig">' + big + '</p><p class="wq2-rsm">' + small + '</p></div>' +
        '<div class="wq2-rrev">' + chips + '</div>' +
      '</div>' +
      '<button class="wq2-next" data-wq="again">다시 풀기</button>' +
      '<div class="wq2-backrow"><button class="wq2-link" data-wq="home">학년 다시 고르기</button></div>';
  }

  /* ---------- 꽃가루 ---------- */
  var CCOL = ['#ff6b9d', '#ffd166', '#4ecdc4', '#7c8ff5', '#ff9db8', '#8ee0d6', '#ffb84d'];
  function confetti(count) {
    var host = document.getElementById('wqConf');
    if (!host) return;
    var n = count || 26;
    for (var i = 0; i < n; i++) {
      var p = document.createElement('i');
      p.className = 'wq-cfpiece';
      var size = 5 + Math.random() * 5;
      p.style.left = (Math.random() * 100) + '%';
      p.style.width = size + 'px';
      p.style.height = (size * (0.8 + Math.random() * 0.7)) + 'px';
      p.style.background = CCOL[i % CCOL.length];
      p.style.borderRadius = Math.random() < 0.4 ? '50%' : '2px';
      p.style.setProperty('--x', (Math.random() * 90 - 45) + 'px');
      p.style.animationDelay = (Math.random() * 0.3) + 's';
      p.style.animationDuration = (1.7 + Math.random() * 0.7) + 's';
      host.appendChild(p);
      (function (el) { setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2800); })(p);
    }
  }

  /* ---------- 진행 ---------- */
  function answer(i) {
    if (QS.answered) return;
    var q = QS.list[QS.i];
    if (!q) return;
    QS.answered = true;
    QS.pick = i;
    var ok = i === q.ans;
    QS.marks.push(ok);
    if (ok) QS.right++;
    renderPlay();
    if (ok) confetti(26);
    setTimeout(function () {
      var nb = document.querySelector('#wqLearn .wq2-next');
      var v = document.getElementById('wqView');
      if (nb && v && nb.getBoundingClientRect().bottom > window.innerHeight - 12) {
        nb.scrollIntoView({ behavior: 'smooth', block: 'end' });
      }
    }, 280);
  }
  function next() {
    if (!QS.answered) return;
    if (QS.i < 4) {
      QS.i++; QS.answered = false; QS.pick = -1; QS.hint = false;
      renderPlay();
      var v = document.getElementById('wqView');
      if (v) v.scrollTop = 0;
    } else {
      finish();
    }
  }
  function finish() {
    QS.screen = 'result';
    var grade = QS.grade, block = '';
    QS.given = false;
    if (QS.right >= 4 && !QS.awarded) {
      QS.awarded = true;
      if (!canWin(grade)) block = isWeekend() ? 'today' : 'weekday';   /* 오늘 이미 받음 · 평일 → 연습만, ⭐ 없음 */
      else {
        var kidId = G[grade].kid;
        var kd = (window.kidOf ? kidOf(kidId) : null) || (S.root && S.root[kidId]) || {};
        var sticker = (Number(kd.stickers) || 0) + 3;
        var upd = {};
        upd[kidId + '/stickers'] = sticker;
        upd[kidId + '/wquiz/lastRewardDay'] = kstDay();
        if (window.writeMany) writeMany(upd);
        else if (window.write) { write(kidId + '/stickers', sticker); write(kidId + '/wquiz/lastRewardDay', kstDay()); }
        QS.given = true;
      }
    }
    QS.block = block;
    renderPlay();
    if (QS.given) confetti(60);
    var v = document.getElementById('wqView');
    if (v) v.scrollTop = 0;
  }

  /* ---------- 이벤트 ---------- */
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-wq]') : null;
    if (!el) return;
    var a = el.getAttribute('data-wq');
    if (a === 'tomap') {
      /* 📚 2026-12-26 agit-v72 — 주말 수학 퀴즈는 공부방 안으로 → 뒤로가기는 공부방 허브로 */
      if (window.go) go('study');
    } else if (a === 'start') {
      openPlay(el.getAttribute('data-g'));
    } else if (a === 'tab') {
      QS.area = el.getAttribute('data-area');
      startSet();
    } else if (a === 'sub') {
      QS.sub[QS.area] = el.getAttribute('data-val');
      startSet();
    } else if (a === 'hint') {
      toggleHint();
    } else if (a === 'pick') {
      answer(Number(el.getAttribute('data-i')));
    } else if (a === 'next') {
      next();
    } else if (a === 'again') {
      if (QS.grade) startSet();
    } else if (a === 'home') {
      toHome();
    } else if (a === 'close') {
      closePlay();
    }
  });

  window.WQ = {
    enter: function () { renderHome(); },
    pop: pop,
    open: function () { return QS.open; },
    peek: function () {
      var q = QS.list[QS.i];
      return q ? { key: q.key, area: QS.area, sub: QS.sub[QS.area], i: QS.i, ans: q.ans, answered: QS.answered, right: QS.right, hint: QS.hint, opts: q.opts.map(function (o) { return o.text; }) } : null;
    }
  };
})();
