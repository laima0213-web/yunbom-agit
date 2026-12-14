/* ===== 📚 사자성어·속담 30일 마스터 ===== */
/* 잎 경로만 쓴다: k1|k2 / idiom / days / wrong / cum / lastRewardDay */
(function () {
  'use strict';

  var DAYS = window.IDIOM_DAYS || [];
  var PASS = 16;                     /* 실전 테스트 16/20 이상이면 그 Day 완료 */
  var IS = {
    open: false, day: 0, step: 1, ci: 0, flip: false, mode: 'day',
    quiz: null, qi: 0, qpick: -1,
    test: null, ti: 0, tpoll: -1, res: null, star: 0
  };

  /* ---------- 작은 도구 ---------- */
  function $(s) { return document.querySelector(s); }
  function kid() { return S.root[S.who] || {}; }
  function esc2(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function note(msg) { if (window.toast) toast(msg); }
  function ymd(d) { d = d || new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  /* 한국 시간(Asia/Seoul) 기준 오늘 — 기기 시간대와 상관없이 같은 날짜 */
  function kstDay() {
    var t = new Date();
    var k = new Date(t.getTime() + (t.getTimezoneOffset() + 540) * 60000);
    return k.getFullYear() + '-' + pad2(k.getMonth() + 1) + '-' + pad2(k.getDate());
  }
  /* 스티커 ⭐ 3개는 아이마다 하루 1번(1Day)만 — 마지막으로 받은 날짜만 잎 경로에 둔다 */
  function rewardDay() { return String(prog().lastRewardDay || ''); }
  function rewardedToday() { return rewardDay() === kstDay(); }

  /* ---------- 기록 (읽기 기본값만 만들고, 저장은 잎 경로로) ---------- */
  function prog() {
    var k = kid();
    if (!k.idiom || typeof k.idiom !== 'object') k.idiom = {};
    var p = k.idiom;
    if (!p.days || typeof p.days !== 'object') p.days = {};
    if (!p.wrong || typeof p.wrong !== 'object') p.wrong = {};
    return p;
  }
  function rec(n) { return prog().days[String(n)] || {}; }
  function bestOf(n) { return Number(rec(n).best) || 0; }
  function doneOf(n) { return bestOf(n) >= PASS; }
  function nextDay() {
    for (var i = 1; i <= DAYS.length; i++) if (!doneOf(i)) return i;
    return 0;
  }
  function doneCount() {
    var n = 0;
    for (var i = 1; i <= DAYS.length; i++) if (doneOf(i)) n++;
    return n;
  }
  function totalWords() {
    var n = 0;
    DAYS.forEach(function (d) { n += (d.items || []).length; });
    return n;
  }
  function masteredWords() {
    var n = 0;
    DAYS.forEach(function (d, i) { if (doneOf(i + 1)) n += (d.items || []).length; });
    return n;
  }
  function learnedDays() {
    var out = [];
    DAYS.forEach(function (d, i) {
      var n = i + 1;
      if (bestOf(n) > 0 || Number(rec(n).learn) > 0) out.push(n);
    });
    return out;
  }
  function rangeLabel(nums) {
    if (!nums.length) return '';
    var out = [], s = nums[0], p = nums[0];
    for (var i = 1; i <= nums.length; i++) {
      if (nums[i] === p + 1) { p = nums[i]; continue; }
      out.push(s === p ? String(s) : s + '~' + p);
      s = p = nums[i];
    }
    return out.join(', ');
  }
  function dayOf(n) { return DAYS[n - 1] || null; }
  function itemKey(n, i) { return 'd' + n + '-' + i; }
  function wrongList() {
    var w = prog().wrong, out = [];
    Object.keys(w).forEach(function (key) {
      var m = /^d(\d+)-(\d+)$/.exec(key);
      if (!m) return;
      var d = dayOf(Number(m[1])), it = d && d.items[Number(m[2])];
      if (!it) return;
      out.push({ key: key, day: Number(m[1]), it: it, at: Number(w[key] && w[key].at) || 0, n: Number(w[key] && w[key].n) || 1 });
    });
    out.sort(function (a, b) { return b.at - a.at; });
    return out;
  }
  function addWrong(items) {
    if (!items.length) return;
    var upd = {}, p = prog(), now = Date.now();
    items.forEach(function (x) {
      var key = itemKey(x.d, x.i), old = p.wrong[key] || {};
      upd[S.who + '/idiom/wrong/' + key] = { d: x.d, i: x.i, at: now, n: (Number(old.n) || 0) + 1 };
    });
    writeMany(upd);
  }


  /* ---------- 문제 만들기 ---------- */
  function blankOf(s, w) {
    s = String(s || ''); w = String(w || '');
    if (!s || !w) return '';
    if (s.indexOf(w) >= 0) return s.split(w).join('＿＿＿＿');
    /* 예문에서 말이 살짝 바뀌어 쓰인 경우 — 앞/뒤 낱말을 줄여 가며 찾아 빈칸으로 */
    var words = w.split(' ');
    for (var n = words.length - 1; n >= 2; n--) {
      var tries = [words.slice(0, n).join(' '), words.slice(-n).join(' ')];
      for (var i = 0; i < tries.length; i++) {
        if (tries[i].length >= 4 && s.indexOf(tries[i]) >= 0) return s.split(tries[i]).join('＿＿＿＿');
      }
    }
    return '';
  }
  function poolOfDay(n) {
    var d = dayOf(n);
    if (!d) return [];
    return (d.items || []).map(function (it, i) {
      return { d: n, i: i, t: it.t, w: it.w, h: it.h, r: it.r, m: it.m, e: it.e };
    });
  }
  function pickOpts(pool, cur, field) {
    var others = pool.filter(function (x) { return x.w !== cur.w; });
    var same = others.filter(function (x) { return x.t === cur.t; });
    var use = same.length >= 3 ? same : others;
    var picked = [], seen = {};
    shuffle(use.slice()).forEach(function (x) {
      if (picked.length >= 3) return;
      var v = x[field];
      if (!v || v === cur[field] || seen[v]) return;
      seen[v] = 1; picked.push(v);
    });
    var all = picked.concat([cur[field]]);
    shuffle(all);
    return { opts: all, ans: all.indexOf(cur[field]) };
  }
  function buildQuiz(n) {
    var pool = poolOfDay(n);
    return pool.map(function (it) {
      var o = pickOpts(pool, it, 'w');
      var sent = blankOf(it.e, it.w);
      return { it: it, sent: sent, hint: it.m, opts: o.opts, ans: o.ans };
    });
  }
  function buildTest(pool, count) {
    var items = shuffle(pool.slice()).slice(0, Math.min(count, pool.length));
    return items.map(function (it, k) {
      var type = k % 3;                     /* 0 뜻→말 · 1 말→뜻 · 2 빈칸 */
      if (type === 2 && !blankOf(it.e, it.w)) type = 0;
      if (type === 1) {
        var o = pickOpts(pool, it, 'm');
        return { it: it, type: 1, opts: o.opts, ans: o.ans };
      }
      var o2 = pickOpts(pool, it, 'w');
      return { it: it, type: type, sent: blankOf(it.e, it.w), opts: o2.opts, ans: o2.ans };
    });
  }

  /* ---------- 홈 ---------- */
  function renderHome() {
    var body = document.getElementById('idiomBody');
    if (!body) return;
    if (!DAYS.length) {
      body.innerHTML = '<div class="empty">사자성어 데이터를 불러오지 못했어요.<br>잠시 뒤 다시 열어 주세요.</div>';
      return;
    }
    var done = doneCount(), total = DAYS.length;
    var all = totalWords(), got = masteredWords();
    var nd = nextDay();
    var wrongN = wrongList().length;
    var learned = learnedDays();
    var pct = total ? Math.round((done / total) * 100) : 0;

    var html = '<div class="ia-head">' +
      '<div><h2>📚 사자성어·속담 30일 마스터</h2>' +
      '<p class="ia-sub">매일 20개 · 30일이면 ' + (all || 600) + '개!</p>' +
      '<div class="ia-star"><span class="s">⭐</span>1Day 통과(16/20↑) → <b>스티커 3개!</b></div>' +
      (rewardedToday() ? '<div class="ia-todayr">오늘 ⭐ 받음 ✓ (연습 가능)</div>' : '') +
      '</div>' +
      '<button class="ia-note" data-ia="note">📝 오답노트 <b>(' + wrongN + ')</b></button>' +
      '</div>';

    html += '<div class="ia-prog">' +
      '<div class="ia-prow"><span class="l">전체 ' + total + '일 도전 현황</span>' +
      '<span class="r"><b>' + done + '</b>/ ' + total + '일 완료</span></div>' +
      '<div class="ia-bar"><i style="width:' + Math.max(pct, done ? 3 : 0) + '%"></i></div>' +
      '<div class="ia-pstar">⭐ 하루 1번 · Day 완료(16/20↑)마다 <b>스티커 3개!</b></div>' +
      '<div class="ia-pfoot"><span class="m">마스터한 어휘: ' + got + ' / ' + (all || 600) + '개</span>' +
      '<button class="ia-start" data-ia="today">' + (nd ? '오늘 도전 시작 ▶' : '처음부터 복습 ▶') + '</button></div>' +
      '</div>';

    html += '<div class="ia-cum">' +
      '<div class="ia-cumrow"><div class="t"><b>🔥 누적 테스트</b><span>배운 Day들을 한 번에 섞어서 점검!</span></div>' +
      '<button class="ia-cumgo" data-ia="cum">시작 ▶</button></div>' +
      '<div class="ia-cumfoot">' + (learned.length
        ? 'Day ' + rangeLabel(learned) + ' 배우는 중 · ' + (learned.length * 20) + '개 어휘'
        : '아직 배운 Day가 없어요 · Day 1부터 시작해 보세요!') + '</div>' +
      '</div>';

    html += '<div class="ia-sec"><h3>' + total + '일 완성 로드맵</h3><span>' +
      (rewardedToday() ? '오늘 ⭐ 받음 ✓ (연습 가능)' : '하루 20개씩 차근차근!') + '</span></div>';
    html += '<div class="ia-grid">' + DAYS.map(function (d, i) {
      var n = i + 1;
      var done2 = doneOf(n), now = (n === nd);
      var iv = (d.items || []).filter(function (x) { return x.t === 'i'; }).length;
      var sv = (d.items || []).filter(function (x) { return x.t !== 'i'; }).length;
      var badge = done2 ? '<span class="ia-dbadge">최고점수 ' + bestOf(n) + '/' + (d.items || []).length + '</span>'
        : (Number(rec(n).learn) || bestOf(n) ? '<span class="ia-tagz">진행중</span>' : '');
      return '<button class="ia-day' + (done2 ? ' done' : (now ? ' now' : '')) + '" data-ia="day" data-d="' + n + '">' +
        '<span class="ia-dtop"><span class="ia-dnum">DAY ' + pad2(n) + '</span>' +
        '<span class="ia-dico">' + (done2 ? '🏆' : '') + '</span></span>' +
        '<span class="ia-dname">' + esc2(d.name) + (d.hanja ? '<i>' + esc2(d.hanja) + '</i>' : '') + '</span>' +
        '<span class="ia-dsub">사자성어 ' + iv + ' · 속담 ' + sv + '</span>' +
        badge + '</button>';
    }).join('') + '</div>';

    body.innerHTML = html;
  }

  /* ---------- 학습 화면 ---------- */
  function openLearn() {
    var v = document.getElementById('iaView');
    if (!v) return;
    if (!IS.open) { IS.open = true; histPush('idiom'); }
    v.classList.add('on');
    document.body.style.overflow = 'hidden';
    document.getElementById('iaView').scrollTop = 0;
  }
  function closeLearn(noHist) {
    var v = document.getElementById('iaView');
    if (!v || !IS.open) return;
    IS.open = false;
    v.classList.remove('on');
    document.body.style.overflow = '';
    if (!noHist) histDrop();
  }
  function pop() {
    if (!IS.open) return false;
    closeLearn(true);
    return true;
  }

  function startDay(n, step) {
    IS.mode = 'day'; IS.day = n; IS.step = step || 1; IS.ci = 0; IS.flip = false;
    IS.quiz = null; IS.qi = 0; IS.qpick = -1; IS.test = null; IS.ti = 0; IS.tpoll = -1; IS.res = null; IS._picks = [];
    IS.star = 0;
    openLearn(); renderLearn();
  }
  function startCum() {
    var learned = learnedDays();
    if (!learned.length) { note('먼저 Day 1부터 도전해 보세요!'); return; }
    var pool = [];
    learned.forEach(function (n) { pool = pool.concat(poolOfDay(n)); });
    IS.mode = 'cum'; IS.day = 0; IS.step = 3; IS.res = null; IS.ti = 0; IS.tpoll = -1; IS.star = 0;
    IS.test = buildTest(pool, 20);
    if (!IS.test.length) { note('아직 점검할 말이 없어요'); return; }
    openLearn(); renderLearn();
  }

  function stepsBar() {
    var names = ['1단계 · 카드 익히기', '2단계 · 빈칸 퀴즈', '3단계 · 실전 테스트'];
    return '<div class="ia-steps">' + names.map(function (t, i) {
      return '<span class="' + (IS.step === i + 1 ? 'on' : '') + '">' + t + '</span>';
    }).join('') + '</div>';
  }
  function barTop() {
    var title = IS.mode === 'cum' ? '🔥 누적 테스트'
      : 'DAY ' + pad2(IS.day) + ' · ' + (dayOf(IS.day) ? dayOf(IS.day).name : '');
    var cnt = '';
    if (IS.step === 1) cnt = '카드 ' + (IS.ci + 1) + ' / ' + ((dayOf(IS.day) || {}).items || []).length;
    else if (IS.step === 2 && IS.quiz) cnt = '문제 ' + (IS.qi + 1) + ' / ' + IS.quiz.length;
    else if (IS.step === 3 && IS.test) cnt = '문제 ' + Math.min(IS.ti + 1, IS.test.length) + ' / ' + IS.test.length;
    return '<div class="ia-lbar"><button class="bk" data-ia="close">←</button>' +
      '<div class="ia-ltitle">' + esc2(title) + '</div>' +
      '<div class="ia-lcount">' + cnt + '</div></div>';
  }

  function cardHTML(it, idx) {
    var idiom = it.t === 'i';
    var chips = (it.r || []).map(function (x, i) {
      var parts = String(x).split(' ');
      return '<span class="ia-chip"><b>' + esc2(parts[0]) + '</b>' + esc2(parts.slice(1).join(' ')) + '</span>';
    }).join('');
    var front = '<div class="ia-face ia-front">' +
      '<span class="ia-tag">' + (idiom ? '사자성어' : '속담') + '</span>' +
      '<div class="ia-word' + (String(it.w).length > 6 ? ' long' : '') + '">' + esc2(it.w) + '</div>' +
      (it.h ? '<div class="ia-hanja">' + esc2(it.h) + '</div>' : '') +
      (chips ? '<div class="ia-chips">' + chips + '</div>' : '') +
      '<div class="ia-tap">👆 터치하면 뜻과 예문 확인</div>' +
      '</div>';
    var back = '<div class="ia-face ia-back">' +
      '<span class="ia-tag">' + (idiom ? '사자성어 풀이' : '속담 풀이') + '</span>' +
      '<div class="ia-mlbl">뜻</div>' +
      '<div class="ia-mean">' + esc2(it.m) + '</div>' +
      (chips ? '<div class="ia-chips">' + chips + '</div>' : '') +
      '<div class="ia-ex">' + esc2(it.e) + '</div>' +
      '</div>';
    return '<div class="ia-cardwrap"><button class="ia-card" data-ia="flip">' +
      '<div class="ia-inner' + (IS.flip ? ' flip' : '') + '">' + front + back + '</div></button></div>' +
      '<div class="ia-ctrl">' +
      '<button data-ia="prev"' + (idx === 0 ? ' disabled' : '') + '>◀ 이전</button>' +
      '<button class="hmm" data-ia="hmm">🤔 헷갈려요</button>' +
      '<button class="ok" data-ia="know">👍 알아요</button>' +
      '<button data-ia="next">다음 ▶</button></div>';
  }

  function quizHTML() {
    var q = IS.quiz[IS.qi];
    if (!q) return '';
    var it = q.it;
    var html = '<div class="ia-qtop">빈칸 채우기<b>' + (IS.qi + 1) + ' / ' + IS.quiz.length + '</b></div>' +
      '<div class="ia-qcard">';
    if (q.sent) html += '<div class="ia-sent">' + esc2(q.sent).replace(/＿＿＿＿/g, '<u>　　　</u>') + '</div>';
    else html += '<div class="ia-qword">' + esc2(it.m) + '</div>';
    html += '<div class="ia-qhint">' + (q.sent ? '뜻 · ' + esc2(it.m) : '이 뜻에 맞는 말을 골라 보세요') + '</div>';
    html += '<div class="ia-opts">' + q.opts.map(function (o, i) {
      var cls = '';
      if (IS.qpick >= 0) {
        if (i === q.ans) cls = ' ok';
        else if (i === IS.qpick) cls = ' no';
      }
      return '<button class="ia-opt' + cls + '" data-ia="qpick" data-i="' + i + '"' + (IS.qpick >= 0 ? ' disabled' : '') + '>' + esc2(o) + '</button>';
    }).join('') + '</div></div>';
    if (IS.qpick >= 0) {
      var right = IS.qpick === q.ans;
      html += '<div class="ia-fb ' + (right ? 'ok' : 'no') + '"><b>' + (right ? '정답이에요! ' : '아쉬워요. ') + '</b>' +
        esc2(it.w) + ' — ' + esc2(it.m) + '</div>' +
        '<button class="ia-next" data-ia="qnext">' + (IS.qi + 1 < IS.quiz.length ? '다음 문제 ▶' : '실전 테스트로 가기 ▶') + '</button>';
    }
    return html;
  }

  function testHTML() {
    var q = IS.test[IS.ti];
    if (!q) return '';
    var it = q.it;
    var html = '<div class="ia-qtop">' + (IS.mode === 'cum' ? '누적 테스트' : '실전 테스트') +
      '<b>' + (IS.ti + 1) + ' / ' + IS.test.length + '</b></div>' +
      '<div class="ia-qcard">';
    if (q.type === 1) {
      html += '<div class="ia-qword">' + esc2(it.w) + (it.h ? '<small>' + esc2(it.h) + '</small>' : '') + '</div>' +
        '<div class="ia-qhint">이 말의 뜻으로 알맞은 것은?</div>';
    } else if (q.type === 2) {
      html += '<div class="ia-sent">' + esc2(q.sent).replace(/＿＿＿＿/g, '<u>　　　</u>') + '</div>' +
        '<div class="ia-qhint">빈칸에 들어갈 말은?</div>';
    } else {
      html += '<div class="ia-sent">' + esc2(it.m) + '</div>' +
        '<div class="ia-qhint">이 뜻에 맞는 말은?</div>';
    }
    html += '<div class="ia-opts">' + q.opts.map(function (o, i) {
      var cls = '';
      if (IS.tpoll >= 0) {
        if (i === q.ans) cls = ' ok';
        else if (i === IS.tpoll) cls = ' no';
      }
      return '<button class="ia-opt' + cls + '" data-ia="tpick" data-i="' + i + '"' + (IS.tpoll >= 0 ? ' disabled' : '') + '>' + esc2(o) + '</button>';
    }).join('') + '</div></div>';
    if (IS.tpoll >= 0) {
      var right = IS.tpoll === q.ans;
      html += '<div class="ia-fb ' + (right ? 'ok' : 'no') + '"><b>' + (right ? '정답! ' : '아쉬워요. 정답은 ') + '</b>' +
        esc2(it.w) + (right ? '' : ' (' + esc2(it.m) + ')') + '</div>' +
        '<button class="ia-next" data-ia="tnext">' + (IS.ti + 1 < IS.test.length ? '다음 문제 ▶' : '결과 보기 ▶') + '</button>';
    }
    return html;
  }

  function resultHTML() {
    var r = IS.res || { right: 0, total: 1, wrong: 0, cum: false };
    var pct = r.total ? Math.round((r.right / r.total) * 100) : 0;
    var em = pct >= 90 ? '🏆' : (pct >= 70 ? '🎉' : (pct >= 50 ? '💪' : '🌱'));
    var msg;
    if (r.cum) msg = '배운 Day들을 섞어서 봤어요.<br>틀린 말은 <b>오답노트</b>에 담아 두었어요.';
    else if (r.right >= PASS && r.repeat) msg = 'DAY ' + pad2(r.day) + ' 연습 완료!<br>이미 통과한 Day라 스티커는 <b>처음 통과할 때</b>만 받아요.';
    else if (r.right >= PASS && r.alreadyToday) msg = 'DAY ' + pad2(r.day) + ' 완료! 🏆<br>오늘 스티커(⭐ 3개)는 <b>이미 받았어요!</b> 내일 새 Day를 통과하면 받을 수 있어요.';
    else if (r.right >= PASS) msg = 'DAY ' + pad2(r.day) + ' 완료! 🏆<br>다음 Day도 이어서 도전해 볼까요?';
    else msg = PASS + '문제 이상 맞히면 그 Day가 완료돼요.<br>틀린 말은 <b>오답노트</b>에서 다시 보면 좋아요.';
    var html = '<div class="ia-result">' +
      '<div class="em">' + em + '</div>' +
      '<h3>' + (r.cum ? '누적 테스트 결과' : 'DAY ' + pad2(r.day) + ' 실전 테스트') + '</h3>' +
      '<div class="ia-scorebig">' + r.right + '<small>/ ' + r.total + '</small></div>' +
      '<div class="p">' + msg + '</div>' +
      ((!r.cum && r.star) ? '<div class="ia-award"><span class="em2">⭐⭐</span><div><b>DAY ' + pad2(r.day) + ' 완료!</b><span>스티커 3개를 받았어요!</span></div></div>' : '') +
      '<div class="ia-rbtns">' +
      (r.wrong ? '<button class="gho" data-ia="note">📝 오답노트(' + r.wrong + ')</button>' : '') +
      '<button class="pri" data-ia="tohome">로드맵으로</button></div></div>';
    if (!r.cum && r.right >= PASS && IS.day < DAYS.length) {
      html += '<div style="text-align:center;margin-top:14px"><button class="ia-start" data-ia="nextday">DAY ' + pad2(IS.day + 1) + ' 이어서 도전 ▶</button></div>';
    }
    return html;
  }

  function renderLearn() {
    var box = document.getElementById('iaLearn');
    if (!box) return;
    if (IS.res) {
      box.innerHTML = barTop() + resultHTML();
      return;
    }
    if (IS.mode === 'cum') {
      box.innerHTML = barTop() + testHTML();
      return;
    }
    var d = dayOf(IS.day);
    if (!d) { box.innerHTML = barTop() + '<div class="empty">DAY를 찾지 못했어요.</div>'; return; }
    var h = barTop() + stepsBar();
    if (IS.step === 1) h += cardHTML(d.items[IS.ci], IS.ci);
    else if (IS.step === 2) {
      if (!IS.quiz) IS.quiz = buildQuiz(IS.day);
      h += quizHTML();
    } else {
      if (!IS.test) IS.test = buildTest(poolOfDay(IS.day), 20);
      h += testHTML();
    }
    box.innerHTML = h;
  }

  /* ---------- 학습 흐름 ---------- */
  function finishCards() {
    write(S.who + '/idiom/days/' + IS.day + '/learn', 1);
    IS.step = 2;
    IS.quiz = buildQuiz(IS.day);
    IS.qi = 0; IS.qpick = -1;
    renderLearn();
    note('카드 20장을 다 봤어요! 이제 빈칸 퀴즈');
  }
  function finishTest() {
    var q = IS.test[IS.ti];
    var wrongs = [];
    IS.test.forEach(function (x, k) {
      if (IS._picks && IS._picks[k] !== x.ans) wrongs.push(x.it);
    });
    var right = IS.test.length - wrongs.length;
    var upd = {}, star = 0, repeat = false, alreadyToday = false;
    if (IS.mode === 'day') {
      var passed = right >= PASS, before = bestOf(IS.day);
      upd[S.who + '/idiom/days/' + IS.day + '/best'] = Math.max(before, right);
      upd[S.who + '/idiom/days/' + IS.day + '/at'] = Date.now();
      upd[S.who + '/idiom/days/' + IS.day + '/n'] = (Number(rec(IS.day).n) || 0) + 1;
      if (passed && before < PASS) {          /* 그 Day를 처음 통과 → ⭐ 3개 (아이마다 하루 1번) */
        if (rewardedToday()) alreadyToday = true;   /* 오늘 이미 받음 → Day 완료 기록만 저장, 스티커는 그대로 */
        else {
          star = 3;
          upd[S.who + '/stickers'] = (Number(kid().stickers) || 0) + 3;
          upd[S.who + '/idiom/lastRewardDay'] = kstDay();
        }
      } else if (passed) repeat = true;        /* 이미 통과한 Day → 연습 완료, 중복 지급 없음 */
      writeMany(upd);
      IS.star = star;
      if (star) note('⭐⭐ Day 완료! 스티커 3개를 받았어요!');
      else if (alreadyToday) note('오늘 스티커(⭐ 3개)는 이미 받았어요! 내일 새 Day를 통과하면 받을 수 있어요');
    } else {
      upd[S.who + '/idiom/cum/best'] = Math.max(Number((prog().cum || {}).best) || 0, right);
      upd[S.who + '/idiom/cum/at'] = Date.now();
      writeMany(upd);
    }
    addWrong(wrongs);
    IS.res = { right: right, total: IS.test.length, wrong: wrongs.length, cum: IS.mode === 'cum', day: IS.day, star: star, repeat: repeat, alreadyToday: alreadyToday };
    renderLearn();
  }

  /* ---------- 오답노트 ---------- */
  function openNote() {
    var list = wrongList();
    var html = '<div class="grab"></div><h3>📝 오답노트</h3>' +
      '<p class="hint">틀리거나 헷갈린 말을 모아 두었어요 · ' + list.length + '개</p>';
    if (!list.length) {
      html += '<div class="ia-noteempty">아직 오답이 없어요.<br>실전 테스트에서 틀린 말이 여기에 담겨요.</div>';
    } else {
      html += '<div class="ia-notewrap">' + list.map(function (x) {
        return '<div class="ia-nitem"><div class="ia-ntx">' +
          '<span class="ia-nday">DAY ' + pad2(x.day) + '</span>' +
          '<div class="ia-nword">' + esc2(x.it.w) + (x.it.h ? ' <span style="font-size:12px;color:#9C90B8">' + esc2(x.it.h) + '</span>' : '') + '</div>' +
          '<div class="ia-nmean">' + esc2(x.it.m) + '</div></div>' +
          '<button class="ia-nok" data-ia="note-del" data-k="' + esc2(x.key) + '">알겠어요</button></div>';
      }).join('') + '</div>';
    }
    html += '<div class="foot"><button class="btn ghost" data-act="sheet-close">닫기</button>' +
      (list.length ? '<button class="btn warn" data-ia="note-clear">모두 지우기</button>' : '') + '</div>';
    openSheet(html);
  }
  function delNote(key) {
    write(S.who + '/idiom/wrong/' + key, null);
    note('오답노트에서 뺐어요');
    openNote();
  }
  function clearNoteAsk() {
    openSheet('<div class="grab"></div><h3>오답노트를 다 지울까요?</h3>' +
      '<p class="hint">모아 둔 오답이 모두 사라져요.</p>' +
      '<div class="foot"><button class="btn ghost" data-ia="note">취소</button>' +
      '<button class="btn warn" data-ia="note-clear-yes">모두 지우기</button></div>');
  }
  function clearNote() {
    var w = prog().wrong, upd = {};
    Object.keys(w).forEach(function (k) { upd[S.who + '/idiom/wrong/' + k] = null; });
    if (Object.keys(upd).length) writeMany(upd);
    note('오답노트를 비웠어요');
    closeSheet();
  }

  /* ---------- 클릭 ---------- */
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-ia]') : null;
    if (!el) return;
    var a = el.getAttribute('data-ia');
    switch (a) {
      case 'today': {
        var n = nextDay();
        if (!n) { n = 1; note('30일을 다 돌았어요! 처음부터 다시 🎉'); }
        startDay(n);
        break;
      }
      case 'cum': startCum(); break;
      case 'day': startDay(Number(el.getAttribute('data-d'))); break;
      case 'close':
        IS.res = null;
        closeLearn();
        renderHome();
        break;
      case 'flip': IS.flip = !IS.flip; renderLearn(); break;
      case 'prev':
        if (IS.ci > 0) { IS.ci--; IS.flip = false; renderLearn(); }
        break;
      case 'next': {
        var d = dayOf(IS.day);
        var total = d ? (d.items || []).length : 0;
        if (IS.ci + 1 < total) { IS.ci++; IS.flip = false; renderLearn(); }
        else finishCards();
        break;
      }
      case 'hmm': {
        var it = dayOf(IS.day).items[IS.ci];
        addWrong([{ d: IS.day, i: IS.ci }]);
        note('🤔 오답노트에 담아 두었어요');
        var total2 = (dayOf(IS.day).items || []).length;
        if (IS.ci + 1 < total2) { IS.ci++; IS.flip = false; renderLearn(); }
        else finishCards();
        break;
      }
      case 'know': {
        var total3 = (dayOf(IS.day).items || []).length;
        if (IS.ci + 1 < total3) { IS.ci++; IS.flip = false; renderLearn(); }
        else finishCards();
        break;
      }
      case 'qpick':
        if (IS.qpick >= 0) break;
        IS.qpick = Number(el.getAttribute('data-i'));
        renderLearn();
        break;
      case 'qnext':
        if (IS.qi + 1 < IS.quiz.length) { IS.qi++; IS.qpick = -1; renderLearn(); }
        else {
          IS.step = 3;
          IS.test = buildTest(poolOfDay(IS.day), 20);
          IS.ti = 0; IS.tpoll = -1; IS._picks = [];
          renderLearn();
        }
        break;
      case 'tpick': {
        if (IS.tpoll >= 0) break;
        var v = Number(el.getAttribute('data-i'));
        IS.tpoll = v;
        IS._picks = IS._picks || [];
        IS._picks[IS.ti] = v;
        renderLearn();
        break;
      }
      case 'tnext':
        if (IS.ti + 1 < IS.test.length) { IS.ti++; IS.tpoll = -1; renderLearn(); }
        else finishTest();
        break;
      case 'nextday':
        IS.res = null;
        startDay(IS.day + 1);
        break;
      case 'tohome':
        IS.res = null;
        closeLearn();
        renderHome();
        break;
      case 'note': openNote(); break;
      case 'note-del': delNote(el.getAttribute('data-k')); break;
      case 'note-clear': clearNoteAsk(); break;
      case 'note-clear-yes': clearNote(); break;
    }
  });

  /* ---------- 바깥에서 부르는 것 ---------- */
  window.IDIOM = {
    enter: function () { renderHome(); if (IS.open) renderLearn(); },
    pop: pop,
    open: function (n) { startDay(n || nextDay() || 1); }
  };
})();
