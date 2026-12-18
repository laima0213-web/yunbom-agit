/* ===== 📖 하루 한 어휘 — 하나의 우리말, 여러 개의 한자어 =====
   저장은 독립 잎 경로만 쓴다: k1|k2 / vocab / n{번호}
   기존 기록(스티커·퀴즈·사자성어·영단어·용돈·쿠폰)은 읽지도 쓰지도 않는다. */
(function () {
  'use strict';

  var DATA = window.HANJA_DATA || [];
  var TOTAL = (window.HANJA_DATA || []).length || 30;   /* 30일 코스 */
  var PASS = 3;                                  /* 문맥 퀴즈 4문제 중 3개 이상이면 통과 */
  var PAL = ['#5E9E86', '#54809F', '#7A66B5', '#C97287', '#B08A3E', '#3F9D74', '#C0703F'];
  var HS = { open: false, no: 1, step: 1, qi: 0, picked: -1, right: 0, res: null, order: null };

  function $(s) { return document.querySelector(s); }
  function kid() { return (window.S && S.root && S.who) ? S.root[S.who] : null; }
  function esc2(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad3(n) { n = Number(n) || 0; return (n < 100 ? '0' : '') + (n < 10 ? '0' : '') + n; }
  function note(msg) { if (window.toast) toast(msg); }

  /* ---------- 기록 (읽기만 하고, 저장은 잎 경로로) ---------- */
  function rec(no) {
    var k = kid();
    if (!k || !k.vocab || typeof k.vocab !== 'object') return null;
    var r = k.vocab['n' + no];
    return (r && typeof r === 'object') ? r : null;
  }
  function isDone(no) { return !!rec(no); }
  function doneCount() {
    var n = 0;
    DATA.forEach(function (t) { if (isDone(t.no)) n++; });
    return n;
  }
  function nextNo() {
    for (var i = 0; i < DATA.length; i++) if (!isDone(DATA[i].no)) return DATA[i].no;
    return DATA[0] ? DATA[0].no : 1;
  }
  function topic(no) {
    for (var i = 0; i < DATA.length; i++) if (DATA[i].no === Number(no)) return DATA[i];
    return null;
  }

  /* ---------- 홈 ---------- */
  function renderHome() {
    var body = document.getElementById('hjBody');
    if (!body) return;
    if (!DATA.length) {
      body.innerHTML = '<div class="empty">어휘 데이터를 불러오지 못했어요.<br>잠시 뒤 다시 열어 주세요.</div>';
      return;
    }
    var done = doneCount(), total = TOTAL;
    var nn = nextNo(), nt = topic(nn);
    var pct = total ? Math.round((done / total) * 100) : 0;

    var html = '<div class="hj-head">' +
      '<div><h2>📖 하루 한 어휘</h2>' +
      '<p class="hj-sub">하나의 우리말 → 여러 개의 한자어</p></div>' +
      '<div class="hj-score"><b>' + done + '</b> / ' + total + '</div>' +
      '</div>';

    html += '<div class="hj-hero">' +
      '<div class="hj-htop">' + (done >= total ? '🎉 ' + total + '개 모두 끝냈어요!' : '다음 낱말 · No.' + pad3(nt.no)) + '</div>' +
      '<div class="hj-hverb">' + esc2(nt.verb) + '</div>' +
      '<div class="hj-hline">' + esc2(nt.line) + '</div>' +
      '<div class="hj-hchips">' + nt.words.slice(0, 7).map(function (w) {
        return '<span>' + esc2(w.w) + '</span>';
      }).join('') + '</div>' +
      '<button class="hj-start" data-hj="open" data-no="' + nt.no + '">' +
        (isDone(nt.no) ? '다시 보기 ▶' : '시작하기 ▶') + '</button>' +
      '<div class="hj-bar"><i style="width:' + Math.max(pct, done ? 4 : 0) + '%"></i></div>' +
      '<div class="hj-hfoot">⭐ 퀴즈 4문제 중 3개 이상 맞히면 스티커 1개 · 낱말마다 한 번!</div>' +
      '</div>';

    html += '<div class="hj-sec"><h3>' + total + '일 어휘 로드맵</h3><span>하루 한 낱말씩</span></div>';
    html += '<div class="hj-grid">' + DATA.map(function (t) {
      var d = isDone(t.no);
      return '<button class="hj-tile' + (d ? ' done' : '') + '" data-hj="open" data-no="' + t.no + '">' +
        '<span class="hj-ttop"><span class="hj-tno">No.' + pad3(t.no) + '</span>' +
        '<span class="hj-tico">' + (d ? '🏆' : t.emoji) + '</span></span>' +
        '<span class="hj-tverb">' + esc2(t.verb) + '</span>' +
        '<span class="hj-twords">' + t.words.slice(0, 3).map(function (w) { return esc2(w.w); }).join(' · ') + '</span>' +
        '<span class="hj-tbadge">' + (d ? '완료 · ' + (rec(t.no).right || 4) + '/4' : '도전!') + '</span>' +
        '</button>';
    }).join('') + '</div>';

    body.innerHTML = html;
  }

  /* ---------- 학습 화면 열기/닫기 ---------- */
  function openTopic(no) {
    var t = topic(no);
    if (!t) return;
    HS.no = t.no; HS.step = 1; HS.qi = 0; HS.picked = -1; HS.right = 0; HS.res = null; HS.order = null;
    if (!HS.open) {
      HS.open = true;
      if (window.histPush) histPush('vocab');
    }
    var v = document.getElementById('hjView');
    if (v) { v.classList.add('on'); v.scrollTop = 0; }
    document.body.style.overflow = 'hidden';
    renderLearn();
  }
  function closeLearn(noHist) {
    var v = document.getElementById('hjView');
    if (!v || !HS.open) return;
    HS.open = false;
    v.classList.remove('on');
    document.body.style.overflow = '';
    if (!noHist && window.histDrop) histDrop();
    if (window.S && S.who) renderHome();
  }
  function pop() {
    if (!HS.open) return false;
    if (HS.step > 1 && !HS.res) { HS.step--; HS.qi = 0; HS.picked = -1; renderLearn(); return true; }
    closeLearn(true);
    return true;
  }
  function scrollTop() {
    var v = document.getElementById('hjView');
    if (v) v.scrollTop = 0;
  }

  /* ---------- 학습 화면 ---------- */
  function renderLearn() {
    var box = document.getElementById('hjLearn');
    if (!box) return;
    var t = topic(HS.no);
    if (!t) { closeLearn(true); return; }
    var d = isDone(t.no);

    var html = '<div class="hj-lbar">' +
      '<button class="hj-bk" data-hj="back" aria-label="뒤로">←</button>' +
      '<div><div class="hj-ltitle">No.' + pad3(t.no) + ' ' + esc2(t.verb) + '</div>' +
      '<div class="hj-lsub">' + esc2(t.line) + '</div></div>' +
      '<span class="hj-lcount">' + (d ? '🏆 완료' : t.no + ' / ' + TOTAL) + '</span>' +
      '</div>';

    html += '<div class="hj-steps">' +
      '<button class="' + (HS.step === 1 ? 'on' : '') + '" data-hj="step" data-step="1">① 한눈에</button>' +
      '<button class="' + (HS.step === 2 ? 'on' : '') + '" data-hj="step" data-step="2">② 헷갈리는 말</button>' +
      '<button class="' + (HS.step === 3 ? 'on' : '') + '" data-hj="step" data-step="3">③ 문맥 퀴즈</button>' +
      '</div>';

    if (HS.step === 1) html += step1(t);
    else if (HS.step === 2) html += step2(t);
    else html += step3(t);

    if (!HS.res && HS.step < 3) {
      html += '<div class="hj-lfoot">' +
        (HS.step > 1 ? '<button class="hj-nav back" data-hj="prevstep">◀ 이전</button>' : '<span></span>') +
        '<button class="hj-nav go" data-hj="nextstep">다음 ▶</button>' +
        '</div>';
    }

    box.innerHTML = html;
    scrollTop();
  }

  function step1(t) {
    var html = '<div class="hj-sum">' + esc2(t.sum) + '</div>';
    html += '<div class="hj-wcount">' + t.words.length + '가지 한자어로 바꿔 쓸 수 있어요</div>';
    html += '<div class="hj-wlist">' + t.words.map(function (w, i) {
      var c = PAL[i % PAL.length];
      return '<div class="hj-w" style="--c:' + c + '">' +
        '<div class="hj-wtop"><b>' + esc2(w.w) + '</b>' +
        '<span class="hj-han">' + esc2(w.h) + '</span>' +
        (w.u ? '<span class="hj-u">' + esc2(w.u) + '</span>' : '') + '</div>' +
        '<div class="hj-hu">' + esc2(w.hu) + '</div>' +
        '<div class="hj-t">' + esc2(w.t) + '</div>' +
        '<div class="hj-ex"><span class="hj-b">' + esc2(w.b) + '</span>' +
        '<span class="hj-arr">→</span><b>' + esc2(w.a) + '</b></div>' +
        '</div>';
    }).join('') + '</div>';
    return html;
  }

  function step2(t) {
    var html = '<div class="hj-note">모양도 뜻도 비슷해서 자주 헷갈리는 짝이에요. 쓰이는 곳을 기억하면 헷갈리지 않아요!</div>';
    html += (t.pairs || []).map(function (p) {
      return '<div class="hj-pair">' +
        '<div class="hj-pt"><b>' + esc2(p.a) + '</b><i>vs</i><b>' + esc2(p.b) + '</b></div>' +
        '<div class="hj-pcols">' +
        '<div class="ca"><div class="pw">' + esc2(p.a) + '</div><div class="pk">' + esc2(p.ka) + '</div></div>' +
        '<div class="cb"><div class="pw">' + esc2(p.b) + '</div><div class="pk">' + esc2(p.kb) + '</div></div>' +
        '</div>' +
        '<div class="hj-tip">💡 ' + esc2(p.tip) + '</div>' +
        '</div>';
    }).join('');
    html += '<div class="hj-qready">③ 문맥 퀴즈에서 ' + t.quiz.length + '문제로 확인해요. 3개 이상 맞히면 ⭐ 1개!</div>';
    return html;
  }

  function step3(t) {
    if (!HS.order) {
      HS.order = t.quiz.map(function (q, i) {
        var opts = q.o.map(function (x, j) { return { x: x, ok: j === q.a }; });
        for (var k = opts.length - 1; k > 0; k--) {
          var r = Math.floor(Math.random() * (k + 1));
          var tmp = opts[k]; opts[k] = opts[r]; opts[r] = tmp;
        }
        return { q: q.q, e: q.e, opts: opts, idx: i };
      });
    }
    if (HS.res) return resultHTML(t);

    var q = HS.order[HS.qi];
    if (!q) return '';
    var html = '<div class="hj-qtop"><span>문맥 퀴즈</span><b>' + (HS.qi + 1) + ' / ' + HS.order.length + '</b></div>' +
      '<div class="hj-prog"><i style="width:' + Math.round(((HS.qi + (HS.picked >= 0 ? 1 : 0)) / HS.order.length) * 100) + '%"></i></div>' +
      '<div class="hj-qcard">' +
      '<div class="hj-qtext">' + esc2(q.q) + '</div>' +
      '<div class="hj-opts">' + q.opts.map(function (o, i) {
        var cls = '';
        if (HS.picked >= 0) {
          if (o.ok) cls = ' ok';
          else if (i === HS.picked) cls = ' no';
        }
        return '<button class="hj-opt' + cls + '" data-hj="pick" data-i="' + i + '"' + (HS.picked >= 0 ? ' disabled' : '') + '>' +
          '<span class="n">' + (i + 1) + '</span><span class="t">' + esc2(o.x) + '</span></button>';
      }).join('') + '</div>' +
      (HS.picked >= 0 ? '<div class="hj-fb ' + (q.opts[HS.picked].ok ? 'ok' : 'no') + '">' +
        '<b>' + (q.opts[HS.picked].ok ? '정답이에요! ' : '아쉬워요. ') + '</b>' + esc2(q.e) + '</div>' +
        '<button class="hj-full" data-hj="nextq">' + (HS.qi + 1 < HS.order.length ? '다음 문제' : '결과 보기') + '</button>' : '') +
      '</div>';
    return html;
  }

  function resultHTML(t) {
    var r = HS.res;
    var pass = r.right >= PASS;
    var lines = '<div class="hj-rem">' + r.right + ' / ' + r.total + ' 문제 맞혔어요</div>';
    var msg;
    if (r.sticker) msg = '⭐ 스티커 1개를 받았어요!';
    else if (pass) msg = '이미 스티커를 받은 낱말이에요. 다음 낱말에 도전!';
    else msg = '3개 이상 맞히면 스티커를 받을 수 있어요. 한 번 더!';
    var html = '<div class="hj-result">' +
      '<div class="hj-emo">' + (pass ? '🎉' : '💪') + '</div>' +
      '<h3>' + (pass ? '통과!' : '조금만 더!') + '</h3>' + lines +
      '<div class="hj-rmsg ' + (r.sticker ? 'star' : '') + '">' + msg + '</div>' +
      '<div class="hj-rbtns">' +
      '<button data-hj="again">한 번 더 풀기</button>' +
      '<button class="pri" data-hj="next">' + (t.no < TOTAL ? 'No.' + pad3(t.no + 1) + ' ' + esc2((topic(t.no + 1) || {}).verb || '다음') + ' ▶' : '목록으로') + '</button>' +
      '</div></div>';
    return html;
  }

  /* ---------- 퀴즈 진행 ---------- */
  function pick(i) {
    if (HS.picked >= 0 || !HS.order) return;
    var q = HS.order[HS.qi];
    if (!q) return;
    HS.picked = i;
    if (q.opts[i].ok) HS.right++;
    renderLearn();
  }
  function nextQ(t) {
    HS.qi++;
    HS.picked = -1;
    if (HS.qi >= HS.order.length) finish(t);
    else renderLearn();
  }
  function finish(t) {
    var already = isDone(t.no);
    HS.res = { right: HS.right, total: HS.order.length, sticker: false };
    if (HS.right >= PASS) {
      var upd = {}, now = Date.now();
      upd[S.who + '/vocab/n' + t.no + '/right'] = HS.right;
      upd[S.who + '/vocab/n' + t.no + '/at'] = now;
      if (!already) {
        var k = kid();
        upd[S.who + '/stickers'] = (Number(k.stickers) || 0) + 1;
        upd[S.who + '/earned'] = (Number(k.earned) || 0) + 1;
        /* 별을 실제로 받은 시점 — '오늘 모은 쿠폰' 집계용. 잎 경로에 한 번만 쓰고 재풀이로 덮지 않는다 */
        upd[S.who + '/vocab/n' + t.no + '/rewardAt'] = now;
        HS.res.sticker = true;
      }
      if (window.writeMany) writeMany(upd);
    }
    renderLearn();
  }

  /* ---------- 이벤트 ---------- */
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('#hjView [data-hj], #hjBody [data-hj]') : null;
    if (!el) return;
    var act = el.getAttribute('data-hj');
    var t = topic(HS.no);
    switch (act) {
      case 'open': openTopic(el.getAttribute('data-no')); break;
      case 'back':
        if (HS.step > 1 && !HS.res) { HS.step--; HS.qi = 0; HS.picked = -1; renderLearn(); }
        else closeLearn();
        break;
      case 'step':
        HS.step = Number(el.getAttribute('data-step')) || 1;
        if (HS.step !== 3) { HS.res = null; HS.qi = 0; HS.picked = -1; }
        renderLearn();
        break;
      case 'nextstep': HS.step = Math.min(3, HS.step + 1); if (HS.step !== 3) HS.res = null; renderLearn(); break;
      case 'prevstep': HS.step = Math.max(1, HS.step - 1); renderLearn(); break;
      case 'toquiz': HS.step = 3; HS.res = null; HS.qi = 0; HS.picked = -1; HS.order = null; renderLearn(); break;
      case 'pick': pick(Number(el.getAttribute('data-i'))); break;
      case 'nextq': nextQ(t); break;
      case 'again':
        HS.qi = 0; HS.picked = -1; HS.right = 0; HS.res = null; HS.order = null;
        renderLearn();
        break;
      case 'next': {
        var nn = t.no < TOTAL ? t.no + 1 : 0;
        if (nn) openTopic(nn);
        else { closeLearn(); if (window.go) go('vocab'); }
        break;
      }
    }
  });

  /* ---------- 바깥에서 부르는 것 ---------- */
  window.HANJA = {
    enter: function () { if (HS.open) renderLearn(); else renderHome(); },
    pop: pop,
    open: function (n) { openTopic(n || nextNo()); },
    refreshHome: function () { if (HS.open) renderLearn(); else renderHome(); },
    count: function () { return doneCount(); }
  };
})();
