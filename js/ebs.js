/* ===== 📺 배움방 — EBS 무료 강좌 모아보기 (아이별 강좌 목록) =====
   시안(work/agit-ebs-mockup.png) 그대로, 제목만 📺 배움방으로 확정.
   아이별 강좌: 윤(k1) 6개 — hist·math6·world·hanja·samguk·ebsmath6 (tong3·math3·ebsmath3 제외)
              봄(k2) 7개 — hist·tong3·math3·world·hanja·samguk·ebsmath3 (math6·ebsmath6 제외)
   저장은 잎 경로만 쓴다: k1|k2/ebs/<courseKey>/<epId> = true  (해제하면 null → DELETE)
   기존 listening·용돈·퀴즈·사자성어·어휘·영단어·수학퀴즈·쿠폰 기록은 건드리지 않는다. */
'use strict';
(function () {
  var PAGE = 10;
  var ST = { k1: { c: null, p: 0 }, k2: { c: null, p: 0 } };   /* 아이별 고른 강좌·페이지 */
  /* 아이별로 보여 줄 강좌 키 (표시 순서도 이 순서 그대로) */
  var KID_COURSES = {
    k1: ['hist', 'math6', 'world', 'hanja', 'samguk', 'ebsmath6'],
    k2: ['hist', 'tong3', 'math3', 'world', 'hanja', 'samguk', 'ebsmath3']
  };
  /* 다른 아이 목록에 없는 강좌를 보다가 윤↔봄을 전환하면: 짝이 되는 EBSMath 강좌 → 없으면 첫 강좌(hist) */
  var SWITCH_PAIR = { ebsmath6: 'ebsmath3', ebsmath3: 'ebsmath6' };

  function allCourses() { return (window.EBS_DATA && EBS_DATA.courses) || []; }
  function kidOf(kid) { return kid === 'k2' ? 'k2' : 'k1'; }
  /* kid를 주면 그 아이의 강좌 목록만, 안 주면 전체(9종) 데이터 */
  function courses(kid) {
    var all = allCourses(), i, j, out = [];
    if (!kid) return all;
    var keys = KID_COURSES[kidOf(kid)];
    for (i = 0; i < keys.length; i++) {
      for (j = 0; j < all.length; j++) if (all[j].key === keys[i]) { out.push(all[j]); break; }
    }
    return out;
  }
  function courseByKey(key) {
    var list = allCourses(), i;
    for (i = 0; i < list.length; i++) if (list[i].key === key) return list[i];
    return null;
  }
  function selCourse(kid) {
    kid = kidOf(kid);
    var st = ST[kid] || (ST[kid] = { c: null, p: 0 });
    var list = courses(kid), c = null, i;
    if (!list.length) return null;
    for (i = 0; i < list.length; i++) if (list[i].key === st.c) { c = list[i]; break; }
    if (!c) { c = list[0]; st.c = c.key; st.p = 0; }   /* 이 아이 목록에 없으면 첫 강좌(hist)로 */
    return c;
  }

  /* ---------- 저장된 기록 읽기 (k1|k2/ebs 잎 경로만) ---------- */
  function mapOf(kid, key) {
    var k = window.S && S.root && S.root[kid];
    var b = k && k.ebs && k.ebs[key];
    return (b && typeof b === 'object') ? b : {};
  }
  function doneCount(kid, c) {
    var m = mapOf(kid, c.key), n = 0, i;
    for (i = 0; i < c.eps.length; i++) if (m[c.eps[i].id]) n++;
    return n;
  }
  function totalDone(kid) {
    kid = kidOf(kid);
    var list = courses(kid), n = 0, i;   /* 그 아이의 강좌 목록 기준으로만 집계 */
    for (i = 0; i < list.length; i++) n += doneCount(kid, list[i]);
    return n;
  }

  /* ---------- 완료 체크 토글 (잎 경로만) ---------- */
  function toggle(kid, ckey, epId) {
    var c = courseByKey(ckey);
    if (!c) return;
    var ep = null, i;
    for (i = 0; i < c.eps.length; i++) if (c.eps[i].id === epId) { ep = c.eps[i]; break; }
    if (!ep) return;
    var was = !!mapOf(kid, ckey)[epId];
    var m = {};
    m[kid + '/ebs/' + ckey + '/' + epId] = was ? null : true;
    if (window.writeMany) writeMany(m);
    if (window.toast) toast(was ? ('↩ ' + ep.n + '강 완료를 풀었어요') : ('✓ ' + ep.n + '강 완료! ' + ep.t));
  }

  function switchKid(kid) {
    if (!window.KIDS || !KIDS[kid] || kid === S.who) return;
    /* 지금 보던 강좌 키 — 전환된 아이 목록에 있으면 그대로, 없으면 첫 강좌(hist)로 */
    var cur = null, cc = selCourse(S.who);
    if (cc) cur = cc.key;
    S.who = kid;
    try { localStorage.setItem(window.WHO_KEY || 'agit.who.v1', kid); } catch (e) { }
    var list = courses(kid), pick = null, i;
    for (i = 0; i < list.length; i++) if (list[i].key === cur) { pick = list[i]; break; }
    if (!pick && cur && SWITCH_PAIR[cur]) {
      for (i = 0; i < list.length; i++) if (list[i].key === SWITCH_PAIR[cur]) { pick = list[i]; break; }
    }
    if (!pick) pick = list[0] || null;
    ST[kid] = { c: pick ? pick.key : null, p: 0 };
    enter();
  }
  function setCourse(key) {
    var kid = kidOf(S.who || 'k1');
    var list = courses(kid), c = null, i;
    for (i = 0; i < list.length; i++) if (list[i].key === key) { c = list[i]; break; }
    if (!c) return;   /* 이 아이 목록에 없는 강좌는 고를 수 없다 */
    var st = ST[kid] || (ST[kid] = { c: null, p: 0 });
    st.c = key; st.p = 0;
    enter();
  }
  function setPage(kid, p) {
    var c = selCourse(kid);
    if (!c) return;
    var pages = Math.max(1, Math.ceil(c.eps.length / PAGE));
    var st = ST[kid] || (ST[kid] = { c: c.key, p: 0 });
    st.p = Math.max(0, Math.min(pages - 1, p));
    enter();
  }

  /* ---------- 그리기 ---------- */
  function enter() {
    var box = document.getElementById('ebBody');
    if (!box || !window.S || !S.root) return;
    var kid = kidOf(S.who || 'k1');
    var list = courses(kid);   /* 이 아이의 강좌만 (윤 5 · 봄 6) */
    if (!list.length) { box.innerHTML = ''; return; }
    var c = selCourse(kid);
    var st = ST[kid];
    var m = mapOf(kid, c.key);
    var done = doneCount(kid, c);
    var total = c.count || c.eps.length;
    var pages = Math.max(1, Math.ceil(c.eps.length / PAGE));
    if (st.p < 0) st.p = 0;
    if (st.p > pages - 1) st.p = pages - 1;
    var from = st.p * PAGE;
    var to = Math.min(c.eps.length, from + PAGE);
    var pct = total ? Math.round((done / total) * 100) : 0;
    var isPri = c.kind === 'pri';
    var isEmath = c.kind === 'emath';   /* EBSMath — 로그인 없이 바로 보기 */
    var i;

    var h = '';
    h += '<div class="eb-wrap">';

    /* 상단: 아지트로 · 윤/봄 전환 */
    h += '<div class="eb-toprow">' +
      '<button class="eb-back" type="button" data-eb="back" aria-label="아지트로"><i>‹</i> 아지트로</button>' +
      '<div class="eb-who" role="tablist" aria-label="아이 선택">' +
        '<button class="eb-wbt yun' + (kid === 'k1' ? ' on' : '') + '" type="button" data-eb="who" data-kid="k1" role="tab" aria-selected="' + (kid === 'k1') + '">윤</button>' +
        '<button class="eb-wbt bom' + (kid === 'k2' ? ' on' : '') + '" type="button" data-eb="who" data-kid="k2" role="tab" aria-selected="' + (kid === 'k2') + '">봄</button>' +
      '</div></div>';

    /* 타이틀 */
    h += '<div class="eb-titlerow"><h1>📺 배움방</h1><span class="eb-titletag">무료 강좌</span></div>';
    h += '<p class="eb-sub">EBS 무료 강좌를 한 번에 모았어요</p>';

    /* 📌 방학콕 입구 (2027-01-02 · 방학 때 이건 꼭 하자!) — 기존 방학콕 화면(BHKK)을 그대로 연다 */
    h += '<button class="eb-bkcard" type="button" data-eb="bhk" aria-label="방학콕 열기 — 방학 때 이건 꼭 하자">' +
      '<span class="eb-bk-ic" aria-hidden="true">📌</span>' +
      '<span class="eb-bk-mid"><b>방학콕 · 방학 때 이건 꼭 하자!</b><span>목표 비중 · 방학 추천 루틴</span></span>' +
      '<span class="eb-bk-go">열기 ›</span></button>';

    /* 강좌 선택 칩 (2열 그리드 · 홀수면 마지막 칩 전체 폭: 윤 6개 = 2×3, 봄 7개 = 2×3 + 1 전체 폭) */
    h += '<div class="eb-chips" role="tablist" aria-label="강좌 선택">';
    for (i = 0; i < list.length; i++) {
      var cc = list[i];
      var on = cc.key === c.key;
      var wide = (i === list.length - 1 && list.length % 2 === 1);
      if (wide) {
        h += '<button class="eb-chip wide' + (on ? ' on' : '') + '" type="button" role="tab" data-eb="course" data-key="' + esc(cc.key) + '" aria-selected="' + on + '">' +
          '<span class="eb-cn">' + cc.emoji + ' ' + esc(cc.chip) + '</span>' +
          '<span class="eb-cside"><span class="eb-cc">' + esc(cc.chipSub) + '</span><span class="eb-go">›</span></span></button>';
      } else {
        h += '<button class="eb-chip' + (on ? ' on' : '') + '" type="button" role="tab" data-eb="course" data-key="' + esc(cc.key) + '" aria-selected="' + on + '">' +
          '<span class="eb-cn">' + cc.emoji + ' ' + esc(cc.chip) + '</span>' +
          '<span class="eb-cc">' + esc(cc.chipSub) + '</span></button>';
      }
    }
    h += '</div>';

    /* 강좌 카드 */
    h += '<section class="eb-card" aria-label="' + esc(c.name) + ' 회차">';
    h += '<div class="eb-chead">' +
      '<h2 class="eb-ctitle">' + c.emoji + ' ' + esc(c.name) + ' <small>(1~' + c.eps.length + '강)</small></h2>' +
      '<span class="eb-free">' + (isEmath ? '✨ 무료 바로보기' : '✨ 무료 로그인') + '</span></div>';
    h += '<div class="eb-meta"><span class="eb-metatxt">' + esc(c.meta) + '</span>' +
      '<span class="eb-links">' +
        '<a class="eb-link home" href="' + esc(c.home) + '" target="_blank" rel="noopener">' + (isPri ? '강좌 홈(학습신청)' : '강좌 홈') + ' ↗</a>' +
        (c.ot ? '<a class="eb-link ot" href="' + esc(c.ot.u) + '" target="_blank" rel="noopener">' + esc(c.ot.t) + ' ↗</a>' : '') +
      '</span></div>';

    /* 진행률 */
    h += '<div class="eb-prog">' +
      '<span class="eb-ptxt">🎬 <b>' + total + '강</b> 중 <b>' + done + '강</b> 완료</span>' +
      '<span class="eb-bar"><i style="width:' + pct + '%"></i></span>' +
      '<span class="eb-ppct">' + pct + '%</span></div>';

    /* 페이지네이션 (10강씩) */
    h += '<div class="eb-pager">' +
      '<button class="eb-pg' + (st.p <= 0 ? ' off' : '') + '" type="button" data-eb="prev"' + (st.p <= 0 ? ' disabled' : '') + '>‹ 이전</button>' +
      '<span class="eb-pginfo"><b>' + (st.p + 1) + '</b> / ' + pages + ' 페이지 <small>(' + (from + 1) + '~' + to + '강)</small></span>' +
      '<button class="eb-pg' + (st.p >= pages - 1 ? ' off' : '') + '" type="button" data-eb="next"' + (st.p >= pages - 1 ? ' disabled' : '') + '>다음 ›</button>' +
      '</div>';

    /* 회차 목록 */
    h += '<div class="eb-rows">';
    for (i = from; i < to; i++) {
      var ep = c.eps[i];
      var ok = !!m[ep.id];
      h += '<div class="eb-row' + (ok ? ' done' : '') + '" data-ep="' + esc(ep.id) + '">' +
        '<button class="eb-cb" type="button" role="checkbox" aria-checked="' + ok + '" aria-label="' + ep.n + '강 완료" data-eb="toggle" data-id="' + esc(ep.id) + '">' + (ok ? '✓' : '') + '</button>' +
        '<span class="eb-num">' + ep.n + '강</span>' +
        '<span class="eb-ttl">' + esc(ep.t) + '</span>' +
        '<a class="eb-watch" href="' + esc(ep.u) + '" target="_blank" rel="noopener" aria-label="' + esc(ep.n + '강 ' + ep.t + ' — EBS에서 보기') + '">보기</a>' +
        '</div>';
    }
    h += '</div>';
    h += '</section>';

    h += '<p class="eb-foot">' + (isEmath ? '하나씩 다 보면 왼쪽 네모를 눌러 완료 체크해요<br>EBSMath에서 로그인 없이 <b>바로 볼 수 있어요</b> (영상·게임·웹툰)'
                                    : '영상을 다 보면 왼쪽 네모를 눌러 완료 체크해요<br>' +
                                      (isPri ? '처음 한 번은 EBS 무료 로그인 후 <b>강좌 홈(학습신청)</b>을 눌러 두면 바로 재생돼요'
                                             : '처음 한 번 EBS 무료 로그인만 해 두면 전체 영상을 볼 수 있어요')) + '</p>';

    /* 📺 겨울방학 세계사 유튜브 (8주) — EBS 무료 강좌 아래 새 섹션 (2027-01-02 · js/world-history.js) */
    h += '<div id="whYt"></div>';

    h += '</div>';
    box.innerHTML = h;
    if (window.WHYT && WHYT.render) WHYT.render(kid);
  }

  function pop() { return false; }
  function leave() { }

  /* ---------- 클릭 ---------- */
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-eb]') : null;
    if (!el) return;
    var a = el.getAttribute('data-eb');
    if (a === 'back') { if (window.go) go('map'); }
    else if (a === 'who') { switchKid(el.getAttribute('data-kid')); }
    else if (a === 'course') { setCourse(el.getAttribute('data-key')); }
    else if (a === 'prev') { setPage(S.who || 'k1', (ST[S.who || 'k1'] || { p: 0 }).p - 1); }
    else if (a === 'next') { setPage(S.who || 'k1', (ST[S.who || 'k1'] || { p: 0 }).p + 1); }
    else if (a === 'toggle') { if (S.who) toggle(S.who, selCourse(S.who).key, el.getAttribute('data-id')); }
    else if (a === 'bhk') { if (window.BHKK && BHKK.open) BHKK.open('ebs'); }   /* 📌 방학콕 (배움방에서 열면 뒤로가기는 배움방으로) */
  });

  window.EBS = {
    enter: enter, pop: pop, leave: leave, totalDone: totalDone,
    courses: courses,
    /* 테스트용 */
    state: function () {
      var kid = kidOf((window.S && S.who) || 'k1');
      var c = selCourse(kid);
      return { kid: kid, course: c ? c.key : null, page: (ST[kid] || {}).p || 0, keys: courses(kid).map(function (x) { return x.key; }) };
    }
  };
})();
