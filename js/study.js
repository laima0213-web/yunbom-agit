/* ===== 🗺️ 두근두근 퀘스트 — 총정리+새학기 예습 (어휘 → 개념 → 문제) =====
   데이터: js/study-data.js (윤이 k1), js/study-data2.js (봄이 k2)
   저장은 반드시 잎 경로만 쓴다:
     k1|k2/study/done/<단원id>            = { at, lastAt, right, total }
     k1|k2/study/days/<YYYY-MM-DD>/<단원id> = true      (학습 달력)
     k1|k2/study/wrong/<단원id>_<문제번호>  = { u, i, at, mine }  (오답 노트)
     k1|k2/stickers                        = 기존 별에 +3 (단원 첫 완료 때만)
   기존 퀴즈·수학퀴즈·용돈·사자성어·어휘·영단어·배움방 기록은 건드리지 않는다. */
'use strict';
(function () {
  var TERM_KEY = 'agit.study.term.v1';
  var PASS_STAR = 3;   /* 단원 첫 완료 ⭐ 3개 */

  var SUBJ = {
    ko: { n: '국어', ch: '국', c: '#C9647F', l: '#FBE6EC', d: '#9E3F5B' },
    en: { n: '영어', ch: '영', c: '#4C86C6', l: '#E3F0FC', d: '#2E649F' },
    so: { n: '사회', ch: '사', c: '#B98526', l: '#FBEFD5', d: '#8E6316' },
    sci: { n: '과학', ch: '과', c: '#2F9579', l: '#DFF3EC', d: '#1D735D' },
    ma: { n: '수학', ch: '수', c: '#7A66B5', l: '#ECE7FA', d: '#58448F' },
    tong: { n: '통합', ch: '통', c: '#6F9357', l: '#E9F3E1', d: '#4F7339' }
  };
  var ORDER = ['ko', 'en', 'so', 'sci', 'ma', 'tong'];
  var WD = ['일', '월', '화', '수', '목', '금', '토'];

  var SS = {
    kid: null, term: null, subj: null, tab: 'today',
    unit: null, step: 1, quiz: null, result: null, gain: 0,
    cal: null, calSel: null, wrongOpen: null, pushed: false
  };

  /* ---------- 작은 도구 ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function esc2(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function todayStr() { return (window.kstDay ? kstDay() : (function () { var d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); })()); }
  function note(m) { if (window.toast) toast(m); }
  function readTerms() {
    try { return JSON.parse(localStorage.getItem(TERM_KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function storeTerm(kid, term) {
    var all = readTerms(); all[kid] = term;
    try { localStorage.setItem(TERM_KEY, JSON.stringify(all)); } catch (e) { }
  }
  function storeWho(kid) {
    try { localStorage.setItem(window.WHO_KEY || 'agit.who.v1', kid); } catch (e) { }
  }

  /* ---------- 데이터 ---------- */
  function kidData() {
    var who = (window.S && S.who) || 'k1';
    return ((window.STUDY_DATA || {})[who]) || null;
  }
  function termById(d, id) {
    if (!d) return null;
    for (var i = 0; i < d.terms.length; i++) if (d.terms[i].id === id) return d.terms[i];
    return d.terms[0] || null;
  }
  function flat(term) {
    var out = [], i, j;
    if (!term) return out;
    for (i = 0; i < term.groups.length; i++) {
      var g = term.groups[i];
      for (j = 0; j < g.units.length; j++) {
        var u = g.units[j];
        u._term = term.id; u._group = g.g; u._no = j + 1;
        out.push(u);
      }
    }
    return out;
  }
  function findUnit(uid) {
    var d = kidData(); if (!d) return null;
    for (var t = 0; t < d.terms.length; t++) {
      var arr = flat(d.terms[t]);
      for (var i = 0; i < arr.length; i++) if (arr[i].id === uid) return arr[i];
    }
    return null;
  }
  function unitNum(u) {
    /* 같은 과목 안에서의 번호 (그룹별이 아니라 학년 전체에서) */
    var arr = flat(termById(kidData(), u._term)), n = 0;
    for (var i = 0; i < arr.length; i++) { if (arr[i].s === u.s || (arr[i].s === u.s && arr[i].id === u.id)) n++; if (arr[i].id === u.id) return n; }
    return u._no;
  }
  function subjOrder(units) {
    var seen = {}, out = [];
    units.forEach(function (u) { if (!seen[u.s]) { seen[u.s] = 1; out.push(u.s); } });
    out.sort(function (a, b) { return ORDER.indexOf(a) - ORDER.indexOf(b); });
    return out;
  }

  /* ---------- 저장된 기록 (읽기만) ---------- */
  function prog() {
    var k = window.S && S.root && S.who ? S.root[S.who] : null;
    return (k && k.study) || {};
  }
  function doneMap() { return prog().done || {}; }
  function wrongMap() { return prog().wrong || {}; }
  function daysMap() { return prog().days || {}; }
  function isDone(uid) { return !!doneMap()[uid]; }
  function termStats(term) {
    var arr = flat(term), done = doneMap(), dm = 0, by = {};
    arr.forEach(function (u) {
      var ok = !!done[u.id];
      if (ok) dm++;
      if (!by[u.s]) by[u.s] = { t: 0, d: 0 };
      by[u.s].t++; if (ok) by[u.s].d++;
    });
    return { total: arr.length, done: dm, by: by };
  }
  function allStats(d) {
    var t = 0, dm = 0;
    d.terms.forEach(function (tm) { var s = termStats(tm); t += s.total; dm += s.done; });
    return { total: t, done: dm };
  }
  function todayDoneCount() {
    var dm = doneMap(), day = todayStr(), n = 0;
    Object.keys(dm).forEach(function (uid) { var r = dm[uid]; if (r && window.kstYmd && kstYmd(r.at) === day) n++; });
    return n;
  }
  function nextUnit(term, afterUid) {
    var arr = flat(term), done = doneMap(), start = 0, i;
    if (afterUid) {
      for (i = 0; i < arr.length; i++) if (arr[i].id === afterUid) { start = i + 1; break; }
    }
    for (i = start; i < arr.length; i++) if (!done[arr[i].id]) return arr[i];
    for (i = 0; i < start; i++) if (!done[arr[i].id]) return arr[i];   /* 뒤에서부터 한 바퀴 */
    return arr[0] || null;   /* 다 했으면 첫 단원 복습 */
  }

  /* ---------- 오답 정규화 ---------- */
  function normAns(s) {
    return String(s == null ? '' : s).replace(/\s+/g, '').replace(/[.,!?~"'()\[\]{}·]/g, '').toLowerCase();
  }
  function shortOk(q, mine) {
    var a = normAns(mine);
    if (!a) return false;
    var accepts = q[2] || [];
    for (var i = 0; i < accepts.length; i++) if (normAns(accepts[i]) === a) return true;
    return false;
  }
  function qStem(u, i) { return u.q[i][1]; }
  function qText(u, i) {
    /* 문제 카드의 질문 문장 — 다른 문제를 언급할 때용 */
    return qStem(u, i).replace(/\(\s*\)/g, '').trim();
  }

  /* ---------- 초기화·입장 ---------- */
  function sync() {
    var who = (window.S && S.who) || 'k1';
    var d = kidData();
    if (!d) return;
    if (SS.kid !== who) {
      SS.kid = who;
      SS.unit = null; SS.subj = null; SS.tab = 'today'; SS.result = null; SS.quiz = null; SS.wrongOpen = null;
      var saved = readTerms()[who];
      SS.term = saved && d.terms.some(function (t) { return t.id === saved; }) ? saved : d.terms[0].id;
    }
    if (!SS.term || !d.terms.some(function (t) { return t.id === SS.term; })) SS.term = d.terms[0].id;
    if (!SS.term) SS.term = d.terms[0].id;
    if (!SS.cal) SS.cal = todayStr().slice(0, 7);
  }
  function enter() {
    var box = document.getElementById('studyBody');
    if (!box || !window.S || !S.root) return;
    sync();
    render();
  }
  function scrollTop() {
    try { window.scrollTo(0, 0); } catch (e) { }
  }

  /* ---------- 단원 열기/닫기 ---------- */
  function openUnit(uid, step) {
    var u = findUnit(uid); if (!u) return;
    SS.unit = uid; SS.step = step || 1;
    SS.result = null; SS.gain = 0; SS.wrongOpen = null;
    SS.quiz = { ans: [], checked: [], ok: [] };
    for (var i = 0; i < u.q.length; i++) { SS.quiz.ans.push(u.q[i][0] === 'm' ? -1 : ''); SS.quiz.checked.push(false); SS.quiz.ok.push(false); }
    if (!SS.pushed) { SS.pushed = true; if (window.histPush) histPush('study-unit'); }
    render(); scrollTop();
  }
  function closeUnit(noHist) {
    if (!SS.unit) return;
    SS.unit = null; SS.step = 1; SS.quiz = null; SS.result = null; SS.wrongOpen = null;
    if (!noHist && SS.pushed) { SS.pushed = false; if (window.histDrop) histDrop(); }
    else if (noHist) SS.pushed = false;
    render(); scrollTop();
  }
  function pop() {
    if (SS.unit) { closeUnit(true); return true; }
    return false;
  }
  function leave() { /* 화면을 벗어나도 SS 유지 (다시 오면 보던 곳) */ }

  /* ---------- 완료 처리 ---------- */
  function allChecked() {
    if (!SS.quiz) return false;
    for (var i = 0; i < SS.quiz.checked.length; i++) if (!SS.quiz.checked[i]) return false;
    return true;
  }
  function finishUnit(u) {
    var kid = S.who, k = S.root[kid], now = Date.now(), day = todayStr();
    var right = 0;
    SS.quiz.ok.forEach(function (x) { if (x) right++; });
    var prev = (k.study && k.study.done && k.study.done[u.id]) || null;
    var upd = {};
    upd[kid + '/study/done/' + u.id] = { at: (prev && prev.at) ? prev.at : now, lastAt: now, right: right, total: u.q.length };
    var gain = 0;
    if (!prev) {
      upd[kid + '/study/days/' + day + '/' + u.id] = true;
      upd[kid + '/stickers'] = (Number(k.stickers) || 0) + PASS_STAR;
      gain = PASS_STAR;
    }
    SS.gain = gain;
    SS.result = { right: right, total: u.q.length, gain: gain };
    if (window.writeMany) writeMany(upd);
    if (gain) note('🎉 단원 완료! ⭐ ' + gain + '개를 받았어요');
    else note('복습 완료! 이번엔 ' + right + ' / ' + u.q.length + '문제 맞혔어요');
  }
  function checkQ(u, i) {
    if (!SS.quiz || SS.quiz.checked[i]) return;
    var q = u.q[i], ans = SS.quiz.ans[i], ok = false, mine = '';
    if (q[0] === 'm') {
      if (ans < 0) { note('보기를 먼저 골라 주세요'); return; }
      ok = ans === q[3];
      mine = (q[2] || [])[ans] || '';
    } else {
      mine = String(ans || '').trim();
      if (!mine) { note('답을 써 주세요'); return; }
      ok = shortOk(q, mine);
    }
    SS.quiz.checked[i] = true;
    SS.quiz.ok[i] = ok;
    var kid = S.who, key = u.id + '_' + i, upd = {};
    var wk = kid + '/study/wrong/' + key;
    if (ok) {
      if (wrongMap()[key]) upd[wk] = null;
    } else {
      upd[wk] = { u: u.id, i: i, at: Date.now(), mine: String(mine).slice(0, 80) };
    }
    if (Object.keys(upd).length && window.writeMany) writeMany(upd);
    else render();
    if (!ok) note('오답 노트에 담아 뒀어요');
    if (allChecked()) setTimeout(function () { if (SS.unit === u.id) finishUnit(u); }, 120);
  }

  /* ---------- 홈 렌더 ---------- */
  function subjMeta(s) { return SUBJ[s] || { n: s, ch: s, c: '#888', l: '#eee', d: '#555' }; }

  function renderHeader(d) {
    var who = S.who || 'k1';
    var dateTxt = '';
    try {
      var nd = new Date();
      dateTxt = (nd.getMonth() + 1) + '월 ' + nd.getDate() + '일 ' + WD[nd.getDay()] + '요일';
    } catch (e) { dateTxt = ''; }
    var h = '';
    h += '<div class="st-top">' +
      '<button class="st-back" type="button" data-study="back"><i>‹</i> 아지트로</button>' +
      '<div class="st-who" role="tablist" aria-label="아이 선택">' +
        '<button class="st-wbt yun' + (who === 'k1' ? ' on' : '') + '" type="button" data-study="who" data-kid="k1">윤</button>' +
        '<button class="st-wbt bom' + (who === 'k2' ? ' on' : '') + '" type="button" data-study="who" data-kid="k2">봄</button>' +
      '</div></div>';
    h += '<div class="st-hero">' +
      '<div class="st-date">' + esc2(dateTxt) + ' · 겨울방학 예습 노트</div>' +
      '<h1>🗺️ 두근두근 퀘스트</h1>' +
      '<p class="st-subttl">10분 컷 예습·복습!</p>' +
      '<p class="st-cur">' + esc2(d.curriculum || '2022 개정 교육과정') + '</p>' +
      '</div>';
    return h;
  }

  function renderHome(d) {
    var term = termById(d, SS.term);
    var stats = termStats(term), all = allStats(d);
    var arr = flat(term);
    var subs = subjOrder(arr);
    var pct = all.total ? Math.round((all.done / all.total) * 100) : 0;
    var nu = nextUnit(term);
    var nuDone = nu && isDone(nu.id);
    var h = '';

    /* 총정리 / 새학기 예습 전환 */
    h += '<div class="st-terms" role="tablist" aria-label="학기 선택">';
    d.terms.forEach(function (t) {
      var s = termStats(t), on = t.id === term.id;
      h += '<button class="st-term' + (on ? ' on' : '') + '" type="button" role="tab" aria-selected="' + on + '" data-study="term" data-term="' + esc2(t.id) + '">' +
        '<b>' + esc2(t.tab || t.label) + '</b><span>' + s.done + ' / ' + s.total + '단원 완료</span></button>';
    });
    h += '</div>';

    /* 오늘의 공부 · 하루 한 단원 */
    if (nu) {
      var nuNo = unitNum(nu), sm = subjMeta(nu.s);
      h += '<div class="st-today">' +
        '<div class="st-th"><i></i> 오늘의 공부 · 하루 한 단원</div>' +
        '<div class="st-trow">' +
          '<div class="st-tinfo">' +
            '<div class="st-tmeta">' + esc2(nu._group) + ' · ' + esc2(sm.n) + ' · ' + nuNo + '번 단원</div>' +
            '<div class="st-ttitle">' + esc2(nu.t) + '</div>' +
          '</div>' +
          '<button class="st-go" type="button" data-study="today">' + (nuDone ? '복습하기' : '이어서 공부하기') + '</button>' +
        '</div>' +
        '<div class="st-tsub">어휘 → 개념 → 문제, 약 10분이면 끝나요' + (termStats(term).total === termStats(term).done ? ' · 🎉 이 학기 모두 완료!' : '') + '</div>' +
        '</div>';
    }

    /* 전체 진도율 */
    h += '<div class="st-prog">' +
      '<span class="st-pl">전체 <b>' + all.done + '/' + all.total + '</b></span>' +
      '<span class="st-bar"><i style="width:' + pct + '%"></i></span>' +
      '<span class="st-pp">' + pct + '%</span></div>';

    /* 과목별 카드 */
    h += '<div class="st-subs' + (subs.length <= 3 ? ' few' : '') + '" role="tablist" aria-label="과목">';
    subs.forEach(function (sid) {
      var m = subjMeta(sid), b = stats.by[sid] || { t: 0, d: 0 };
      var on = SS.subj === sid;
      h += '<button class="st-sub' + (on ? ' on' : '') + '" type="button" style="--sc:' + m.c + ';--sl:' + m.l + ';--sd:' + m.d + '" data-study="subj" data-subj="' + sid + '" aria-pressed="' + on + '">' +
        '<span class="st-ch">' + esc2(m.ch) + '</span>' +
        '<b>' + esc2(m.n) + '</b>' +
        '<span class="st-cnt">' + b.d + '/' + b.t + '</span></button>';
    });
    h += '</div>';

    /* 단원 목록 */
    var shownTotal = 0;
    term.groups.forEach(function (g) {
      var list = g.units.filter(function (u) { return !SS.subj || u.s === SS.subj; });
      if (!list.length) return;
      var doneN = 0; list.forEach(function (u) { if (isDone(u.id)) doneN++; });
      shownTotal += list.length;
      h += '<div class="st-ghead"><b>' + esc2(g.g) + '</b><span>' + doneN + '/' + list.length + '</span></div>';
      list.forEach(function (u) {
        var sm = subjMeta(u.s), ok = isDone(u.id);
        var n = 0;
        for (var k = 0; k < g.units.length; k++) { if (g.units[k].s === u.s) n++; if (g.units[k].id === u.id) break; }
        h += '<button class="st-unit' + (ok ? ' done' : '') + '" type="button" data-study="unit" data-uid="' + esc2(u.id) + '">' +
          '<span class="st-no" style="background:' + sm.l + ';color:' + sm.d + '">' + n + '</span>' +
          '<span class="st-ut"><b>' + esc2(u.t) + '</b><small>' + esc2(u.tag || '') + '</small></span>' +
          '<span class="st-ust">' + (ok ? '✓' : '›') + '</span></button>';
      });
    });
    if (!shownTotal) h += '<div class="st-empty">이 과목 단원이 없어요</div>';

    return h;
  }

  /* ---------- 오답 노트 ---------- */
  function renderWrong() {
    var wm = wrongMap(), keys = Object.keys(wm);
    keys.sort(function (a, b) { return (wm[b].at || 0) - (wm[a].at || 0); });
    var h = '<div class="st-phead"><h2>오답 노트</h2><span>' + keys.length + '문제</span></div>';
    if (!keys.length) {
      h += '<div class="st-empty big"><span>📝</span>아직 오답이 없어요!<br>문제를 풀다 틀린 문제는 여기에 모여요.<br>다시 풀어서 맞히면 오답에서 사라져요.</div>';
      return h;
    }
    h += '<p class="st-wh">틀린 문제를 눌러 정답·해설을 보고, 다시 풀어서 맞히면 오답에서 빠져요.</p>';
    keys.forEach(function (key) {
      var rec = wm[key]; if (!rec || !rec.u) return;
      var u = findUnit(rec.u); if (!u) return;
      var q = u.q[rec.i]; if (!q) return;
      var sm = subjMeta(u.s), open = SS.wrongOpen === key;
      var ansTxt = q[0] === 'm' ? ((q[2] || [])[q[3]] || '') : ((q[2] || [])[0] || '');
      h += '<div class="st-witem' + (open ? ' open' : '') + '">' +
        '<button class="st-wbtn" type="button" data-study="wrong-open" data-key="' + esc2(key) + '">' +
          '<span class="st-wsub" style="background:' + sm.l + ';color:' + sm.d + '">' + esc2(sm.n) + '</span>' +
          '<span class="st-wmid"><b>' + esc2(u.t) + '</b><small>' + esc2(q[1]) + '</small></span>' +
          '<span class="st-wchev">' + (open ? '▾' : '›') + '</span>' +
        '</button>';
      if (open) {
        h += '<div class="st-wdet">' +
          '<div class="st-wwrong"><span>내 답</span>' + esc2(rec.mine || '—') + '</div>' +
          '<div class="st-wright"><span>정답</span>' + esc2(ansTxt) + '</div>' +
          '<div class="st-wexp">' + esc2(q[0] === 'm' ? q[4] : q[4]) + '</div>' +
          '<div class="st-wacts">' +
            '<button class="st-mini pri" type="button" data-study="wrong-retry" data-uid="' + esc2(u.id) + '">다시 풀기 →</button>' +
            '<button class="st-mini ghost" type="button" data-study="wrong-del" data-key="' + esc2(key) + '">이해했어요 · 빼기</button>' +
          '</div></div>';
      }
      h += '</div>';
    });
    return h;
  }

  /* ---------- 학습 달력 ---------- */
  function renderCal() {
    var days = daysMap(), month = SS.cal || todayStr().slice(0, 7);
    var p = month.split('-'), y = Number(p[0]), m = Number(p[1]);
    var first = new Date(y, m - 1, 1), last = new Date(y, m, 0);
    var startDow = first.getDay(), total = last.getDate();
    var todayS = todayStr();
    var studiedDays = 0, studiedUnits = 0;
    var h = '<div class="st-phead"><h2>학습 달력</h2><span>하루 한 단원!</span></div>';
    h += '<div class="st-calnav">' +
      '<button type="button" data-study="cal-prev" aria-label="이전 달">‹</button>' +
      '<b>' + y + '년 ' + m + '월</b>' +
      '<button type="button" data-study="cal-next" aria-label="다음 달">›</button></div>';
    h += '<div class="st-cal">';
    WD.forEach(function (w, i) { h += '<span class="st-cwd' + (i === 0 ? ' sun' : (i === 6 ? ' sat' : '')) + '">' + w + '</span>'; });
    for (var b = 0; b < startDow; b++) h += '<span class="st-cday blank"></span>';
    for (var d = 1; d <= total; d++) {
      var ds = y + '-' + pad2(m) + '-' + pad2(d);
      var rec = days[ds] || null, cnt = rec ? Object.keys(rec).length : 0;
      if (cnt) { studiedDays++; studiedUnits += cnt; }
      var cls = 'st-cday' + (cnt ? ' has' : '') + (ds === todayS ? ' tod' : '') + (SS.calSel === ds ? ' sel' : '') + ((startDow + d - 1) % 7 === 0 ? ' sun' : ((startDow + d - 1) % 7 === 6 ? ' sat' : ''));
      if (cnt) {
        h += '<button class="' + cls + '" type="button" data-study="cal-day" data-date="' + ds + '"><b>' + d + '</b><i>' + cnt + '</i></button>';
      } else {
        h += '<span class="' + cls + '"><b>' + d + '</b></span>';
      }
    }
    h += '</div>';
    h += '<div class="st-calsum">이번 달 <b>' + studiedDays + '일</b> 공부 · <b>' + studiedUnits + '단원</b> 완료</div>';

    /* 선택한 날 공부한 단원 */
    var sel = SS.calSel;
    if (!sel) {
      if (studiedDays) {
        for (var dd = total; dd >= 1; dd--) {
          var cand = y + '-' + pad2(m) + '-' + pad2(dd);
          if (days[cand] && Object.keys(days[cand]).length) { sel = cand; break; }
        }
      }
    }
    if (sel && days[sel]) {
      var sp = sel.split('-');
      h += '<div class="st-calday"><div class="st-caldayh">' + Number(sp[1]) + '월 ' + Number(sp[2]) + '일 (' + WD[new Date(Number(sp[0]), Number(sp[1]) - 1, Number(sp[2])).getDay()] + ') 공부 기록</div>';
      Object.keys(days[sel]).forEach(function (uid) {
        var u = findUnit(uid); if (!u) return;
        var sm = subjMeta(u.s);
        h += '<button class="st-unit done" type="button" data-study="unit" data-uid="' + esc2(uid) + '">' +
          '<span class="st-no" style="background:' + sm.l + ';color:' + sm.d + '">' + esc2(sm.ch) + '</span>' +
          '<span class="st-ut"><b>' + esc2(u.t) + '</b><small>' + esc2(u._group) + ' · ' + esc2(sm.n) + '</small></span>' +
          '<span class="st-ust">✓</span></button>';
      });
      h += '</div>';
    } else {
      h += '<div class="st-empty">공부한 날이 아직 없어요.<br>하루 한 단원, 어휘 → 개념 → 문제로 시작해 보세요!</div>';
    }
    return h;
  }

  /* ---------- 단원 내부 렌더 ---------- */
  function renderUnit(u) {
    var sm = subjMeta(u.s), done = isDone(u.id);
    var h = '';
    h += '<div class="st-utop">' +
      '<button class="st-back" type="button" data-study="close"><i>‹</i> 목록</button>' +
      '<span class="st-donebadge' + (done ? ' on' : '') + '">' + (done ? '✓ 공부 완료' : '공부 완료') + '</span>' +
      '</div>';

    var tm = termById(kidData(), u._term), n = 0, grp = null;
    if (tm) tm.groups.forEach(function (gg) { if (gg.g === u._group) grp = gg; });
    var arrAll = grp ? grp.units : flat(tm);
    for (var k = 0; k < arrAll.length; k++) { if (arrAll[k].s === u.s) n++; if (arrAll[k].id === u.id) break; }
    h += '<div class="st-uchips"><span>' + esc2(u._group) + '</span><span style="background:' + sm.l + ';color:' + sm.d + '">' + esc2(sm.n) + '</span><span>' + n + '번 단원</span></div>';
    h += '<h1 class="st-utitle">' + esc2(u.t) + '</h1>';
    h += '<p class="st-utag">' + esc2(u.tag || '') + '</p>';

    var steps = ['어휘 정리', '개념 총정리', '문제 풀이'];
    h += '<div class="st-steps" role="tablist" aria-label="학습 단계">';
    for (var i = 0; i < 3; i++) {
      var sn = i + 1, on = SS.step === sn;
      var cleared = sn < SS.step || (sn === 1 && SS.step > 1) || (sn === 2 && SS.step > 2);
      if (sn === 1 && SS.step > 1) cleared = true; else if (sn === 1) cleared = false;
      h += '<button class="st-step' + (on ? ' on' : '') + (cleared ? ' cl' : '') + '" type="button" role="tab" aria-selected="' + on + '" data-study="step" data-step="' + sn + '">' +
        '<span class="st-snum">' + (cleared && !on ? '✓' : sn) + '</span>' + steps[i] + '</button>';
    }
    h += '</div>';

    if (SS.step === 1) h += renderVocab(u);
    else if (SS.step === 2) h += renderConcept(u);
    else h += renderQuiz(u);
    return h;
  }

  function renderVocab(u) {
    var h = '<div class="st-vlist">';
    u.v.forEach(function (v, i) {
      h += '<div class="st-vcard">' +
        '<div class="st-vtop"><span class="st-vn">' + pad2(i + 1) + '</span><b>' + esc2(v[0]) + '</b></div>' +
        '<div class="st-vmean">' + esc2(v[1]) + '</div>' +
        '<div class="st-vex"><span>예문</span>' + esc2(v[2]) + '</div>' +
        '</div>';
    });
    h += '</div>';
    h += '<div class="st-navbtns"><button class="st-next" type="button" data-study="step" data-step="2">다음 · 개념 총정리 →</button></div>';
    return h;
  }

  function renderConcept(u) {
    var h = '';
    h += '<div class="st-summary"><span class="st-sumtag">한 줄 정리</span><p>' + esc2(u.sum) + '</p></div>';
    h += '<div class="st-points">';
    u.p.forEach(function (p, i) {
      h += '<div class="st-pcard">' +
        '<div class="st-phead2"><span class="st-pnum">' + pad2(i + 1) + '</span><b>' + esc2(p[0]) + '</b></div>' +
        '<div class="st-pbody">' + esc2(p[1]) + '</div>' +
        '</div>';
    });
    h += '</div>';
    if (u.vis && u.vis.h) {
      h += '<div class="st-vis"><div class="st-visbox">' + u.vis.h + '</div>' + (u.vis.c ? '<div class="st-viscap">' + esc2(u.vis.c) + '</div>' : '') + '</div>';
    }
    h += '<div class="st-navbtns two"><button class="st-prev" type="button" data-study="step" data-step="1">← 어휘 다시 보기</button>' +
      '<button class="st-next" type="button" data-study="step" data-step="3">개념 다 봤어요 · 문제 풀기 →</button></div>';
    return h;
  }

  function renderQuiz(u) {
    var qz = SS.quiz, h = '';
    if (!qz) return '';
    var rightN = 0, chk = 0;
    qz.ok.forEach(function (x, i) { if (qz.checked[i]) { chk++; if (x) rightN++; } });
    h += '<div class="st-qmeta">문제 <b>' + u.q.length + '개</b> · 맞힌 문제 <b>' + rightN + '/' + u.q.length + '</b></div>';

    if (SS.result) {
      var r = SS.result;
      h += '<div class="st-result"><div class="st-rico">' + (r.gain ? '🎉' : '💪') + '</div>' +
        '<b>' + r.right + ' / ' + r.total + '문제 맞혔어요!</b>' +
        '<p>' + (r.gain ? '단원을 완료했어요 · ⭐ ' + r.gain + '개를 받았어요!' : '이미 완료한 단원이에요 · 오답은 오답 노트에서 다시 풀 수 있어요') + '</p>' +
        '<div class="st-rbtns"><button class="st-prev" type="button" data-study="close">목록으로</button>' +
        '<button class="st-next" type="button" data-study="next" data-uid="' + esc2(u.id) + '">다음 단원 →</button></div></div>';
    }

    u.q.forEach(function (q, qi) {
      var checked = qz.checked[qi], ok = qz.ok[qi], ans = qz.ans[qi];
      var isM = q[0] === 'm';
      h += '<div class="st-qcard' + (checked ? (ok ? ' ok' : ' no') : '') + '">' +
        '<div class="st-qtop"><span class="st-qn">' + (qi + 1) + '</span><span class="st-qtype' + (isM ? '' : ' short') + '">' + (isM ? '객관식 4지선다' : '직접 쓰기') + '</span></div>' +
        '<div class="st-qtext">' + esc2(q[1]) + '</div>';
      if (isM) {
        h += '<div class="st-opts">';
        (q[2] || []).forEach(function (o, oi) {
          var cls = '';
          if (checked) { if (oi === q[3]) cls = ' ok'; else if (oi === ans) cls = ' no'; }
          else if (oi === ans) cls = ' pick';
          h += '<button class="st-opt' + cls + '" type="button" data-study="pick" data-q="' + qi + '" data-o="' + oi + '"' + (checked ? ' disabled' : '') + '>' +
            '<span class="st-onum">' + ['①', '②', '③', '④'][oi] + '</span><span>' + esc2(o) + '</span></button>';
        });
        h += '</div>';
      } else {
        h += '<div class="st-shortrow">' +
          '<input class="st-short' + (checked ? (ok ? ' ok' : ' no') : '') + '" type="text" id="stIn' + qi + '" data-st-in="' + qi + '" value="' + esc2(ans) + '" placeholder="' + esc2(q[3] || '답을 써 보세요') + '" autocomplete="off" spellcheck="false"' + (checked ? ' disabled' : '') + '>' +
          (checked ? '' : '<button class="st-check" type="button" data-study="check" data-q="' + qi + '">정답 확인</button>') +
          '</div>';
      }
      if (isM && !checked) h += '<button class="st-check wide" type="button" data-study="check" data-q="' + qi + '">정답 확인</button>';
      if (checked) {
        h += '<div class="st-qexp ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? '정답이에요!' : '아쉬워요 · 정답: ' + esc2(isM ? ((q[2] || [])[q[3]] || '') : ((q[2] || [])[0] || ''))) + '</b>' +
          '<span>' + esc2(q[4] || '') + '</span></div>';
      }
      h += '</div>';
    });

    h += '<div class="st-navbtns"><button class="st-prev" type="button" data-study="step" data-step="2">← 개념 다시 보기</button></div>';
    return h;
  }

  /* ---------- 하단 서브탭 ---------- */
  function renderSubtabs() {
    var wc = Object.keys(wrongMap()).length;
    var t = SS.tab;
    return '<div class="st-subtabs" role="tablist" aria-label="퀘스트 메뉴">' +
      '<button class="' + (t === 'today' ? 'on' : '') + '" type="button" data-study="tab" data-tab="today"><span>🗺️</span>오늘 공부</button>' +
      '<button class="' + (t === 'wrong' ? 'on' : '') + '" type="button" data-study="tab" data-tab="wrong"><span>📝</span>오답 노트' + (wc ? '<i>' + wc + '</i>' : '') + '</button>' +
      '<button class="' + (t === 'cal' ? 'on' : '') + '" type="button" data-study="tab" data-tab="cal"><span>🗓️</span>학습 달력</button>' +
      '</div>';
  }

  /* ---------- 전체 그리기 ---------- */
  function render() {
    var box = document.getElementById('studyBody');
    if (!box) return;
    var d = kidData();
    if (!d) { box.innerHTML = '<div class="st-empty">준비 중이에요</div>'; return; }
    var who = S.who || 'k1';
    box.className = 'st-root ' + (who === 'k2' ? 'k2' : 'k1');
    var h = '<div class="st-wrap">';
    if (SS.unit) {
      var u = findUnit(SS.unit);
      if (!u) { SS.unit = null; }
      else { h += renderUnit(u); h += '</div>'; box.innerHTML = h; return; }
    }
    h += renderHeader(d);
    if (SS.tab === 'wrong') h += renderWrong();
    else if (SS.tab === 'cal') h += renderCal();
    else h += renderHome(d);
    h += '</div>';
    h += renderSubtabs();
    box.innerHTML = h;
  }

  /* ---------- 클릭 ---------- */
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-study]') : null;
    if (!el) return;
    var a = el.getAttribute('data-study');
    if (a === 'back') { if (window.go) go('map'); return; }
    if (a === 'who') {
      var k = el.getAttribute('data-kid');
      if (!window.KIDS || !KIDS[k] || k === S.who) return;
      S.who = k; storeWho(k);
      SS.kid = null; SS.unit = null; SS.result = null; SS.quiz = null; SS.subj = null; SS.tab = 'today'; SS.wrongOpen = null;
      enter();
      note(KIDS[k].name + '이 퀘스트로 바꿨어요');
      return;
    }
    if (a === 'tab') { SS.tab = el.getAttribute('data-tab'); SS.wrongOpen = null; render(); scrollTop(); return; }
    if (a === 'term') {
      SS.term = el.getAttribute('data-term'); SS.subj = null; storeTerm(S.who || 'k1', SS.term); render(); return;
    }
    if (a === 'subj') {
      var s = el.getAttribute('data-subj');
      SS.subj = (SS.subj === s) ? null : s; render(); return;
    }
    if (a === 'unit') { openUnit(el.getAttribute('data-uid'), 1); return; }
    if (a === 'today') {
      var d = kidData(), term = termById(d, SS.term), nu = nextUnit(term);
      if (nu) openUnit(nu.id, 1);
      return;
    }
    if (a === 'close') { closeUnit(); return; }
    if (a === 'next') {
      var cur = el.getAttribute('data-uid'), d2 = kidData();
      var u0 = findUnit(cur);
      var t2 = u0 ? termById(d2, u0._term) : termById(d2, SS.term);
      var nxt = nextUnit(t2, cur);
      if (nxt) { openUnit(nxt.id, 1); }
      return;
    }
    if (a === 'step') {
      var st = Number(el.getAttribute('data-step')) || 1;
      var uu = SS.unit ? findUnit(SS.unit) : null;
      if (uu && SS.quiz) {
        for (var i = 0; i < SS.quiz.checked.length; i++) {
          if (!SS.quiz.checked[i]) { /* 아직 안 푼 문제가 있으면 앞 단계로 OK */ }
        }
      }
      SS.step = st; render(); scrollTop(); return;
    }
    if (a === 'pick') {
      var u1 = findUnit(SS.unit); if (!u1) return;
      var qi = Number(el.getAttribute('data-q')), oi = Number(el.getAttribute('data-o'));
      if (SS.quiz.checked[qi]) return;
      SS.quiz.ans[qi] = oi; render(); return;
    }
    if (a === 'check') {
      var u2 = findUnit(SS.unit); if (!u2) return;
      checkQ(u2, Number(el.getAttribute('data-q'))); return;
    }
    if (a === 'wrong-open') { var key = el.getAttribute('data-key'); SS.wrongOpen = (SS.wrongOpen === key) ? null : key; render(); return; }
    if (a === 'wrong-del') {
      var key2 = el.getAttribute('data-key');
      if (window.write) write(S.who + '/study/wrong/' + key2, null);
      SS.wrongOpen = null; note('오답 노트에서 뺐어요'); render(); return;
    }
    if (a === 'wrong-retry') { openUnit(el.getAttribute('data-uid'), 3); return; }
    if (a === 'cal-prev') { SS.cal = (window.shiftMonth ? shiftMonth(SS.cal, -1) : SS.cal); SS.calSel = null; render(); return; }
    if (a === 'cal-next') { SS.cal = (window.shiftMonth ? shiftMonth(SS.cal, 1) : SS.cal); SS.calSel = null; render(); return; }
    if (a === 'cal-day') { SS.calSel = el.getAttribute('data-date'); render(); return; }
  });

  /* ---------- 직접 쓰기 입력 ---------- */
  document.addEventListener('input', function (ev) {
    var t = ev.target;
    if (!t || !t.getAttribute) return;
    var qi = t.getAttribute('data-st-in');
    if (qi == null || !SS.quiz) return;
    SS.quiz.ans[Number(qi)] = t.value;
  });

  window.STUDY = {
    enter: enter, render: render, pop: pop, leave: leave,
    /* 테스트용 */
    state: function () { return { kid: SS.kid, term: SS.term, subj: SS.subj, tab: SS.tab, unit: SS.unit, step: SS.step }; },
    _SS: SS
  };
})();
