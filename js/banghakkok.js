/* ===== 📚 방학콕 — 슬기로운 겨울방학 안 겨울방학 공부 코너 (2026-12-31 · agit-v75) =====
   · 여는 곳: 슬기로운 겨울방학 히어로 아래 [📚 방학콕] 버튼 (vacation.js)
   · 화면: 오늘 계획 · 강의 모아보기 · 달력 · 학년 토글은 아지트 아이 선택(k1/k2)과 연동
   · 저장(잎 경로만 · 로그인 뒤에만):
       homes/6013b071e038aa90/agit/yunbom_agit_v1/banghakkok/{k1|k2}/{YYYY-MM-DD}/{itemId} = true
       켜기 = ref(잎).set(true) (PUT) · 끄기 = ref(날짜).update({ itemId: null }) (PATCH)
   · 읽기: 같은 잎을 on('value')로 구독 · 폰에는 미리보기 캐시(localStorage)만 둔다
   · 기존 vacation/* · state · academy · textbook_roadmap_v1 등 다른 데이터는 건드리지 않는다
   · 공개 저장소이므로 이름·학교·계정 없이 학년 라벨과 공개 강의 정보만 둔다 */
'use strict';
(function () {
  var ROOT = 'homes/6013b071e038aa90/agit/yunbom_agit_v1';
  var PATH = ROOT + '/banghakkok';
  var CACHE = 'agit.banghakkok.v1';
  var FROM = '2026-12-24', TO = '2027-02-12';
  var EVENTS = { '2026-12-24': '방학식', '2027-01-28': '개학식', '2027-02-12': '종업식' };
  var WD = ['일', '월', '화', '수', '목', '금', '토'];
  var GOALS = [['복습', 30], ['예습', 30], ['선행', 30], ['습관', 10]];
  var GRADE = { k1: '예비 초6', k2: '예비 초3' };

  /* ---------- 오늘 계획 (하루 3~4시간 · 복습 30% · 예습 30% · 선행 30% · 습관 10%) ---------- */
  var WEAK = {
    k1: '약한 과목 보강 · 수학 · 사회',
    k2: '약한 과목 보강 · 수학 (영어는 학원 병행 보조 하루 10분)'
  };
  var PLAN = {
    k1: [
      {
        id: 'rev', tag: '복습',
        title: '기초학력 진단평가 초등 6학년',
        sub: '5학년 복습 · 약 60분',
        meta: '총 21강(16강 공개)', cost: '강의비 0원 / PDF 무료',
        links: [{ k: '듣기', u: 'https://primary.ebs.co.kr/pleasure/course/view?courseId=100007286' }]
      },
      {
        id: 'pre', tag: '예습',
        title: '만점왕 수학 6-1 + 만점왕 사회 6-1',
        sub: '수학 약 30분 + 사회 약 30분',
        meta: '수학 54강 · 사회 49강', cost: '강의비 0원 / 교재 별도',
        links: [
          { k: '수학 듣기', u: 'https://primary.ebs.co.kr/pleasure/course/view?courseId=100007147' },
          { k: '사회 듣기', u: 'https://primary.ebs.co.kr/pleasure/course/view?courseId=100007149' }
        ]
      },
      {
        id: 'adv', tag: '선행',
        title: 'EBSMath 6학년 1학기 심화·단원 영상 또는 창의체험 탐구생활 10권 한국사',
        sub: '약 60분',
        meta: '단원별 3~11강', cost: '강의비 0원 / 교재 별도',
        links: [
          { k: 'EBSMath 듣기', u: 'https://www.ebsmath.co.kr/' },
          { k: '탐구생활 듣기', u: 'https://primary.ebs.co.kr/course/grade/list?orderClsfsSysId=21000022&tab=all' }
        ]
      },
      {
        id: 'hab', tag: '습관',
        title: 'EBS AI 펭톡 영어 말하기 + AI 단추 오답 확인',
        sub: '영어 말하기 10분(학원 병행 보조) + 오답 확인 15분',
        meta: '하루 10분 + 15분', cost: '이용료 0원 / 교재 0원',
        links: [
          { k: '펭톡 듣기', u: 'https://www.ebse.co.kr/' },
          { k: '단추 듣기', u: 'https://ai.ebs.co.kr/pri/' }
        ]
      }
    ],
    k2: [
      {
        id: 'rev', tag: '복습',
        title: '기초학력 진단평가 초등 3학년',
        sub: '2학년 복습 · 약 60분',
        meta: '총 20강', cost: '강의비 0원 / PDF 무료',
        links: [{ k: '듣기', u: 'https://primary.ebs.co.kr/pleasure/course/view?courseId=100006139' }]
      },
      {
        id: 'pre', tag: '예습',
        title: '만점왕 수학 3-1 + 만점왕 사회 3-1',
        sub: '수학 약 35분 + 사회 약 25분',
        meta: '수학 51강 · 사회 40강', cost: '강의비 0원 / 교재 별도',
        links: [
          { k: '수학 듣기', u: 'https://primary.ebs.co.kr/course/series/list?seriesId=S00053' },
          { k: '사회 듣기', u: 'https://primary.ebs.co.kr/pleasure/course/view?courseId=100006151' }
        ]
      },
      {
        id: 'adv', tag: '선행',
        title: 'EBSMath 3학년 1학기 단원 영상',
        sub: '약 40분',
        meta: '단원별 3~11강', cost: '강의비 0원 / 교재 0원',
        links: [{ k: '듣기', u: 'https://www.ebsmath.co.kr/' }]
      },
      {
        id: 'hab', tag: '습관',
        title: '겨울방학생활 3학년 + EBS AI 펭톡',
        sub: '1강 약 20분 + 펭톡 10분(학원 병행 보조)',
        meta: '겨울방학생활 10강', cost: '강의비 0원 / eBook 0원',
        links: [
          { k: '겨울방학생활 듣기', u: 'https://primary.ebs.co.kr/course/view?courseId=100007141' },
          { k: '펭톡 듣기', u: 'https://www.ebse.co.kr/' }
        ]
      }
    ]
  };

  /* ---------- 강의 모아보기 (EBS 초등 공식 · Threads 교차 확인 · 확인일 2026-12-31) ---------- */
  var LEC = [
    { id: 'k1-math', kids: ['k1'], cats: ['수학'], title: '만점왕 수학 6-1', who: '2022개정 · 조은아',
      fee: '강의비 0원', book: '교재 정가 16,500원(판매가 14,850원) 별도',
      rows: ['대상 초6', '총 54강(완강)', '수강기간 365일(상시, 마감 없음)'],
      src: 'EBS 초등 공식', chk: '2026-12-31',
      url: 'https://primary.ebs.co.kr/pleasure/course/view?courseId=100007147' },
    { id: 'k1-social', kids: ['k1'], cats: ['사회'], title: '만점왕 사회 6-1', who: '2022개정 · 전해은',
      fee: '강의비 0원', book: '교재 정가 15,500원(판매가 13,950원) 별도',
      rows: ['대상 초6', '총 49강(완강)', '수강기간 365일(상시, 마감 없음)'],
      src: 'EBS 초등 공식', chk: '2026-12-31',
      url: 'https://primary.ebs.co.kr/pleasure/course/view?courseId=100007149' },
    { id: 'k1-diag', kids: ['k1'], cats: ['방학생활'], title: '기초학력 진단평가 초등 6학년', who: '2027 대비 · 김문주',
      fee: '강의비 0원', book: '교재 정가 15,000원(판매가 13,500원) 별도 · 모의고사 PDF 무료',
      rows: ['대상 예비 초6(5학년 복습)', '총 21강(16강 공개, 제작 중)', '수강기간 365일(상시)'],
      src: 'EBS 초등 공식', chk: '2026-12-31',
      url: 'https://primary.ebs.co.kr/pleasure/course/view?courseId=100007286' },
    { id: 'k1-tamgu', kids: ['k1'], cats: ['방학생활'], title: '창의체험 탐구생활', who: '10권 한국사 등 · 이선희',
      fee: '강의비 0원', book: '교재 별도 선택',
      rows: ['대상 초등 공통(5·6학년 권장)', '권별 10~11강(완강)', '방송 2027-01-04~02-12(한국사 2/1~12)', '온라인 70일 상시'],
      src: 'EBS 초등 공식', chk: '2026-12-31',
      url: 'https://primary.ebs.co.kr/course/grade/list?orderClsfsSysId=21000022&tab=all' },

    { id: 'k2-math', kids: ['k2'], cats: ['수학'], title: '만점왕 수학 3-1', who: '2022개정 · 박용준',
      fee: '강의비 0원', book: '교재 정가 16,000원(판매가 14,850원 / eBook 14,400원) 별도',
      rows: ['대상 초3', '총 51강(완강)', '수강기간 365일(상시, 마감 없음)'],
      src: 'EBS 초등 공식', chk: '2026-12-31',
      url: 'https://primary.ebs.co.kr/course/series/list?seriesId=S00053' },
    { id: 'k2-social', kids: ['k2'], cats: ['사회'], title: '만점왕 사회 3-1', who: '2022개정 · 전해은',
      fee: '강의비 0원', book: '교재 정가 15,500원(판매가 13,950원) 별도',
      rows: ['대상 초3', '총 40강(완강)', '수강기간 365일(상시)'],
      src: 'EBS 초등 공식', chk: '2026-12-31',
      url: 'https://primary.ebs.co.kr/pleasure/course/view?courseId=100006151' },
    { id: 'k2-diag', kids: ['k2'], cats: ['방학생활'], title: '기초학력 진단평가 초등 3학년', who: '2027 대비 · 김재현',
      fee: '강의비 0원', book: '교재 정가 11,000원(판매가 9,900원) 별도 · 모의고사 PDF 무료',
      rows: ['대상 예비 초3(2학년 복습)', '총 20강(완강)', '수강기간 365일(상시)'],
      src: 'EBS 초등 공식', chk: '2026-12-31',
      url: 'https://primary.ebs.co.kr/pleasure/course/view?courseId=100006139' },
    { id: 'k2-winter', kids: ['k2'], cats: ['방학생활'], title: '겨울방학생활 3학년', who: '2026 · 전해은',
      fee: '강의비 0원', book: '종이책 정가 11,500원(판매가 10,350원) · eBook 0원(무료)',
      rows: ['대상 예비 초3', '총 10강(완강)', '방송 2027-01-04~02-04(2TV 1/6~2/4)', '온라인 365일 상시'],
      src: 'EBS 초등 공식', chk: '2026-12-31',
      url: 'https://primary.ebs.co.kr/course/view?courseId=100007141' },

    { id: 'tool-ebsmath', kids: ['all'], cats: ['무료 도구', '수학'], title: 'EBSMath', who: '단원별 영상·게임',
      fee: '강의비 0원', book: '교재 0원',
      rows: ['대상 초3·초6(단원별 3~11강)', '상시 무료'],
      src: 'EBS 초등 공식 · Threads(@1ittle.english.lab, 2026-12-12)', chk: '2026-12-31',
      url: 'https://www.ebsmath.co.kr/' },
    { id: 'tool-danchu', kids: ['all'], cats: ['무료 도구'], title: 'EBS AI 단추', who: 'AI추천학습·진단 문제지',
      fee: '강의비 0원', book: '교재 0원',
      rows: ['대상 초등 전 학년', '상시(EBS 로그인 필요)'],
      src: 'EBS 초등 공식 · Threads(@arena10004)', chk: '2026-12-31',
      url: 'https://ai.ebs.co.kr/pri/' },
    { id: 'tool-pengtalk', kids: ['all'], cats: ['무료 도구'], title: 'EBS AI 펭톡', who: '영어 말하기 하루 10분',
      fee: '이용료 0원', book: '교재 0원',
      rows: ['대상 초등 전 학년(학원 병행 보조)', '상시'],
      src: 'Threads(@insightest_dennissam, 2026-12-04)', chk: '2026-12-31',
      url: 'https://www.ebse.co.kr/' }
  ];
  var LEC_FILTERS = [['all', '전체'], ['수학', '수학'], ['사회', '사회'], ['방학생활', '방학생활'], ['무료 도구', '무료 도구']];
  var NOTE = '소득·자격·지역·학교코드 제한 항목 및 유료 구독 VOD 제외 · Instagram 미수집(EBS 공식·Threads·Google 교차 확인)';

  /* ---------- 상태 ---------- */
  var BK = { open: false, tab: 'today', lecFilter: 'all', calSel: '', from: 'vacation' };
  var SYNC = { attached: false, bk: {}, ok: false, err: false };
  try { var c0 = JSON.parse(localStorage.getItem(CACHE) || 'null'); if (c0 && typeof c0 === 'object') SYNC.bk = c0; } catch (e) { }

  /* ---------- 작은 도구 ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function toast(msg) { if (window.toast) window.toast(msg); }
  function curKid() { return (window.S && S.who === 'k2') ? 'k2' : 'k1'; }
  function todayStr() {
    if (window.kstDay) return window.kstDay();
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function msOfYmd(s) { var p = String(s || '').split('-'); return Date.UTC(Number(p[0]), Number(p[1]) - 1, Number(p[2])); }
  function ymdOfMs(ms) { var d = new Date(ms); return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate()); }
  function dateKo(s) { var d = new Date(msOfYmd(s)); return (d.getUTCMonth() + 1) + '월 ' + d.getUTCDate() + '일 (' + WD[d.getUTCDay()] + ')'; }
  function inRange(ds) { return ds >= FROM && ds <= TO; }

  function saveCache() { try { localStorage.setItem(CACHE, JSON.stringify(SYNC.bk || {})); } catch (e) { } }
  function bkMap(kid, date) {
    var k = (SYNC.bk || {})[kid];
    var d = k && k[date];
    return (d && typeof d === 'object') ? d : {};
  }
  function bkCount(kid, date) {
    var m = bkMap(kid, date), n = 0, arr = PLAN[kid] || [];
    for (var i = 0; i < arr.length; i++) if (m[arr[i].id]) n++;
    return n;
  }
  function applyLocal(kid, date, id, on) {
    if (!SYNC.bk || typeof SYNC.bk !== 'object') SYNC.bk = {};
    if (!SYNC.bk[kid] || typeof SYNC.bk[kid] !== 'object') SYNC.bk[kid] = {};
    if (!SYNC.bk[kid][date] || typeof SYNC.bk[kid][date] !== 'object') SYNC.bk[kid][date] = {};
    if (on) SYNC.bk[kid][date][id] = true; else delete SYNC.bk[kid][date][id];
    if (!Object.keys(SYNC.bk[kid][date]).length) delete SYNC.bk[kid][date];
    saveCache();
  }

  /* ---------- 연동 (읽기: 같은 잎 경로 구독) ---------- */
  function connect() {
    if (SYNC.attached) return;
    if (!window.FB || !FB.db || !FB.user || !window.firebase) return;
    SYNC.attached = true;
    try {
      FB.db.ref(PATH).on('value', function (snap) {
        var v = snap.val();
        SYNC.bk = (v && typeof v === 'object') ? v : {};
        SYNC.ok = true; SYNC.err = false;
        saveCache();
        if (BK.open) render();
      }, function () { SYNC.err = true; });
    } catch (e) { SYNC.attached = false; }
  }

  /* ---------- 쓰기 (잎 경로 하나만 · 로그인 뒤에만) ---------- */
  function setCheck(kid, date, id, on) {
    if (!window.FB || !FB.db || !FB.user) {
      toast('가족 암호로 연결되면 저장돼요 · 지금은 미리보기만 보여요');
      return;
    }
    var before = !!bkMap(kid, date)[id];
    if (before === on) return;
    applyLocal(kid, date, id, on);
    render();
    var p;
    try {
      if (on) {
        p = FB.db.ref(PATH + '/' + kid + '/' + date + '/' + id).set(true);   /* PUT · 잎 경로 하나 */
      } else {
        var patch = {}; patch[id] = null;
        p = FB.db.ref(PATH + '/' + kid + '/' + date).update(patch);          /* PATCH · 그 항목 키만 지움 */
      }
    } catch (e) {
      applyLocal(kid, date, id, !on); render();
      toast('저장하지 못했어요 · 잠시 뒤 다시 해 주세요');
      return;
    }
    p.then(function () {
      var it = null, arr = PLAN[kid] || [];
      for (var i = 0; i < arr.length; i++) if (arr[i].id === id) it = arr[i];
      toast(on ? ('✓ ' + (it ? it.tag : '') + ' 완료!') : ((it ? it.tag : '항목') + ' · 체크 해제'));
    }).catch(function () {
      applyLocal(kid, date, id, !on); render();
      toast('저장하지 못했어요 · 잠시 뒤 다시 해 주세요');
    });
  }

  /* ---------- 화면 조각 ---------- */
  function topHtml(kid) {
    var fromEbs = BK.from === 'ebs';   /* 📺 배움방에서 열면 뒤로가기는 배움방으로 (2027-01-02) */
    return '<div class="bk-top">'
      + '<button type="button" class="bk-back" data-bk="close" aria-label="' + (fromEbs ? '배움방으로 돌아가기' : '슬기로운 겨울방학으로 돌아가기') + '">' + (fromEbs ? '‹ 배움방' : '‹ 슬기로운 겨울방학') + '</button>'
      + '<h2 class="bk-title">방학콕</h2>'
      + '</div>'
      + '<div class="bk-grades" role="tablist" aria-label="학년 선택">'
      + '<button type="button" role="tab" aria-selected="' + (kid === 'k1' ? 'true' : 'false') + '" class="bk-grade k1' + (kid === 'k1' ? ' on' : '') + '" data-bk="kid" data-kid="k1">' + GRADE.k1 + '</button>'
      + '<button type="button" role="tab" aria-selected="' + (kid === 'k2' ? 'true' : 'false') + '" class="bk-grade k2' + (kid === 'k2' ? ' on' : '') + '" data-bk="kid" data-kid="k2">' + GRADE.k2 + '</button>'
      + '</div>';
  }
  function sumHtml(kid) {
    var t = todayStr(), plan = PLAN[kid] || [], n = bkCount(kid, t), m = plan.length;
    var pct = m ? Math.round(n * 100 / m) : 0;
    var bar = '', chips = '';
    GOALS.forEach(function (g, i) {
      bar += '<i class="w' + (i + 1) + '" style="flex:' + g[1] + ' 1 0"></i>';
      chips += '<span><i class="w' + (i + 1) + '"></i>' + g[0] + ' ' + g[1] + '%</span>';
    });
    return '<div class="bk-sum">'
      + '<div class="bk-sum-top"><b>2026.12.24 ~ 2027.01.28</b> · 하루 3~4시간</div>'
      + '<div class="bk-goallabel">목표 비중</div>'
      + '<div class="bk-goalbar" aria-hidden="true">' + bar + '</div>'
      + '<div class="bk-goalchips">' + chips + '</div>'
      + '<div class="bk-today"><div class="bk-tbar" role="progressbar" aria-valuemin="0" aria-valuemax="' + m + '" aria-valuenow="' + n + '"><i style="width:' + pct + '%"></i></div>'
      + '<span class="bk-tcnt">오늘 <b>' + n + '</b> / ' + m + ' 완료</span></div>'
      + '</div>';
  }
  function tabsHtml() {
    return '<div class="bk-tabs" role="tablist" aria-label="방학콕 메뉴">'
      + [['today', '오늘 계획'], ['lecture', '강의 모아보기'], ['cal', '달력']].map(function (t) {
        return '<button type="button" role="tab" aria-selected="' + (BK.tab === t[0] ? 'true' : 'false') + '" class="bk-tab' + (BK.tab === t[0] ? ' on' : '') + '" data-bk="tab" data-t="' + t[0] + '">' + t[1] + '</button>';
      }).join('') + '</div>';
  }

  /* (1) 오늘 계획 */
  function planCardHtml(date, it, on) {
    var chips = '<span class="bk-chip">' + esc(it.meta) + '</span><span class="bk-chip cost">' + esc(it.cost) + '</span>';
    var links = '';
    (it.links || []).forEach(function (l) {
      var lab = (it.links.length > 1) ? (l.k + ' ›') : '듣기 ›';
      links += '<a class="bk-link" href="' + esc(l.u) + '" target="_blank" rel="noopener">' + esc(lab) + '</a>';
    });
    return '<div class="bk-card bk-plan' + (on ? ' on' : '') + '" role="checkbox" aria-checked="' + (on ? 'true' : 'false') + '" tabindex="0" data-bk="toggle" data-id="' + esc(it.id) + '" data-date="' + esc(date) + '">'
      + '<span class="bk-chk" aria-hidden="true"></span>'
      + '<div class="bk-plan-main">'
      + '<div class="bk-tagrow"><span class="bk-tag t-' + esc(it.id) + '">' + esc(it.tag) + '</span></div>'
      + '<div class="bk-plan-ttl">' + esc(it.title) + '</div>'
      + '<div class="bk-plan-sub">' + esc(it.sub) + '</div>'
      + '<div class="bk-chips">' + chips + '</div>'
      + '<div class="bk-links">' + links + '</div>'
      + '</div></div>';
  }
  function todayTabHtml(kid) {
    var date = todayStr();
    var m = bkMap(kid, date);
    var h = '<div class="bk-todayhd"><b>' + dateKo(date) + '</b><span>오늘의 방학콕 계획</span></div>';
    h += '<div class="bk-weaku"><span class="bk-weak">' + esc(WEAK[kid]) + '</span></div>';
    (PLAN[kid] || []).forEach(function (it) { h += planCardHtml(date, it, !!m[it.id]); });
    h += '<div class="bk-note bk-notefoot">체크는 가족 암호로 연결된 폰끼리 함께 맞춰져요 · 강의는 EBS 공식 화면에서 무료로 들어요</div>';
    return h;
  }

  /* (2) 강의 모아보기 */
  function lecCardHtml(x) {
    var rows = x.rows.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('');
    return '<div class="bk-card bk-lec">'
      + '<div class="bk-lec-head"><span class="bk-lec-ttl">' + esc(x.title) + '</span><span class="bk-lec-who">' + esc(x.who) + '</span></div>'
      + '<div class="bk-chips"><span class="bk-chip fee">' + esc(x.fee) + '</span><span class="bk-chip cost">' + esc(x.book) + '</span></div>'
      + '<ul class="bk-rows">' + rows + '</ul>'
      + '<div class="bk-src">출처 ' + esc(x.src) + ' · 확인일 ' + esc(x.chk) + '</div>'
      + '<div class="bk-links"><a class="bk-link" href="' + esc(x.url) + '" target="_blank" rel="noopener">공식 링크 ›</a></div>'
      + '</div>';
  }
  function lecForKid(kid) {
    return LEC.filter(function (x) { return (x.kids === 'all') || (x.kids.indexOf('all') >= 0) || (x.kids.indexOf(kid) >= 0); });
  }
  function lectureTabHtml(kid) {
    var h = '<div class="bk-lfilters" role="group" aria-label="강의 분류">';
    LEC_FILTERS.forEach(function (f) {
      h += '<button type="button" class="bk-lf' + (BK.lecFilter === f[0] ? ' on' : '') + '" data-bk="filter" data-f="' + esc(f[0]) + '">' + esc(f[1]) + '</button>';
    });
    h += '</div>';
    h += '<div class="bk-note">' + esc(NOTE) + '</div>';
    var list = lecForKid(kid).filter(function (x) {
      return (BK.lecFilter === 'all') || (x.cats.indexOf(BK.lecFilter) >= 0);
    });
    if (!list.length) h += '<div class="bk-empty">이 분류의 강의가 없어요</div>';
    list.forEach(function (x) { h += lecCardHtml(x); });
    return h;
  }

  /* (3) 달력 */
  function calMonthHtml(kid, y, mo) {
    var tStr = todayStr();
    var daysIn = new Date(Date.UTC(y, mo + 1, 0)).getUTCDate();
    var startDow = new Date(Date.UTC(y, mo, 1)).getUTCDay();
    var cells = '', i;
    for (i = 0; i < startDow; i++) cells += '<span class="bk-calpad"></span>';
    for (var d = 1; d <= daysIn; d++) {
      var ds = ymdOfMs(Date.UTC(y, mo, d));
      var ev = EVENTS[ds] || '';
      if (!inRange(ds)) {
        cells += '<span class="bk-day out" aria-hidden="true"><span class="bk-dnum">' + d + '</span></span>';
        continue;
      }
      var cnt = bkCount(kid, ds);
      var cls = 'bk-day in' + (cnt > 0 ? ' has' : '') + (ds === tStr ? ' today' : '') + (BK.calSel === ds ? ' sel' : '');
      var dots = '';
      for (var k = 0; k < cnt && k < 4; k++) dots += '<i></i>';
      cells += '<button type="button" class="' + cls + '" data-bk="day" data-date="' + ds + '" aria-label="' + d + '일' + (ev ? ' ' + ev : '') + ' · 완료 ' + cnt + '개' + (ds === tStr ? ' · 오늘' : '') + '">'
        + '<span class="bk-dnum">' + d + '</span>'
        + (ev ? '<em class="bk-dev">' + ev + '</em>' : '')
        + '<span class="bk-dots">' + dots + '</span></button>';
    }
    return '<div class="bk-card bk-cal">'
      + '<div class="bk-cal-ttl">' + y + '년 ' + (mo + 1) + '월</div>'
      + '<div class="bk-cal-wd">' + WD.map(function (w, k) { return '<span' + (k === 0 ? ' class="sun"' : (k === 6 ? ' class="sat"' : '')) + '>' + w + '</span>'; }).join('') + '</div>'
      + '<div class="bk-cal-grid">' + cells + '</div></div>';
  }
  function calSelHtml(kid) {
    var ds = BK.calSel || todayStr();
    var m = bkMap(kid, ds), done = [];
    (PLAN[kid] || []).forEach(function (it) { if (m[it.id]) done.push(it); });
    var ev = EVENTS[ds] || '';
    var h = '<div class="bk-card bk-daysel">'
      + '<div class="bk-selttl"><b>' + dateKo(ds) + '</b>'
      + (ev ? '<span class="bk-selpill ev">' + esc(ev) + '</span>' : '')
      + (ds === todayStr() ? '<span class="bk-selpill">오늘</span>' : '')
      + '<span class="bk-selpill">' + done.length + ' / ' + (PLAN[kid] || []).length + ' 완료</span></div>';
    if (done.length) {
      done.forEach(function (it) {
        h += '<div class="bk-selrow"><span class="bk-tag t-' + esc(it.id) + '">' + esc(it.tag) + '</span><span>' + esc(it.title) + '</span></div>';
      });
    } else {
      h += '<div class="bk-selempty">이 날 완료한 항목이 없어요</div>';
    }
    h += '</div>';
    return h;
  }
  function calTabHtml(kid) {
    var h = '<div class="bk-calhd"><b>2026-12-24 ~ 2027-02-12</b><span>겨울방학 달력</span></div>';
    h += '<div class="bk-callegend"><span><i></i>완료한 날</span><span>테두리 = 오늘 · 진한 칸 = 선택한 날</span></div>';
    h += calMonthHtml(kid, 2026, 11) + calMonthHtml(kid, 2027, 0) + calMonthHtml(kid, 2027, 1);
    h += calSelHtml(kid);
    return h;
  }

  function html(kid) {
    var h = topHtml(kid) + sumHtml(kid) + tabsHtml();
    if (BK.tab === 'lecture') h += lectureTabHtml(kid);
    else if (BK.tab === 'cal') h += calTabHtml(kid);
    else h += todayTabHtml(kid);
    return h;
  }

  function render() {
    if (!BK.open) return;
    var wrap = document.getElementById('vvBkView');
    var box = document.getElementById('vvBkLearn');
    if (!wrap || !box) return;
    var kid = curKid();
    wrap.setAttribute('data-kid', kid);
    box.innerHTML = html(kid);
  }

  /* ---------- 열고 닫기 ---------- */
  function open(from) {
    if (BK.open) return;
    if (!window.S || !S.who) return;
    var el = document.getElementById('vvBkView');
    if (!el) return;
    BK.open = true;
    BK.from = (from === 'ebs') ? 'ebs' : 'vacation';
    BK.tab = 'today';
    BK.lecFilter = 'all';
    BK.calSel = todayStr();
    el.classList.add('on');
    render();
    el.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    if (window.histPush) histPush('banghakkok');
    connect();
  }
  function close(noHist) {
    if (!BK.open) return;
    BK.open = false;
    var el = document.getElementById('vvBkView');
    if (el) el.classList.remove('on');
    if (!noHist && window.histDrop) histDrop();
    var vacOpen = !!(window.VACA && VACA.state && VACA.state().open);
    document.body.style.overflow = (BK.from !== 'ebs' && vacOpen) ? 'hidden' : '';
  }
  function pop() {
    if (!BK.open) return false;
    close(true);
    return true;
  }
  function isOpen() { return BK.open; }

  /* ---------- 클릭 ---------- */
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-bk]') : null;
    if (!el) return;
    if (ev.target.closest && ev.target.closest('a')) return;   /* 듣기·공식 링크는 체크 토글하지 않는다 */
    var a = el.getAttribute('data-bk');
    var wrap = document.getElementById('vvBkView');
    if (a === 'close') { close(); return; }
    if (a === 'kid') {
      var id = el.getAttribute('data-kid');
      if (id !== 'k1' && id !== 'k2') return;
      if (id === curKid()) return;
      if (window.VACA && VACA.switchWho) VACA.switchWho(id);
      else {
        if (window.S) S.who = id;
        try { localStorage.setItem('agit.who.v1', id); } catch (e) { }
        if (window.render) window.render();
      }
      render();
      return;
    }
    if (a === 'tab') {
      BK.tab = el.getAttribute('data-t') || 'today';
      render();
      if (wrap) wrap.scrollTop = 0;
      return;
    }
    if (a === 'filter') { BK.lecFilter = el.getAttribute('data-f') || 'all'; render(); return; }
    if (a === 'toggle') {
      var tid = el.getAttribute('data-id'), date = el.getAttribute('data-date');
      if (!tid || !date) return;
      var kid = curKid();
      setCheck(kid, date, tid, !bkMap(kid, date)[tid]);
      return;
    }
    if (a === 'day') {
      var ds = el.getAttribute('data-date');
      if (ds) { BK.calSel = ds; render(); }
      return;
    }
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Enter' && ev.key !== ' ') return;
    var el = ev.target && ev.target.closest ? ev.target.closest('[data-bk="toggle"]') : null;
    if (!el) return;
    ev.preventDefault();
    el.click();
  });

  window.BHKK = {
    open: open, close: close, pop: pop, isOpen: isOpen, connect: connect,
    /* 테스트용 */
    state: function () {
      var kid = curKid(), t = todayStr();
      return {
        open: BK.open, from: BK.from, tab: BK.tab, kid: kid, filter: BK.lecFilter, calSel: BK.calSel,
        today: t, todayDone: bkCount(kid, t), todayTotal: (PLAN[kid] || []).length,
        lecCount: lecForKid(kid).length,
        sync: { attached: SYNC.attached, ok: SYNC.ok, err: SYNC.err }
      };
    }
  };
})();
