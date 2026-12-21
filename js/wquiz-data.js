/* ===== 📐 주말 수학 퀴즈 — 그림 원리 문제 만들기 =====
   영역: × 곱셈(한 자리·십의 자리·백의 자리) · ÷ 나눗셈(한 자리·십의 자리·백의 자리) · 🍕 분수(그림 보고 분수·전체 구하기·부분 구하기·통분 덧셈·분수 나눗셈)
   매번 새 문제를 만들고, 보기 4개(정답 1 + 서로 다른 오답 3)를 돌려준다.
   window.WQDATA = { AREAS, DEFAULTS, make(area, sub) }
*/
'use strict';
(function () {
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function lcm(a, b) { return a / gcd(a, b) * b; }
  function rep(n, fn) { var s = ''; for (var i = 0; i < n; i++) s += fn(i); return s; }

  function FR(n, d) { return '<span class="wq2-fr"><span class="n">' + n + '</span><span class="d">' + d + '</span></span>'; }
  function EQ(inner) { return '<div class="wq2-eq">' + inner + ' <span class="wq2-pen">✏️</span></div>'; }
  function STORY(inner) { return '<div class="wq2-story">' + inner + '</div>'; }
  function idxOfOk(arr) {
    for (var i = 0; i < arr.length; i++) if (arr[i].ok) return i;
    return 0;
  }

  /* ---------- 4지선다 보기 만들기 ---------- */
  function buildNumOpts(correct, unit, cands) {
    var seen = {}; seen[correct] = 1;
    var wrong = [];
    shuffle(cands.slice()).forEach(function (v) {
      v = Math.round(Number(v));
      if (isFinite(v) && v > 0 && v !== correct && !seen[v] && wrong.length < 3) { seen[v] = 1; wrong.push(v); }
    });
    var k = 1;
    while (wrong.length < 3 && k < 200) {
      var d = Math.ceil(k / 2), v2 = correct + (k % 2 ? d : -d); k++;
      if (v2 > 0 && !seen[v2]) { seen[v2] = 1; wrong.push(v2); }
    }
    var all = wrong.map(function (v) { return { html: v + unit, text: v + unit, ok: false }; });
    all.push({ html: correct + unit, text: correct + unit, ok: true });
    shuffle(all);
    return { opts: all.map(function (o) { return { html: o.html, text: o.text }; }), ans: idxOfOk(all) };
  }
  function redFrac(n, d) {
    if (!(n > 0) || !(d > 0)) return null;
    var g = gcd(n, d); n = n / g; d = d / g;
    if (n > 999 || d > 999) return null;
    return {
      n: n, d: d, key: n + '/' + d,
      html: d === 1 ? '<span class="wq2-num">' + n + '</span>' : FR(n, d),
      text: d === 1 ? String(n) : (n + '/' + d)
    };
  }
  function buildFracOpts(cn, cd, cands) {
    var c = redFrac(cn, cd);
    var seen = {}; seen[c.key] = 1;
    var wrong = [];
    function tryAdd(p) {
      if (!p || wrong.length >= 3) return;
      var f = redFrac(p[0], p[1]);
      if (f && !seen[f.key]) { seen[f.key] = 1; wrong.push(f); }
    }
    shuffle(cands.slice()).forEach(tryAdd);
    var guard = 0;
    while (wrong.length < 3 && guard++ < 400) {
      var den = ri(2, 16), num = ri(1, den - 1);
      tryAdd([num, den]);
    }
    var all = wrong.map(function (f) { return { html: f.html, text: f.text, ok: false }; });
    all.push({ html: c.html, text: c.text, ok: true });
    shuffle(all);
    return { opts: all.map(function (o) { return { html: o.html, text: o.text }; }), ans: idxOfOk(all) };
  }

  function josa(word) {
    var c = word.charCodeAt(word.length - 1) - 0xAC00;
    return (c >= 0 && c < 11172 && c % 28 > 0) ? '이' : '가';
  }

  var ITEMS = [
    { e: '☁️', n: '구름키캡' }, { e: '⭐', n: '별사탕' }, { e: '🍓', n: '딸기' }, { e: '🍇', n: '포도' },
    { e: '💎', n: '보석 구슬' }, { e: '🧸', n: '곰돌이 블록' }, { e: '🍪', n: '쿠키' }, { e: '🎈', n: '풍선' },
    { e: '🍋', n: '레몬 사탕' }, { e: '🌸', n: '꽃 스티커' }
  ];

  /* =========================================================
     × 곱셈
     ========================================================= */
  function mulGroupsHtml(a, b, it, show) {
    var cols = b <= 3 ? b : 3;
    return '<div class="wq2-groups" style="grid-template-columns:repeat(' + cols + ',minmax(0,1fr))">' +
      rep(b, function () {
        return '<div class="wq2-gbox"><div class="wq2-gicons">' + rep(a, function () { return '<span>' + it.e + '</span>'; }) + '</div>' +
          '<div class="wq2-glab">' + (show ? '<span class="on">' + a + '개</span>' : '1묶음') + '</div></div>';
      }) + '</div>';
  }
  function genMulOne() {
    var a = ri(2, 6), b = ri(2, 6), ans = a * b;
    var it = pick(ITEMS);
    var adds = []; for (var i = 0; i < b; i++) adds.push(a);
    var viz = mulGroupsHtml(a, b, it, false);
    var hint = mulGroupsHtml(a, b, it, true) +
      '<div class="wq2-hintline">' + a + '개씩 ' + b + '묶음 → ' + adds.join(' + ') + ' = ' + ans + '개!</div>';
    var o = buildNumOpts(ans, '개', [ans + 1, ans - 1, a * (b + 1), a * (b - 1), a + b, (a + 1) * (b + 1), ans + 2, ans - 2, (a + 1) * b]);
    return {
      key: 'mul-one-' + a + 'x' + b + '-' + it.n,
      promptHtml: STORY(it.n + josa(it.n) + ' ' + a + '개씩 ' + b + '묶음 있어요.<br>모두 몇 개일까요?') + EQ(a + ' × ' + b + ' = ?'),
      viz: viz, hint: hint,
      opts: o.opts, ans: o.ans,
      expHtml: a + ' × ' + b + ' = ' + ans + '! ' + a + '개씩 ' + b + '묶음이니까 ' + adds.join(' + ') + ' = ' + ans + '개예요.'
    };
  }

  function splitBox(cls, label, expr) {
    return '<div class="wq2-sbox ' + cls + '"><div class="wq2-slab">' + label + '</div><div class="wq2-sexpr">' + expr + '</div></div>';
  }
  function genMulTen() {
    var t = ri(1, 9), u = ri(1, 9), A = 10 * t + u, b = ri(2, 9), ans = A * b;
    var p1 = (10 * t) * b, p2 = u * b;
    var viz = '<div class="wq2-split two">' +
      splitBox('tens', '십의 자리', (10 * t) + ' × ' + b + ' = ?') +
      splitBox('ones', '일의 자리', u + ' × ' + b + ' = ?') + '</div>';
    var hint = '<div class="wq2-split two">' +
      splitBox('tens', '십의 자리', (10 * t) + ' × ' + b + ' = ' + p1) +
      splitBox('ones', '일의 자리', u + ' × ' + b + ' = ' + p2) + '</div>' +
      '<div class="wq2-hintline">' + p1 + ' + ' + p2 + ' = ' + ans + '!</div>';
    var o = buildNumOpts(ans, '', [t * b * 10 + u, ans + 10, ans - 10, A * (b + 1), A * (b - 1), ans + A, ans - A, ans + 1, ans - 1, p1 + p2 + 10]);
    return {
      key: 'mul-ten-' + A + 'x' + b,
      promptHtml: EQ(A + ' × ' + b + ' = ?'),
      viz: viz, hint: hint,
      opts: o.opts, ans: o.ans,
      expHtml: '자릿수를 나눠 볼게요. ' + (10 * t) + ' × ' + b + ' = ' + p1 + ', ' + u + ' × ' + b + ' = ' + p2 + ' → ' + p1 + ' + ' + p2 + ' = ' + ans + '이에요.'
    };
  }

  function genMulHundred() {
    var h = ri(1, 9), t = ri(1, 9), u = ri(1, 9), A = 100 * h + 10 * t + u, b = ri(2, 9), ans = A * b;
    var p1 = (100 * h) * b, p2 = (10 * t) * b, p3 = u * b;
    var viz = '<div class="wq2-split three">' +
      splitBox('hundred', '백의 자리', (100 * h) + ' × ' + b + ' = ?') +
      splitBox('tens', '십의 자리', (10 * t) + ' × ' + b + ' = ?') +
      splitBox('ones', '일의 자리', u + ' × ' + b + ' = ?') + '</div>';
    var hint = '<div class="wq2-split three">' +
      splitBox('hundred', '백의 자리', (100 * h) + ' × ' + b + ' = ' + p1) +
      splitBox('tens', '십의 자리', (10 * t) + ' × ' + b + ' = ' + p2) +
      splitBox('ones', '일의 자리', u + ' × ' + b + ' = ' + p3) + '</div>' +
      '<div class="wq2-hintline">' + p1 + ' + ' + p2 + ' + ' + p3 + ' = ' + ans + '!</div>';
    var o = buildNumOpts(ans, '', [ans + 10, ans - 10, ans + 100, ans - 100, A * (b + 1), A * (b - 1), ans + A, ans + 1, ans - 1, h * b * 100 + t * b * 10 + p3 + 100]);
    return {
      key: 'mul-hundred-' + A + 'x' + b,
      promptHtml: EQ(A + ' × ' + b + ' = ?'),
      viz: viz, hint: hint,
      opts: o.opts, ans: o.ans,
      expHtml: '자릿수를 나눠 볼게요. ' + (100 * h) + ' × ' + b + ' = ' + p1 + ', ' + (10 * t) + ' × ' + b + ' = ' + p2 + ', ' + u + ' × ' + b + ' = ' + p3 + ' → ' + p1 + ' + ' + p2 + ' + ' + p3 + ' = ' + ans + '이에요.'
    };
  }

  /* =========================================================
     ÷ 나눗셈
     ========================================================= */
  function genDivOne() {
    var d = ri(2, 9), q = ri(2, 9), N = d * q;
    var it = pick(ITEMS);
    var cols = d <= 4 ? d : (d <= 6 ? 3 : 3);
    var plates = function (show) {
      return '<div class="wq2-plates" style="grid-template-columns:repeat(' + cols + ',minmax(0,1fr))">' +
        rep(d, function (i) {
          return '<div class="wq2-plate' + (show ? ' on' : '') + '"><span class="pt">🍽️</span><span class="pv">' + (show ? q + '개' : '?') + '</span></div>';
        }) + '</div>';
    };
    var viz = plates(false);
    var hint = plates(true) + '<div class="wq2-hintline">' + N + '개를 ' + d + '접시에 똑같이 → ' + N + ' ÷ ' + d + ' = ' + q + '개!</div>';
    var o = buildNumOpts(q, '개', [q + 1, q - 1, q + 2, q - 2, d, N - d, q + 3, q - 3]);
    return {
      key: 'div-one-' + N + '/' + d,
      promptHtml: STORY(it.n + ' ' + N + '개를 접시 ' + d + '개에<br>똑같이 나누면 한 접시에 몇 개일까요?'),
      viz: viz, hint: hint,
      opts: o.opts, ans: o.ans,
      expHtml: N + '개를 ' + d + '접시에 똑같이 나누면 ' + N + ' ÷ ' + d + ' = ' + q + '개씩이에요.'
    };
  }

  function genDivTen() {
    var d, t, u, tries = 0;
    while (tries++ < 100) {
      d = ri(2, 9);
      var tl = []; for (var x = 1; x <= 9; x++) if ((10 * x) % d === 0) tl.push(x);
      var ul = []; for (var y = 1; y <= 9; y++) if (y % d === 0) ul.push(y);
      if (!tl.length || !ul.length) continue;
      t = pick(tl); u = pick(ul);
      break;
    }
    var N = 10 * t + u, q = N / d, p1 = (10 * t) / d, p2 = u / d;
    var viz = '<div class="wq2-bundlerow"><span class="wq2-blabel">10묶음</span>' +
      rep(t, function () { return '<span class="wq2-tenb">10</span>'; }) +
      '<span class="wq2-blabel" style="margin-left:4px">낱개</span>' +
      rep(u, function () { return '<span class="wq2-oneb">1</span>'; }) + '</div>' +
      '<div class="wq2-split two">' +
      splitBox('tens', '십의 자리', (10 * t) + ' ÷ ' + d + ' = ?') +
      splitBox('ones', '일의 자리', u + ' ÷ ' + d + ' = ?') + '</div>';
    var hint = '<div class="wq2-bundlerow"><span class="wq2-blabel">10묶음</span>' +
      rep(t, function () { return '<span class="wq2-tenb">10</span>'; }) +
      '<span class="wq2-blabel" style="margin-left:4px">낱개</span>' +
      rep(u, function () { return '<span class="wq2-oneb">1</span>'; }) + '</div>' +
      '<div class="wq2-split two">' +
      splitBox('tens', '십의 자리', (10 * t) + ' ÷ ' + d + ' = ' + p1) +
      splitBox('ones', '일의 자리', u + ' ÷ ' + d + ' = ' + p2) + '</div>' +
      '<div class="wq2-hintline">' + p1 + ' + ' + p2 + ' = ' + q + '!</div>';
    var o = buildNumOpts(q, '', [q + 1, q - 1, q + 10, q - 10, q + 2, q - 2, d, t + u]);
    return {
      key: 'div-ten-' + N + '/' + d,
      promptHtml: EQ(N + ' ÷ ' + d + ' = ?'),
      viz: viz, hint: hint,
      opts: o.opts, ans: o.ans,
      expHtml: '자릿수를 나눠 볼게요. ' + (10 * t) + ' ÷ ' + d + ' = ' + p1 + ', ' + u + ' ÷ ' + d + ' = ' + p2 + ' → ' + p1 + ' + ' + p2 + ' = ' + q + '이에요.'
    };
  }

  function genDivHundred() {
    var d, h, q2, tries = 0;
    while (tries++ < 100) {
      d = ri(2, 9);
      var hl = []; for (var x = 1; x <= 9; x++) if ((100 * x) % d === 0) hl.push(x);
      if (!hl.length) continue;
      h = pick(hl);
      q2 = ri(1, Math.floor(99 / d));
      break;
    }
    var r = d * q2, N = 100 * h + r, p1 = (100 * h) / d, q = p1 + q2;
    var bundle = '<div class="wq2-bundlerow"><span class="wq2-blabel">100묶음</span>' +
      rep(h, function () { return '<span class="wq2-tenb h">100</span>'; }) +
      '<span class="wq2-restchip" style="margin-left:4px">낱개 ' + r + '개</span></div>';
    var viz = bundle + '<div class="wq2-split two">' +
      splitBox('hundred', '백의 자리', (100 * h) + ' ÷ ' + d + ' = ?') +
      splitBox('tens', '나머지', r + ' ÷ ' + d + ' = ?') + '</div>';
    var hint = bundle + '<div class="wq2-split two">' +
      splitBox('hundred', '백의 자리', (100 * h) + ' ÷ ' + d + ' = ' + p1) +
      splitBox('tens', '나머지', r + ' ÷ ' + d + ' = ' + q2) + '</div>' +
      '<div class="wq2-hintline">' + p1 + ' + ' + q2 + ' = ' + q + '!</div>';
    var o = buildNumOpts(q, '', [q + 1, q - 1, q + 10, q - 10, q + 100, q - 100, q + 2, p1 + r, q2]);
    return {
      key: 'div-hundred-' + N + '/' + d,
      promptHtml: EQ(N + ' ÷ ' + d + ' = ?'),
      viz: viz, hint: hint,
      opts: o.opts, ans: o.ans,
      expHtml: '자릿수를 나눠 볼게요. ' + (100 * h) + ' ÷ ' + d + ' = ' + p1 + ', ' + r + ' ÷ ' + d + ' = ' + q2 + ' → ' + p1 + ' + ' + q2 + ' = ' + q + '이에요.'
    };
  }

  /* =========================================================
     🍕 분수
     ========================================================= */
  function fracBar(n, shaded, labels) {
    return '<div class="wq2-fbar" style="grid-template-columns:repeat(' + n + ',minmax(0,1fr))">' +
      rep(n, function (i) {
        return '<div class="wq2-fbar-c' + (i < shaded ? ' on' : '') + '">' + (labels ? labels(i) : '') + '</div>';
      }) + '</div>';
  }

  function buildPicOpts(n, k) {
    var key = function (a, b) { var g = gcd(a, b); return (a / g) + '/' + (b / g); };
    var cText = k + '/' + n, cVal = key(k, n);
    var seenVal = {}, seenTxt = {};
    seenVal[cVal] = 1; seenTxt[cText] = 1;
    var wrong = [];
    function tryAdd(nn, dd) {
      if (wrong.length >= 3) return;
      if (!(nn > 0 && dd > 1 && nn < dd)) return;
      var txt = nn + '/' + dd, val = key(nn, dd);
      if (seenVal[val] || seenTxt[txt]) return;
      seenVal[val] = 1; seenTxt[txt] = 1;
      wrong.push({ html: FR(nn, dd), text: txt });
    }
    shuffle([[k + 1, n], [k - 1, n], [n - k, n], [k, n + 1], [k, n - 1], [k + 1, n + 1], [k + 2, n + 2], [k + 1, n + 2], [k, n + 2]]).forEach(function (p) { tryAdd(p[0], p[1]); });
    var guard = 0;
    while (wrong.length < 3 && guard++ < 200) {
      var dd = ri(2, Math.min(9, n + 3));
      tryAdd(ri(1, dd - 1), dd);
    }
    var all = wrong.map(function (f) { return { html: f.html, text: f.text, ok: false }; });
    all.push({ html: FR(k, n), text: cText, ok: true });
    shuffle(all);
    return { opts: all.map(function (o) { return { html: o.html, text: o.text }; }), ans: idxOfOk(all) };
  }
  function genFracPic() {
    var n = ri(2, 8), k = ri(1, n - 1);
    var viz = fracBar(n, k, false);
    var hint = fracBar(n, k, function () { return FR(1, n); }) +
      '<div class="wq2-hintline">전체 ' + n + '조각 중 ' + k + '조각을 색칠했어요 → ' + FR(k, n) + '!</div>';
    var o = buildPicOpts(n, k);
    return {
      key: 'frac-pic-' + k + '/' + n,
      promptHtml: STORY('색칠한 부분은 전체의 얼마일까요?'),
      viz: viz, hint: hint,
      opts: o.opts, ans: o.ans,
      expHtml: '전체를 ' + n + '조각으로 똑같이 나눴어요. 그중 ' + k + '조각을 색칠했으니 분모는 ' + n + ', 분자는 ' + k + ' → ' + FR(k, n) + '이에요.'
    };
  }

  function genFracWhole() {
    var n = ri(2, 6), m = ri(2, 9), ans = n * m;
    var viz = fracBar(n, 1, function (i) { return i === 0 ? m : '?'; });
    var hint = fracBar(n, n, function () { return m; }) +
      '<div class="wq2-hintline">한 조각이 ' + m + '씩 ' + n + '조각 → ' + m + ' × ' + n + ' = ' + ans + '!</div>';
    var o = buildNumOpts(ans, '', [ans + 1, ans - 1, ans + m, ans - m, n + m, (n - 1) * m, (n + 1) * m, ans + 2, ans - 2]);
    return {
      key: 'frac-whole-' + m + 'x' + n,
      promptHtml: STORY('전체의 ' + FR(1, n) + '이 ' + m + '예요.<br>전체는 얼마일까요?'),
      viz: viz, hint: hint,
      opts: o.opts, ans: o.ans,
      expHtml: '전체를 ' + n + '조각으로 나눴을 때 한 조각이 ' + m + '이에요. 그런 조각이 ' + n + '개이니까 ' + m + ' × ' + n + ' = ' + ans + '이에요.'
    };
  }

  function genFracPart() {
    var b = ri(2, 6), m = ri(2, 9), a = ri(1, b - 1), N = b * m, ans = a * m;
    var viz = '<div class="wq2-fbartop">전체 ' + N + '개</div>' + fracBar(b, a, false);
    var hint = '<div class="wq2-fbartop">전체 ' + N + '개</div>' + fracBar(b, a, function () { return m + '개'; }) +
      '<div class="wq2-hintline">' + N + ' ÷ ' + b + ' = ' + m + ', ' + m + ' × ' + a + ' = ' + ans + '개!</div>';
    var o = buildNumOpts(ans, '개', [ans + 1, ans - 1, ans + m, ans - m, m, N - a, ans + 2, ans - 2, a + m]);
    return {
      key: 'frac-part-' + a + '/' + b + 'of' + N,
      promptHtml: STORY('전체가 ' + N + '개예요.<br>전체의 ' + FR(a, b) + '은 몇 개일까요?'),
      viz: viz, hint: hint,
      opts: o.opts, ans: o.ans,
      expHtml: '전체를 ' + b + '묶음으로 나누면 한 묶음이 ' + N + ' ÷ ' + b + ' = ' + m + '개예요. 그중 ' + a + '묶음이니까 ' + m + ' × ' + a + ' = ' + ans + '개예요.'
    };
  }

  function genFracAdd() {
    var dens = [2, 3, 4, 5, 6, 8];
    var b, d, a, c, L, num, tries = 0;
    while (tries++ < 200) {
      b = pick(dens); d = pick(dens);
      if (b === d) continue;
      L = lcm(b, d);
      if (L > 24) continue;
      a = ri(1, b - 1); c = ri(1, d - 1);
      num = a * (L / b) + c * (L / d);
      if (num > L) continue;
      break;
    }
    var x = a * (L / b), y = c * (L / d);
    var res = redFrac(num, L);
    var viz = '<div class="wq2-fbarwrap"><div class="wq2-fbartop">' + FR(a, b) + '</div>' + fracBar(b, a, false) + '</div>' +
      '<div class="wq2-fbarwrap" style="margin-top:7px"><div class="wq2-fbartop">' + FR(c, d) + '</div>' + fracBar(d, c, false) + '</div>';
    var smallBar = function (sh) {
      return '<div class="wq2-fbar small" style="grid-template-columns:repeat(' + L + ',minmax(0,1fr))">' +
        rep(L, function (i) { return '<div class="wq2-fbar-c' + (i < sh ? ' on' : '') + '"></div>'; }) + '</div>';
    };
    var hint = '<div class="wq2-fbarwrap"><div class="wq2-fbartop">' + FR(x, L) + '</div>' + smallBar(x) + '</div>' +
      '<div class="wq2-fbarwrap" style="margin-top:7px"><div class="wq2-fbartop">' + FR(y, L) + '</div>' + smallBar(y) + '</div>' +
      '<div class="wq2-hintline">' + FR(x, L) + ' + ' + FR(y, L) + ' = ' + FR(num, L) +
      (res.d !== L || num !== res.n ? ' = ' + res.html : '') + '!</div>';
    var cands = [
      [a + c, b + d], [a + c, L], [num + 1, L], [num - 1, L], [num - x, L], [num + y, L],
      [a + c, b * d], [x * y, L], [num, b * d], [a * c, L], [num + 2, L]
    ];
    var o = buildFracOpts(num, L, cands);
    return {
      key: 'frac-add-' + a + '/' + b + '+' + c + '/' + d,
      promptHtml: EQ(FR(a, b) + ' + ' + FR(c, d) + ' = ?'),
      viz: viz, hint: hint,
      opts: o.opts, ans: o.ans,
      expHtml: '분모를 ' + L + '(으)로 통분해요. ' + FR(a, b) + ' = ' + FR(x, L) + ', ' + FR(c, d) + ' = ' + FR(y, L) +
        ' → ' + FR(x, L) + ' + ' + FR(y, L) + ' = ' + FR(num, L) +
        (res.d !== L || num !== res.n ? ' = ' + res.html : '') + '이에요.'
    };
  }

  function fracGrid(rows, cols, filled, labels) {
    var html = '<div class="wq2-fgrid">';
    for (var r = 0; r < rows; r++) {
      var idx = 0;
      html += '<div class="wq2-frow" style="grid-template-columns:repeat(' + cols + ',minmax(0,1fr))">';
      for (var c = 0; c < cols; c++) {
        var on = labels ? (idx < filled) : false;
        html += '<div class="wq2-fcell' + (on ? ' on' : '') + '">' + (on && labels ? labels() : '') + '</div>';
        idx++;
      }
      html += '</div>';
    }
    return html + '</div>';
  }
  function genFracDivUnit() {
    var N = ri(2, 6), d = ri(2, 6), ans = N * d;
    var cellHtml = FR(1, d);
    var viz = fracGrid(N, d, 0, null);
    var hint = fracGrid(N, d, N * d, function () { return cellHtml; }) +
      '<div class="wq2-hintline">' + FR(1, d) + '조각이 ' + d + '개씩 ' + N + '줄 = ' + ans + '번!</div>';
    var o = buildNumOpts(ans, '번', [ans + 1, ans - 1, N + d, ans - N, (N - 1) * d, N * (d + 1), ans + 2, ans - 2, N + d + 1]);
    return {
      key: 'frac-div-' + N + '÷1/' + d,
      promptHtml: EQ(N + ' ÷ ' + FR(1, d) + ' = ?'),
      viz: viz, hint: hint,
      opts: o.opts, ans: o.ans,
      expHtml: N + ' 안에 ' + FR(1, d) + '이 몇 개 있는지 세어요. 한 줄에 ' + d + '개씩 ' + N + '줄이라 ' + d + ' × ' + N + ' = ' + ans + '번! (' + N + ' × ' + d + ' = ' + ans + ')'
    };
  }
  function genFracDivFrac() {
    var b = ri(3, 8), a = ri(2, b - 1), ans = a;
    var cellHtml = FR(1, b);
    var viz = fracGrid(1, b, 0, null);
    var hint = fracGrid(1, b, a, function () { return cellHtml; }) +
      '<div class="wq2-hintline">' + FR(1, b) + '조각이 ' + a + '개 → ' + ans + '번!</div>';
    var o = buildNumOpts(ans, '번', [ans + 1, ans - 1, b, b - a, ans + 2, ans - 2, a + b, b + 1]);
    return {
      key: 'frac-div-' + a + '/' + b + '÷1/' + b,
      promptHtml: EQ(FR(a, b) + ' ÷ ' + FR(1, b) + ' = ?'),
      viz: viz, hint: hint,
      opts: o.opts, ans: o.ans,
      expHtml: FR(a, b) + '(은)는 ' + FR(1, b) + '이 ' + a + '개 모인 것이에요. ' + FR(1, b) + '으로 나누면 몇 개인지 세는 거라 ' + ans + '번이에요.'
    };
  }
  function genFracDiv() {
    return Math.random() < 0.72 ? genFracDivUnit() : genFracDivFrac();
  }

  /* ---------- 영역·유형 ---------- */
  var AREAS = [
    { id: 'mul', label: '× 곱셈', subs: [{ id: 'one', label: '한 자리' }, { id: 'ten', label: '십의 자리' }, { id: 'hundred', label: '백의 자리' }] },
    { id: 'div', label: '÷ 나눗셈', subs: [{ id: 'one', label: '한 자리' }, { id: 'ten', label: '십의 자리' }, { id: 'hundred', label: '백의 자리' }] },
    { id: 'frac', label: '🍕 분수', subs: [{ id: 'pic', label: '그림 보고 분수' }, { id: 'whole', label: '전체 구하기' }, { id: 'part', label: '부분 구하기' }, { id: 'add', label: '통분 덧셈' }, { id: 'div', label: '분수 나눗셈' }] }
  ];
  var DEFAULTS = {
    g2: { mul: 'ten', div: 'one', frac: 'pic' },
    g5: { mul: 'hundred', div: 'hundred', frac: 'div' }
  };
  var GEN = {
    mul: { one: genMulOne, ten: genMulTen, hundred: genMulHundred },
    div: { one: genDivOne, ten: genDivTen, hundred: genDivHundred },
    frac: { pic: genFracPic, whole: genFracWhole, part: genFracPart, add: genFracAdd, div: genFracDiv }
  };
  function make(area, sub) {
    var g = GEN[area] && GEN[area][sub];
    if (!g) return null;
    var q = g();
    q.area = area; q.sub = sub;
    return q;
  }
  window.WQDATA = { AREAS: AREAS, DEFAULTS: DEFAULTS, make: make, GEN: GEN };
})();
