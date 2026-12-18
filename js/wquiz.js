/* ===== 📐 주말 수학 퀴즈 — 아지트 안 퀴즈 (봄이 2학년 · 윤이 5학년) =====
   저장은 잎 경로만 쓴다.
     k1/wquiz/coupons · k2/wquiz/coupons   (예전에 받은 쿠폰 장수 — 지우지 않고 보존, 사용 -1만)
     k1/wquiz/history · k2/wquiz/history   (최근에 푼 문제)
     k1/wquiz/lastRewardDay · k2/wquiz/lastRewardDay (⭐ 3개를 받은 마지막 날 — 하루 1번)
     k1/wquiz/lastCouponDay · k2/wquiz/lastCouponDay (예전 쿠폰을 받은 마지막 날 — 하루 1장이던 시절 기록)
   치이카와 그림은 공개 저장소에 올리지 않고 wquizImgs/bomi · wquizImgs/yuni 에서 읽기만 한다.
   ⭐ 3개는 토·일요일에만, 아이마다 하루 1번.
*/
'use strict';
(function () {
  var G = {
    g2: { kid: 'k2', name: '봄이', label: '2학년 문제', desc: '덧셈·뺄셈, 시계, 도형, 곱셈', emoji: '🐶', img: 'bomi' },
    g5: { kid: 'k1', name: '윤이', label: '5학년 문제', desc: '분수·소수, 각도, 약수, 평균', emoji: '🐰', img: 'yuni' }
  };
  var QS = {
    open: false, screen: 'home', grade: null,
    list: [], i: 0, right: 0, marks: [], answered: false, awarded: false,
    given: false, block: '',   /* 쿠폰 지급 여부 · 못 받은 까닭('weekday' 평일 / 'today' 오늘 이미 받음) */
    pending: null            /* 쿠폰 사용 확인 중인 학년 */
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
  function coupons(grade) {
    var n = Number(rec(grade).coupons);
    return isNaN(n) || n < 0 ? 0 : Math.floor(n);
  }
  function saveCoupons(grade, n) {
    if (!window.write) return;
    write(G[grade].kid + '/wquiz/coupons', Math.max(0, n | 0));
  }
  function history(grade) {
    var h = rec(grade).history;
    if (!h) return [];
    if (Array.isArray(h)) return h.filter(function (x) { return typeof x === 'string'; });
    var out = [];
    Object.keys(h).forEach(function (k) { if (typeof h[k] === 'string') out.push(h[k]); });
    return out;
  }
  function bankOf(grade) { return (window.WQ_BANK && WQ_BANK[grade]) || []; }
  /* history 는 한 바퀴(문제 은행 전체)가 통째로 남도록 넉넉히 보관한다 (예전 -20 은 47문제를 다 못 담았다) */
  function histLimit(grade) { return Math.max(50, bankOf(grade).length + 5); }
  function saveHistory(grade, list) {
    if (!window.write) return;
    write(G[grade].kid + '/wquiz/history', list.slice(-histLimit(grade)));
  }
  function imgSrc(grade) {
    try {
      var m = S.root && S.root.wquizImgs;
      var v = m && m[G[grade].img];
      return typeof v === 'string' && v.slice(0, 5) === 'data:' ? v : '';
    } catch (e) { return ''; }
  }

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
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
  var MARK_OK = '<svg class="wq-mark" viewBox="0 0 24 24" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="8.4" fill="none" stroke="#D0705F" stroke-width="3.4"/></svg>';
  var MARK_X = '<svg class="wq-mark" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11" stroke="#D0705F" stroke-width="3.8" stroke-linecap="round" fill="none"/></svg>';

  /* ---------- 홈 (학년 카드 + 쿠폰함) ---------- */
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
      banner = '<div class="wq-mode"><b>📅 평일은 연습 모드!</b>⭐ 3개는 토·일요일에 하루 한 번 나와요</div>';
    } else if (gotAny) {
      banner = '<div class="wq-mode"><b>오늘 ⭐ 3개를 이미 받았어요!</b>내일(또는 다음 주말)에 다시 도전해 봐요 · 지금 풀면 연습이에요</div>';
    } else {
      banner = '<div class="wq-mode"><b>⭐ 주말엔 4문제 이상!</b>아이마다 하루 1번 ⭐ 3개 · 토·일요일에만 나와요</div>';
    }
    /* 예전에 받은 쿠폰이 남아 있을 때만 쿠폰함을 보여 준다 (보유 0보다 클 때 · 사용 -1은 그대로) */
    var legacy = ['g2', 'g5'].filter(function (g) { return coupons(g) > 0; });
    var cf = '';
    if (QS.pending && coupons(QS.pending) > 0) {
      var g = QS.pending, n = coupons(g), info = G[g];
      cf = '<div class="wq-cf on"><p class="wq-cft">' + info.name + ' 쿠폰 1장을 사용할까요?</p>' +
        '<div class="wq-cfb"><button class="wq-yes" data-wq="cf-yes" data-g="' + g + '">사용하기</button>' +
        '<button class="wq-no" data-wq="cf-no">취소</button></div></div>';
    }
    var shelf = '';
    if (legacy.length) {
      var rows = legacy.map(function (g) {
        var n = coupons(g);
        return '<div class="wq-crow"><span class="wq-cwho ' + g + '">' + G[g].name + '</span>' +
          '<span class="wq-cnum">' + n + '</span><span class="wq-cunit">장</span>' +
          '<button class="wq-use" data-wq="use" data-g="' + g + '">사용 -1</button></div>';
      }).join('');
      shelf = '<div class="wq-shelf"><div class="wq-shelfhead"><span class="wq-shelft">🎟️ 쿠폰함</span>' +
        '<span class="wq-shelfh">예전에 받은 쿠폰이에요 · 사용 -1</span></div>' + rows + cf + '</div>';
    }

    box.innerHTML =
      '<div class="wq-lbar"><button class="wq-bk" data-wq="tomap" aria-label="아지트로">←</button>' +
        '<div><div class="wq-lt">📐 주말 수학 퀴즈</div><div class="wq-ls">' +
        (weekend ? '주말이에요 · 하루 ⭐ 3개!' : '평일은 연습 모드') + '</div></div>' +
      '</div>' +
      '<div class="wq-intro"><b>오늘은 어떤 퀴즈를 풀어볼까?</b>' +
        '<span>학년을 골라봐요. 문제가 5개 나와요!<br>보기를 누르면 바로 정답을 알려줘요.</span></div>' +
      banner +
      '<div class="wq-grades">' +
        ['g2', 'g5'].map(function (g) {
          return '<button class="wq-grade ' + g + '" data-wq="start" data-g="' + g + '">' +
            faceHtml(g) +
            '<span class="wq-gtitle">' + G[g].label.replace(' 문제', '') + '</span>' +
            '<span class="wq-gname">' + G[g].name + '</span>' +
            '<span class="wq-gdesc">' + G[g].desc + '</span>' +
            '<span class="wq-start">' + (canWin(g) ? '시작하기 →' : (wonToday(g) ? '오늘 ⭐ 받음 ✓' : '연습으로 풀기 →')) + '</span></button>';
        }).join('') +
      '</div>' +
      shelf +
      '<p class="wq-foot">틀려도 괜찮아요. 설명을 읽고 다음 문제로<br>가면 돼요!</p>';
  }

  /* ---------- 문제 고르기 ----------
     한 바퀴(문제 은행 전체)를 도는 동안 같은 문제가 다시 나오지 않게 고른다.
      ① 아직 안 낸 문제(remaining)가 5개 이상이면 그중 5개를 무작위로.
      ② 5개 미만이면(= 바퀴 끝) 남은 문제를 모두 내고, 모자란 만큼은 이번 바퀴에 이미 낸 문제에서 채운다.
         이 판은 새 바퀴의 시작이라 history 는 이번 판 5문제로 새로 적는다(다음 판과 바로 겹치지 않게). */
  function pick(grade) {
    var bank = bankOf(grade);
    if (!bank.length) return [];
    var inBank = {};
    bank.forEach(function (it) { inBank[it.q] = 1; });

    /* 지금까지 낸 문제 — 문제 은행에 있는 것만, 겹치지 않게 순서대로 */
    var hist = [], seen = {};
    history(grade).forEach(function (q) {
      if (inBank[q] && !seen[q]) { seen[q] = 1; hist.push(q); }
    });

    var remaining = bank.filter(function (it) { return !seen[it.q]; });
    var picked;
    if (remaining.length >= 5) {
      picked = shuffle(remaining.slice()).slice(0, 5);
    } else {
      var fill = shuffle(bank.filter(function (it) { return seen[it.q]; }));
      picked = shuffle(remaining.slice()).concat(fill.slice(0, 5 - remaining.length));
    }

    var keys = picked.map(function (it) { return it.q; });
    saveHistory(grade, remaining.length >= 5 ? hist.concat(keys) : keys);

    return picked.map(function (it) {
      var opts = shuffle(it.o.map(function (t) { return { t: t, ok: t === it.a }; }));
      return { q: it.q, e: it.e, opts: opts, ans: opts.findIndex ? opts.findIndex(function (o) { return o.ok; })
        : (function () { for (var i = 0; i < opts.length; i++) if (opts[i].ok) return i; return 0; })() };
    });
  }

  /* ---------- 놀이 화면 열고 닫기 ---------- */
  function openPlay(grade) {
    if (!(window.WQ_BANK && WQ_BANK[grade] && WQ_BANK[grade].length)) { toast('문제를 불러오지 못했어요'); return; }
    QS.grade = grade;
    QS.list = pick(grade);
    QS.i = 0; QS.right = 0; QS.marks = []; QS.answered = false; QS.awarded = false;
    QS.given = false; QS.block = '';
    QS.screen = 'quiz'; QS.pending = null;
    var v = document.getElementById('wqView');
    if (!v) return;
    if (!QS.open) { QS.open = true; if (window.histPush) histPush('wquiz'); }
    v.classList.add('on');
    document.body.style.overflow = 'hidden';
    v.scrollTop = 0;
    renderPlay();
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
  function renderPlay() {
    var box = document.getElementById('wqLearn');
    if (!box) return;
    var grade = QS.grade, info = G[grade];
    var body = QS.screen === 'result' ? resultHtml() : questionHtml();
    box.innerHTML =
      '<div class="wq-lbar"><button class="wq-bk" data-wq="close" aria-label="뒤로">←</button>' +
        '<div><div class="wq-lt">📐 ' + info.label + '</div><div class="wq-ls">' + info.name + ' · 수학</div></div>' +
        '<span class="wq-lc">' + (QS.screen === 'result' ? '결과' : (QS.i + 1) + ' / 5') + '</span></div>' +
      '<div class="wq-board"><div class="wq-rainbow" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>' +
        '<div class="wq-conf" id="wqConf"></div>' + body + '</div>';
  }

  function questionHtml() {
    var q = QS.list[QS.i];
    if (!q) return '';
    var opts = q.opts.map(function (o, i) {
      var cls = 'wq-opt';
      var mark = '';
      if (QS.answered) {
        if (i === q.ans) { cls += ' ok'; mark = MARK_OK; }
        else if (i === QS.pick) { cls += ' bad'; mark = MARK_X; }
        else cls += ' dim';
      }
      return '<button class="' + cls + '" data-wq="pick" data-i="' + i + '"' + (QS.answered ? ' disabled' : '') + '>' +
        '<span class="wq-num">' + (i + 1) + '</span><span class="wq-lab">' + esc2(o.t) + '</span>' + mark + '</button>';
    }).join('');

    var ex = '';
    if (QS.answered) {
      var ok = QS.pick === q.ans;
      ex = '<div class="wq-ex ' + (ok ? 'ok' : 'bad') + '">' +
        '<p class="wq-ext">' + (ok ? '정답! 멋져요 👏' : '아쉬워요! 정답은 ' + esc2(q.opts[q.ans].t) + '예요') + '</p>' +
        '<p class="wq-exb">' + esc2(q.e) + '</p></div>' +
        '<button class="wq-next on" data-wq="next">' + (QS.i === 4 ? '결과 보기 →' : '다음 문제 →') + '</button>';
    }

    return '<div class="wq-qhead"><div class="wq-qnum"><b>' + (QS.i + 1) + '</b> / 5 문제</div>' +
        '<div class="wq-stars">' + stars(QS.right) + '</div></div>' +
      '<div class="wq-pbar"><i style="width:' + ((QS.answered ? QS.i + 1 : QS.i) / 5 * 100) + '%"></i></div>' +
      '<div class="wq-qbadge">' + G[QS.grade].label + '</div>' +
      '<div class="wq-qtext">' + esc2(q.q) + '</div>' +
      '<div class="wq-opts">' + opts + '</div>' + ex;
  }

  function resultHtml() {
    var grade = QS.grade, info = G[grade];
    var win = QS.right >= 4, block = QS.block || '';
    var chips = QS.marks.map(function (m) {
      return '<span class="wq-chip ' + (m ? 'y' : 'n') + '">' + (m ? '✓' : '✗') + '</span>';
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
      small = '다시 도전해 볼까요? 틀린 문제 설명을 읽으면 다음엔 더 잘할 수 있어요.';
    }
    return '<div class="wq-rtop"><p class="wq-rk">' + info.name + '의 오늘 결과</p>' +
        '<p class="wq-rs"><b>' + QS.right + '</b> / 5문제</p>' +
        '<div class="wq-rstars">' + stars(QS.right) + '</div></div>' +
      '<div class="wq-rcard ' + (win ? 'win' : 'lose') + '">' +
        '<p class="wq-rbig">' + big + '</p><p class="wq-rsm">' + small + '</p>' +
      '</div>' +
      '<div class="wq-rrev">' + chips + '</div>' +
      '<button class="wq-next on" data-wq="again">다시 풀기</button>' +
      '<div class="wq-backrow"><button class="wq-link" data-wq="home">학년 다시 고르기</button></div>';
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
      var nb = document.querySelector('#wqLearn .wq-next');
      var v = document.getElementById('wqView');
      if (nb && v && nb.getBoundingClientRect().bottom > window.innerHeight - 12) {
        nb.scrollIntoView({ behavior: 'smooth', block: 'end' });
      }
    }, 280);
  }
  function next() {
    if (!QS.answered) return;
    if (QS.i < 4) {
      QS.i++; QS.answered = false; QS.pick = -1;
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

  /* ---------- 쿠폰 사용 ---------- */
  function useCoupon(grade) {
    var n = coupons(grade);
    if (n <= 0) { renderHome(); return; }
    saveCoupons(grade, n - 1);
    QS.pending = null;
    renderHome();
    toast(G[grade].name + ' 쿠폰 1장을 사용했어요 · ' + (n - 1) + '장 남았어요');
  }

  /* ---------- 이벤트 ---------- */
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-wq]') : null;
    if (!el) return;
    var a = el.getAttribute('data-wq');
    if (a === 'tomap') {
      if (window.go) go('map');
    } else if (a === 'start') {
      openPlay(el.getAttribute('data-g'));
    } else if (a === 'use') {
      var g = el.getAttribute('data-g');
      QS.pending = (QS.pending === g) ? null : g;
      renderHome();
    } else if (a === 'cf-no') {
      QS.pending = null; renderHome();
    } else if (a === 'cf-yes') {
      useCoupon(el.getAttribute('data-g'));
    } else if (a === 'pick') {
      answer(Number(el.getAttribute('data-i')));
    } else if (a === 'next') {
      next();
    } else if (a === 'again') {
      if (QS.grade) openPlay(QS.grade);
    } else if (a === 'home') {
      toHome();
    } else if (a === 'close') {
      closePlay();
    }
  });

  window.WQ = {
    enter: function () { renderHome(); },
    pop: pop,
    open: function () { return QS.open; }
  };
})();
