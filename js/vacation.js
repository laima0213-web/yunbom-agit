/* ===== ✨ 슬기로운 겨울방학 — 윤·봄 비밀 아지트 안 겨울방학 플래너 =====
   · 여는 곳: 아지트 맨 위 분홍 겨울방학 배너 (❄️ 겨울방학 D-2 …)
   · 기간: 2026.12.25(금) ~ 2027.01.27(수) · 34일 · 평일 24일 (방학식 12/24 목 · 방학은 12/25부터)
   · 저장(잎 경로만): homes/6013b071e038aa90/agit/yunbom_agit_v1/vacation/...
       checks/<kid>/<YYYY-MM-DD>/<key>  = true  (루틴·학원 체크)
       routines/<kid>/A                 = { custom:true, items:{ <id>:{ id,title,start,dur,cat,days } } }
                                          (루틴 직접 편집 — 아이당 루틴 1개 · 비번 없음 · items 빈 {} 여도 custom:true 로 유지)
       outings/<placeId>                = true  (다녀온 곳 · 가족 공용)
       outingList                       = { custom:true, items:{ <id>:{ id,name,desc,url,btn,order } } }
                                          (📍 나들이 직접 편집 — 비번 없음 · 가족 공용 · items 빈 {} 여도 custom:true 로 유지)
       meals                            = { custom:true, items:{ <id>:{ id,day,dow,main,side } } }
                                          (예전 🍱 식단표 편집 — 화면에서는 빠졌고 저장된 데이터는 그대로 둔다)
       bookReviews/<kid>/<safeBookKey>  = { stars:1..5, text, updatedAt }
                                          (📚 독서·한줄평 — 전용 잎 경로만 쓴다 · 비번 없음 · 가족 공용)
   · 읽기만: academy/yunbom_schedule_v1 (2026 겨울방학 시간표) · state/study · state/reading
     (📚 독서·한줄평의 책 목록은 state/reading/<YYYY-MM>/<kid> 에서 읽기만 한다 — 윤봄패밀리에 쓰기 금지)
   · 윤봄패밀리 ‘오늘 공부’ 체크는 state/study/items/<kid>/<idx>/done 잎 하나만 쓴다
     (다른 필드·🌿 기록 보존 · 쓰기 전에 항목 id·text 를 다시 확인) */
'use strict';
(function () {
  var START = Date.UTC(2026, 11, 25), END = Date.UTC(2027, 0, 27), TOTAL = 34;
  var WEEK0 = Date.UTC(2026, 11, 21);   /* 12/25가 든 주의 월요일 */
  var WEEKS = 6;                        /* 12/21~12/27 … 1/25~1/31 */
  var DAYMS = 86400000;
  var PATH_STATE = 'homes/6013b071e038aa90/state';
  var PATH_ACAD = 'homes/6013b071e038aa90/academy/yunbom_schedule_v1';
  var PATH_TBROAD = 'homes/6013b071e038aa90/textbook_roadmap_v1';   /* 📚 시기별 교재 전환 — 윤봄패밀리와 공유하는 새 잎 경로만 쓴다 */
  var WD = ['일', '월', '화', '수', '목', '금', '토'];
  var RKEY = 'A';                       /* 아이당 루틴 1개 — 저장 잎 경로 vacation/routines/<kid>/A (화면에는 A/B 없음) */
  var ALL_DAYS = '0123456', DAYS_WEEK = '12345', DAYS_WEEKEND = '06';

  /* ---------- 카테고리 (파스텔) ---------- */
  var CATS = {
    academy: { name: '학원', short: '학원' },
    math: { name: '수학', short: '수학' },
    read: { name: '독서·국어', short: '독서·국어' },
    eng: { name: '영어', short: '영어' },
    life: { name: '생활·휴식', short: '생활·휴식' },
    etc: { name: '기타', short: '기타' }
  };
  var FILTERS = ['all', 'academy', 'math', 'read', 'eng', 'life', 'etc'];

  /* ---------- 기본 루틴 (샘플 · 아이당 루틴 1개) ----------
     학원 일정과 겹치면 학원 끝 + 10분 뒤로 자동으로 밀어서 배치한다
     · days: 요일 문자열 (0=일 … 6=토) — '12345'=평일 · '06'=주말 · '0123456'=매일
     · 저장된 편집본(vacation/routines/<kid>/A · custom:true)이 있으면 그 목록을 쓴다 */
  var DEFAULT_ROUTINES = [
    { id: 'wake', start: '08:30', dur: 20, cat: 'life', title: '기상 · 아침 준비', days: '12345' },
    { id: 'amread', start: '09:10', dur: 20, cat: 'read', title: '아침 독서 20분', days: '12345' },
    { id: 'work', start: '10:40', dur: 30, cat: 'math', title: '문제집 2쪽 (스스로)', days: '12345' },
    { id: 'lunch', start: '12:10', dur: 40, cat: 'life', title: '점심 · 휴식', days: '12345' },
    { id: 'voca', start: '16:40', dur: 20, cat: 'eng', title: '영단어 탐험 15분', days: '12345' },
    { id: 'dinner', start: '18:00', dur: 40, cat: 'life', title: '저녁 · 자유시간', days: '12345' },
    { id: 'diary', start: '20:30', dur: 20, cat: 'life', title: '하루 정리 · 일기', days: '12345' },
    { id: 'wakeW', start: '09:00', dur: 20, cat: 'life', title: '느긋한 아침', days: '06' },
    { id: 'readW', start: '10:00', dur: 30, cat: 'read', title: '주말 독서 30분', days: '06' },
    { id: 'mathW', start: '10:40', dur: 20, cat: 'math', title: '주말 수학 1쪽', days: '06' },
    { id: 'outW', start: '14:00', dur: 90, cat: 'life', title: '가족 나들이 · 산책', days: '06' },
    { id: 'vocaW', start: '17:00', dur: 20, cat: 'eng', title: '영단어 복습 10개', days: '06' },
    { id: 'freeW', start: '19:00', dur: 60, cat: 'life', title: '가족 영화 · 보드게임', days: '06' }
  ];
  var EDIT_CATS = ['life', 'math', 'read', 'eng', 'etc'];

  /* ---------- 초등 30일 식단표 (밥 · 국/찌개 · 주찬 / 채소 · 과일·간식) ---------- */
  var MEALS = [
    ['기장밥 · 소고기미역국 · 돼지불고기', '계란말이 · 배추김치 · 🍓 딸기 · 우유'],
    ['크리스마스 오므라이스 · 옥수수크림수프 · 치킨너겟', '오이피클 · 방울토마토 · 🍊 귤 · 우유'],
    ['보리밥 · 달걀파국 · 고등어순살구이', '시금치나물 · 깍두기 · 🍎 사과'],
    ['카레라이스 · 미소장국 · 닭가슴살 커틀릿', '오이피클 · 단무지 · 🍊 요거트'],
    ['흑미밥 · 콩나물국 · 닭갈비(순한맛)', '브로콜리 · 김치 · 🍎 사과'],
    ['찹쌀밥 · 감자된장국 · 등심돈까스', '양배추샐러드 · 콘옥수수 · 🍐 배즙'],
    ['유부초밥 · 어묵우동국 · 새우튀김', '단무지 · 방울토마토 · 🍌 바나나'],
    ['잡곡밥 · 소고기뭇국 · 삼치데리야키구이', '감자조림 · 김 · 🍊 귤'],
    ['차조밥 · 떡국 · 소불고기', '배추겉절이 · 계란찜 · 🍓 딸기'],
    ['오므라이스 · 팽이버섯장국 · 미니함박스테이크', '그린샐러드 · 옥수수 · 🍊 귤'],
    ['흰밥 · 김치콩나물국 · 닭볶음탕(순한맛)', '청포묵무침 · 🍎 사과'],
    ['혼합잡곡밥 · 북엇국 · 돼지갈비찜', '숙주나물 · 배추김치 · 🍐 배'],
    ['김치볶음밥 · 계란국 · 치즈 닭가슴살구이', '방울토마토 · 🍌 바나나 · 우유'],
    ['보리밥 · 근대된장국 · 연두부 양념구이', '오이무침 · 김치 · 🍓 딸기'],
    ['흑미밥 · 닭개장(순한맛) · 코다리살 강정', '콩나물무침 · 깍두기 · 🍊 귤'],
    ['카레덮밥 · 계란파국 · 새우볼튀김', '양상추샐러드 · 🍎 사과 · 우유'],
    ['잡곡밥 · 소고기무국 · 돈육불고기', '시금치나물 · 배추김치 · 🍐 배'],
    ['찹쌀밥 · 만두국 · 닭강정', '오이피클 · 방울토마토 · 🍌 바나나'],
    ['기장밥 · 바지락된장국 · 오징어 돈육볶음(순한맛)', '애호박볶음 · 김치 · 🍊 귤'],
    ['흰밥 · 떡만둣국 · 치즈 돈까스', '양배추샐러드 · 옥수수 · 🍓 딸기'],
    ['보리밥 · 감자수제비국 · 고기완자전', '도라지무침 · 김치 · 🍎 사과'],
    ['잡곡밥 · 미역국 · 갈치구이', '계란찜 · 콩나물무침 · 🍊 요거트'],
    ['김치필라프 · 맑은 콩나물국 · 닭다리살 데리야키', '그린샐러드 · 🍐 배'],
    ['혼합잡곡밥 · 소고기국 · 제육볶음(순한맛)', '상추쌈 · 배추김치 · 🍌 바나나'],
    ['카레라이스 · 옥수수크림수프 · 생선커틀릿', '오이피클 · 방울토마토 · 🍓 딸기'],
    ['찹쌀밥 · 김치어묵국 · 닭살 감자조림', '브로콜리초무침 · 김 · 🍊 귤'],
    ['흰밥 · 황태국 · 돈육두부찌개', '오이무침 · 김치 · 🍎 사과'],
    ['보리밥 · 콩나물김칫국 · 치킨너겟샐러드', '단호박샐러드 · 🍌 바나나 · 우유'],
    ['잡곡밥 · 미소된장국 · 고등어무조림', '숙주나물 · 깍두기 · 🍐 배'],
    ['기장밥 · 만둣국 · 소불고기버섯전골', '배추김치 · 🍓 딸기 · 우유']
  ];

  /* ---------- 겨울방학 갈만한 곳 (양산·부산·경남 · 공식 주소만) ---------- */
  var PLACES = [
    { id: 'sciport', name: '국립부산과학관', area: '부산 기장', desc: '과학·박물관 · 상설전시·어린이과학관 (월 휴관)', url: 'https://www.sciport.or.kr/kor/Main.do', link: '홈' },
    { id: 'mmk', name: '국립해양박물관', area: '부산 영도', desc: '과학·박물관 · 어린이박물관·수족관 (월 휴관)', url: 'https://www.knmm.or.kr/', link: '홈' },
    { id: 'bschildpark', name: '부산어린이대공원', area: '부산 부산진', desc: '체험·공원 · 동물원·놀이터 (무료)', url: 'https://www.bisco.or.kr/bschildpark/', link: '홈' },
    { id: 'citizenpark', name: '부산시민공원', area: '부산 부산진', desc: '산책·공원 · 어린이놀이시설·넓은 잔디광장', url: 'https://citizenpark.or.kr/', link: '홈' },
    { id: 'ysmuseum', name: '양산시립박물관', area: '양산 북정', desc: '역사·박물관 · 상설전시·교육실 (무료, 월 휴관)', url: 'https://www.yangsan.go.kr/museum/main.do', link: '홈' },
    { id: 'hwangsl', name: '황산공원 불빛정원', area: '양산 물금', desc: '야간 빛축제 · 12/11~3/1 18:00~22:00 중부광장', url: 'https://www.yangsan.go.kr/tour/contents.do?mid=0503010100', link: '홈' },
    { id: 'yslib', name: '양산시립도서관', area: '양산 물금', desc: '독서·도서관 · 그림책·겨울방학 특강', url: 'https://lib.yangsan.go.kr', link: '홈' },
    { id: 'tongdosa', name: '통도사', area: '양산 하북', desc: '겨울 산책 · 솔숲길·사찰 문화재', url: 'https://tongdosa.or.kr', link: '홈' },
    { id: 'hwangryongsa', name: '경주 황룡사역사문화관', area: '경주 구황동', desc: '역사·전시 · 3D 영상·9층목탑 모형', url: 'https://gyeongju.go.kr/tour/page.do?mnu_uid=4861', link: '홈' },
    { id: 'gimhae', name: '국립김해박물관', area: '김해 구산동', desc: '역사·박물관 · 가야 어린이박물관 (무료, 월 휴관)', url: 'https://gimhae.museum.go.kr/', link: '홈' }
  ];

  /* ---------- 화면 상태 ---------- */
  var V = {
    open: false, tab: 'weekly', weeklyView: 'board',
    week: 0, weekDow: 0, day: 1, filter: 'all',
    mealWeek: 0, calMon: 0, readMonth: 'all', readView: 'shelf', _top: false, _boardLeft: null
  };
  /* 📚 독서·한줄평 보기 방식 — 기본값 '책장', 고른 모드는 폰에 기억한다 */
  try { var RV0 = localStorage.getItem('agit.readview.v1'); if (RV0 === 'shelf' || RV0 === 'list') V.readView = RV0; } catch (e) { }
  /* 연동 상태 (읽기 전용 미러) */
  var SYNC = {
    attached: false,
    acad: null, acadOk: false, acadErr: false,
    study: null, studyOk: false, studyErr: false,
    reading: null, readOk: false, readErr: false,
    tb: null, tbOk: false, tbErr: false,
    syncAt: 0
  };
  /* 📚 시기별 교재 전환 — 마지막으로 받은 내용을 폰에 기억해 오프라인에서도 보여 준다 */
  var TB_CACHE = 'agit.tbroadmap.v1';
  var TB_COLORS = { en: '파랑', ma: '민트', ko: '노랑', sc: '코랄', pu: '보라' };
  var TB_COLOR_KEYS = ['en', 'ma', 'ko', 'sc', 'pu'];
  try { var TBV0 = JSON.parse(localStorage.getItem(TB_CACHE) || 'null'); if (TBV0 && typeof TBV0 === 'object') SYNC.tb = TBV0; } catch (e) { }

  /* ---------- 작은 도구 ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function toast(msg) { if (window.toast) window.toast(msg); }
  function curKid() { return (window.S && S.who && window.KIDS && KIDS[S.who]) ? S.who : 'k1'; }
  function kidLabel(id) { return id === 'k2' ? '봄이' : '윤이'; }
  function vacRoot() {
    var r = window.S && S.root;
    return (r && r.vacation && typeof r.vacation === 'object') ? r.vacation : {};
  }
  function toArr(v) {
    if (!v) return [];
    if (Array.isArray(v)) return v;
    if (typeof v === 'object') {
      return Object.keys(v).sort(function (a, b) {
        var na = Number(a), nb = Number(b);
        if (isFinite(na) && isFinite(nb) && na !== nb) return na - nb;
        return a < b ? -1 : (a > b ? 1 : 0);
      }).map(function (k) { return v[k]; });
    }
    return [];
  }
  function toMin(t) {
    var p = String(t == null ? '0:00' : t).split(':');
    return (Number(p[0]) || 0) * 60 + (Number(p[1]) || 0);
  }
  function toHM(m) { return pad2(Math.floor(m / 60)) + ':' + pad2(m % 60); }

  /* ⏰ 지금! 배지 — 오늘 날짜(dateStr === todayStr())의 현재 시각이 시작~끝 구간 안일 때만
     · 끝 시간이 없는 항목은 시작 + 60분 기본 구간으로 본다
     · study(윤봄 연동) 항목은 시간이 없어 대상에서 뺀다 */
  function nowMin() { var d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
  function slotEndMin(it) {
    var s = toMin(it.start), e = it.end ? toMin(it.end) : NaN;
    if (!(e > s)) e = s + 60;
    return e;
  }
  function isNowSlot(it, dateStr) {
    if (!it || it.kind === 'study' || !it.start) return false;
    if (dateStr !== todayStr()) return false;   /* 다른 날짜를 볼 때는 절대 뜨지 않는다 */
    var n = nowMin();
    return n >= toMin(it.start) && n < slotEndMin(it);
  }
  function nowKey() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  /* ---------- 날짜 ---------- */
  function msOfYmd(s) {
    if (!s) return NaN;
    var p = String(s).split('-');
    return Date.UTC(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }
  function ymdOfMs(ms) {
    var d = new Date(ms);
    return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate());
  }
  function dayNumOf(dateStr) {
    var n = Math.round((msOfYmd(dateStr) - START) / DAYMS) + 1;
    return (n >= 1 && n <= TOTAL) ? n : 0;
  }
  function dateOfDay(n) { return ymdOfMs(START + (n - 1) * DAYMS); }
  function dowOfDate(dateStr) { return new Date(msOfYmd(dateStr)).getUTCDay(); }
  function dowOfDay(n) { return dowOfDate(dateOfDay(n)); }
  function todayStr() {
    if (window.kstDay) return window.kstDay();
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function todayDay() { return dayNumOf(todayStr()); }
  function monthDayLabel(dateStr) {
    var d = new Date(msOfYmd(dateStr));
    return (d.getUTCMonth() + 1) + '/' + d.getUTCDate();
  }
  function dateKo(dateStr) {
    var d = new Date(msOfYmd(dateStr));
    return (d.getUTCMonth() + 1) + '월 ' + d.getUTCDate() + '일 (' + WD[d.getUTCDay()] + ')';
  }
  function weekdayCount() {
    var n = 0;
    for (var i = 0; i < TOTAL; i++) {
      var wd = new Date(START + i * DAYMS).getUTCDay();
      if (wd >= 1 && wd <= 5) n++;
    }
    return n;
  }
  /* 주(월요일 시작) */
  function weekOfDate(dateStr) {
    var w = Math.floor((msOfYmd(dateStr) - WEEK0) / (7 * DAYMS));
    return Math.max(0, Math.min(WEEKS - 1, w));
  }
  function weekOfDay(n) { return weekOfDate(dateOfDay(n)); }
  function weekStartMs(i) { return WEEK0 + i * 7 * DAYMS; }
  function dateOfWeekDow(i, dw) { return ymdOfMs(weekStartMs(i) + dw * DAYMS); }   /* dw 0=월 … 6=일 */
  function dowMonOfDate(dateStr) { var g = dowOfDate(dateStr); return (g === 0) ? 6 : g - 1; }
  function weekRangeLabel(i) {
    return monthDayLabel(ymdOfMs(weekStartMs(i))) + ' ~ ' + monthDayLabel(ymdOfMs(weekStartMs(i) + 6 * DAYMS));
  }

  /* ---------- 저장된 방학 기록 (잎 경로만) ---------- */
  function checkMap(kid, date) {
    var c = ((vacRoot().checks || {})[kid] || {})[date];
    return (c && typeof c === 'object') ? c : {};
  }
  function isChecked(kid, date, key) { return !!checkMap(kid, date)[key]; }
  function outingMap() {
    var o = vacRoot().outings;
    return (o && typeof o === 'object') ? o : {};
  }

  /* ---------- 📍 나들이 목록 (기본 10곳 · ✏️ 나들이 편집 · 비번 없음) ----------
     저장: vacation/outingList = { custom:true, items:{ <id>:{ id,name,desc,url,btn,order } } }
     items 가 비어도 custom:true 가 남아 '빈 나들이'로 유지된다 (기본으로 되돌리지 않음) */
  var OUT_BTNS = ['홈', '예약', '지도'];
  function normUrl(u) {
    var s = String(u == null ? '' : u).trim();
    if (!s) return '';
    if (!/^https?:\/\//i.test(s)) return null;
    try {
      var uo = new URL(s);
      if ((uo.protocol === 'http:' || uo.protocol === 'https:') && uo.hostname) return s;
    } catch (e) { }
    return null;
  }
  function hostOf(url) {
    try { return new URL(url).hostname.replace(/^www\./, ''); } catch (e) { return ''; }
  }
  function normOutBtn(b) {
    var s = String(b == null ? '' : b).trim();
    return OUT_BTNS.indexOf(s) >= 0 ? s : '';
  }
  function sanitizeOuting(it) {
    if (!it || typeof it !== 'object') return null;
    var name = String(it.name == null ? '' : it.name).replace(/\s+/g, ' ').trim().slice(0, 30);
    if (!name) return null;
    var desc = String(it.desc == null ? '' : it.desc).replace(/\s+/g, ' ').trim().slice(0, 60);
    var url = normUrl(it.url);
    if (url === null) url = '';
    var order = Number(it.order);
    if (!isFinite(order)) order = 0;
    return { id: String(it.id == null ? '' : it.id), name: name, desc: desc, url: url, btn: normOutBtn(it.btn), order: order };
  }
  function outingWrap() {
    var w = vacRoot().outingList;
    if (!w || typeof w !== 'object' || w.custom !== true) return null;
    return { custom: true, items: (w.items && typeof w.items === 'object') ? w.items : {} };
  }
  function outingSort(list) {
    return list.slice().sort(function (a, b) {
      return (a.order - b.order) || (a.id < b.id ? -1 : (a.id > b.id ? 1 : 0));
    });
  }
  function outingCustomItems() {
    var w = outingWrap();
    if (!w) return null;
    var out = [], seen = {};
    Object.keys(w.items).forEach(function (k) {
      var it = w.items[k];
      if (!it || typeof it !== 'object') return;
      var x = sanitizeOuting(it);
      if (!x) return;
      if (!x.id) x.id = k;
      if (!x.id || seen[x.id]) return;
      seen[x.id] = 1;
      out.push(x);
    });
    return outingSort(out);
  }
  function defaultOutingList() {
    return PLACES.map(function (p, i) {
      return { id: p.id, name: p.name, desc: (p.area ? p.area + ' · ' : '') + (p.desc || ''), url: p.url || '', btn: normOutBtn(p.link) || '홈', order: i };
    });
  }
  function outingList() {
    var custom = outingCustomItems();
    return custom !== null ? custom : defaultOutingList();
  }
  function saveOutings(list) {
    var items = {};
    list.forEach(function (it) {
      var x = sanitizeOuting(it);
      if (!x || !x.id) return;
      items[x.id] = { id: x.id, name: x.name, desc: x.desc, url: x.url, btn: x.btn, order: x.order };
    });
    if (window.write) window.write('vacation/outingList', { custom: true, items: items });
    if (V.open) render();
  }
  function restoreDefaultOutings() {
    if (window.write) window.write('vacation/outingList', null);
    if (V.open) render();
  }

  /* ---------- 🍱 식단표 목록 (기본 30일 · ✏️ 식단표 편집 · 비번 없음) ----------
     저장: vacation/meals = { custom:true, items:{ <id>:{ id,day,dow,main,side } } } */
  function normMealDay(day) {
    var s = String(day == null ? '' : day).replace(/\s+/g, ' ').trim().slice(0, 10);
    if (!s) return '';
    var m = s.match(/^(\d{1,3})\s*일?$/);
    if (m) return String(parseInt(m[1], 10)) + '일';
    return s;
  }
  function mealDayNum(day) {
    var m = String(day == null ? '' : day).trim().match(/^(\d{1,3})\s*일?$/);
    return m ? parseInt(m[1], 10) : NaN;
  }
  function normDow(d) {
    var s = String(d == null ? '' : d).trim();
    for (var i = 0; i < WD.length; i++) if (s === WD[i]) return s;
    return '';
  }
  function sanitizeMeal(it) {
    if (!it || typeof it !== 'object') return null;
    var day = normMealDay(it.day);
    var main = String(it.main == null ? '' : it.main).replace(/\s+/g, ' ').trim().slice(0, 70);
    if (!day || !main) return null;
    var side = String(it.side == null ? '' : it.side).replace(/\s+/g, ' ').trim().slice(0, 70);
    return { id: String(it.id == null ? '' : it.id), day: day, dow: normDow(it.dow), main: main, side: side };
  }
  function mealWrap() {
    var w = vacRoot().meals;
    if (!w || typeof w !== 'object' || w.custom !== true) return null;
    return { custom: true, items: (w.items && typeof w.items === 'object') ? w.items : {} };
  }
  function mealSort(list) {
    return list.slice().sort(function (a, b) {
      var na = mealDayNum(a.day), nb = mealDayNum(b.day);
      var fa = isFinite(na) ? na : 9999, fb = isFinite(nb) ? nb : 9999;
      if (fa !== fb) return fa - fb;
      return a.id < b.id ? -1 : (a.id > b.id ? 1 : 0);
    });
  }
  function mealCustomItems() {
    var w = mealWrap();
    if (!w) return null;
    var out = [], seen = {};
    Object.keys(w.items).forEach(function (k) {
      var it = w.items[k];
      if (!it || typeof it !== 'object') return;
      var x = sanitizeMeal(it);
      if (!x) return;
      if (!x.id) x.id = k;
      if (!x.id || seen[x.id]) return;
      seen[x.id] = 1;
      out.push(x);
    });
    return mealSort(out);
  }
  function defaultMealList() {
    return MEALS.map(function (m, i) {
      var n = i + 1;
      return { id: 'm' + n, day: n + '일', dow: (n <= TOTAL ? WD[dowOfDay(n)] : ''), main: m[0], side: m[1] };
    });
  }
  function mealList() {
    var custom = mealCustomItems();
    return custom !== null ? custom : defaultMealList();
  }
  function mealInWeek(m, wk) {
    if (!wk) return true;
    var n = mealDayNum(m.day);
    if (!(n >= 1)) return false;
    if (wk === 1) return n >= 1 && n <= 7;
    if (wk === 2) return n >= 8 && n <= 14;
    if (wk === 3) return n >= 15 && n <= 21;
    if (wk === 4) return n >= 22 && n <= 30;
    return true;
  }
  function saveMeals(list) {
    var items = {};
    list.forEach(function (it) {
      var x = sanitizeMeal(it);
      if (!x || !x.id) return;
      items[x.id] = { id: x.id, day: x.day, dow: x.dow, main: x.main, side: x.side };
    });
    if (window.write) window.write('vacation/meals', { custom: true, items: items });
    if (V.open) render();
  }
  function restoreDefaultMeals() {
    if (window.write) window.write('vacation/meals', null);
    if (V.open) render();
  }

  /* ---------- 루틴 (아이당 1개 · ✏️ 루틴 편집 · 비번 없음) ----------
     저장: vacation/routines/<kid>/A = { custom:true, items:{ <id>:{ id,title,start,dur,cat,days } } }
     items 가 비어도 custom:true 가 남아 '빈 루틴'으로 유지된다 (샘플로 되돌리지 않음) */
  function routinePath(kid) { return 'vacation/routines/' + kid + '/' + RKEY; }
  function validRoutineCat(c) { return (c === 'math' || c === 'read' || c === 'eng' || c === 'life' || c === 'etc') ? c : 'etc'; }
  function normStart(t) {
    var m = String(t == null ? '' : t).trim().match(/^(\d{1,2}):(\d{2})$/);
    if (!m) return null;
    var h = Number(m[1]), mi = Number(m[2]);
    if (!(h >= 0 && h <= 23) || !(mi >= 0 && mi <= 59)) return null;
    return pad2(h) + ':' + pad2(mi);
  }
  function normDays(d) {
    var s = '';
    if (typeof d === 'string') s = d;
    else if (Array.isArray(d)) s = d.join('');
    var out = '';
    for (var i = 0; i <= 6; i++) if (s.indexOf(String(i)) >= 0) out += i;
    return out;
  }
  function daysHas(days, dow) { return String(days || '').indexOf(String(dow)) >= 0; }
  function sanitizeRoutine(it) {
    if (!it || typeof it !== 'object') return null;
    var title = String(it.title == null ? '' : it.title).replace(/\s+/g, ' ').trim().slice(0, 30);
    var start = normStart(it.start);
    if (!title || !start) return null;
    var dur = Math.round(Number(it.dur));
    if (!isFinite(dur) || dur <= 0) dur = 20;
    dur = Math.max(5, Math.min(300, dur));
    var days = normDays(it.days) || ALL_DAYS;
    return { id: String(it.id == null ? '' : it.id), title: title, start: start, dur: dur, cat: validRoutineCat(it.cat), days: days };
  }
  function routineWrap(kid) {
    var r = (vacRoot().routines || {})[kid];
    if (!r || typeof r !== 'object') return null;
    var w = (r[RKEY] && typeof r[RKEY] === 'object') ? r[RKEY] : r;
    if (w.custom !== true) return null;
    return { custom: true, items: (w.items && typeof w.items === 'object') ? w.items : {} };
  }
  function routineCustomItems(kid) {
    var w = routineWrap(kid);
    if (!w) return null;
    var out = [], seen = {};
    Object.keys(w.items).forEach(function (k) {
      var it = w.items[k];
      if (!it || typeof it !== 'object') return;
      var x = sanitizeRoutine(it);
      if (!x) return;
      if (!x.id) x.id = k;
      if (!x.id || seen[x.id]) return;
      seen[x.id] = 1;
      out.push(x);
    });
    return out;
  }
  function routineSort(list) {
    return list.slice().sort(function (a, b) {
      var m = toMin(a.start) - toMin(b.start);
      return m || (a.id < b.id ? -1 : (a.id > b.id ? 1 : 0));
    });
  }
  function defaultRoutineList() {
    return DEFAULT_ROUTINES.map(function (d) { return { id: d.id, title: d.title, start: d.start, dur: d.dur, cat: d.cat, days: d.days }; });
  }
  /* 편집기에서 보는 전체 목록 (요일 무관) */
  function routineList(kid) {
    var custom = routineCustomItems(kid);
    return routineSort(custom !== null ? custom : defaultRoutineList());
  }
  /* 그날 요일에 맞는 루틴만 (일정 조립용) */
  function routineDayList(kid, dateStr) {
    var custom = routineCustomItems(kid), dow = dowOfDate(dateStr);
    var src = custom !== null ? custom : defaultRoutineList();
    return routineSort(src.filter(function (it) { return daysHas(it.days, dow); }));
  }
  function saveRoutines(kid, list) {
    var items = {};
    list.forEach(function (it) {
      var x = sanitizeRoutine(it);
      if (!x || !x.id) return;
      items[x.id] = { id: x.id, title: x.title, start: x.start, dur: x.dur, cat: x.cat, days: x.days };
    });
    if (window.write) window.write(routinePath(kid), { custom: true, items: items });
    if (V.open) render();   /* 보드·오늘 일정에 바로 반영 (온라인이면 서버 on('value') 로도 한 번 더) */
  }
  function restoreDefaultRoutines(kid) {
    if (window.write) window.write(routinePath(kid), null);   /* 잎 삭제 → 샘플 루틴으로 복원 */
    if (V.open) render();
  }

  /* ---------- 학원 스케줄 (읽기 전용) ---------- */
  function acadData() {
    var d = SYNC.acad;
    if (!d) return null;
    var inner = (d.data && typeof d.data === 'object') ? d.data : d;
    if (!inner || !Array.isArray(inner.academies)) return null;
    return inner;
  }
  function memoRange(memo) {
    var m = String(memo || '').match(/(\d{4})\.(\d{1,2})\.(\d{1,2})\s*~\s*(?:(\d{4})\.)?(\d{1,2})\.(\d{1,2})/);
    if (!m) return null;
    var y1 = +m[1], mo1 = +m[2], d1 = +m[3], y2 = m[4] ? +m[4] : y1, mo2 = +m[5], d2 = +m[6];
    if (!m[4] && mo2 < mo1) y2++;
    return {
      from: y1 + '-' + pad2(mo1) + '-' + pad2(d1),
      to: y2 + '-' + pad2(mo2) + '-' + pad2(d2),
      text: m[0]
    };
  }
  function cleanMemo(memo) {
    var s = String(memo || '');
    var r = memoRange(s);
    if (r) s = s.replace(r.text, '');
    return s.replace(/^[\s·\-–]+|[\s·\-–]+$/g, '');
  }
  function winterTT(d, kid) {
    var tts = toArr(d.timetables).filter(function (t) {
      return t && t.kidId === kid && String(t.name || '').indexOf('겨울방학') >= 0;
    });
    for (var i = 0; i < tts.length; i++) if (String(tts[i].name).indexOf('2026') >= 0) return tts[i];
    return tts[0] || null;
  }
  function academyEvents(kid, dateStr) {
    var d = acadData();
    if (!d) return [];
    var tt = winterTT(d, kid);
    if (!tt) return [];
    var dow = dowOfDate(dateStr), out = [];
    toArr(d.academies).forEach(function (a) {
      if (!a || a.kidId !== kid || a.ttId !== tt.id) return;
      var range = memoRange(a.memo);
      if (range && (dateStr < range.from || dateStr > range.to)) return;
      var clean = cleanMemo(a.memo);
      toArr(a.days).forEach(function (day) {
        if (!day || Number(day.d) !== dow || !day.start || !day.end) return;
        out.push({
          kind: 'academy', key: 'a_' + a.id + '_' + String(day.start).replace(':', ''),
          id: a.id, title: a.name, start: day.start, end: day.end, cat: 'academy',
          acColor: a.color || '', sub: clean
        });
      });
    });
    out.sort(function (x, y) { return toMin(x.start) - toMin(y.start); });
    return out;
  }

  /* ---------- 하루치 일정 조립 ---------- */
  function layoutDay(kid, dateStr) {
    var acs = academyEvents(kid, dateStr);
    var placed = acs.map(function (e) { return { s: toMin(e.start), e: toMin(e.end) }; });
    var routines = [];
    routineDayList(kid, dateStr).forEach(function (b) {
      var s = toMin(b.start), dur = Math.max(5, Number(b.dur) || 20), e = s + dur, tries = 0, c;
      function conflict() {
        for (var i = 0; i < placed.length; i++) {
          var p = placed[i];
          if (s < p.e && p.s < e) return p;
        }
        return null;
      }
      while ((c = conflict()) && tries < 14) { s = c.e + 10; e = s + dur; tries++; }
      if (e > 22 * 60 + 30) return;
      placed.push({ s: s, e: e });
      routines.push({
        kind: 'routine', key: 'r_' + b.id, id: b.id, title: b.title,
        start: toHM(s), end: toHM(e), cat: b.cat
      });
    });
    var items = acs.concat(routines);
    items.sort(function (a, b) {
      var d = toMin(a.start) - toMin(b.start);
      if (d) return d;
      return (a.kind === 'academy' ? 0 : 1) - (b.kind === 'academy' ? 0 : 1);
    });
    return items;
  }
  function catForSubject(s) {
    s = String(s || '');
    if (s.indexOf('수학') >= 0) return 'math';
    if (s.indexOf('국어') >= 0 || s.indexOf('독서') >= 0) return 'read';
    if (s.indexOf('영어') >= 0) return 'eng';
    return 'etc';
  }
  /* 윤봄패밀리 ‘오늘 공부’ 목록 — 방학 기간(12/25~1/27)의 오늘일 때만 체크리스트에 합쳐진다 */
  function dashStudyItems(kid) {
    var st = SYNC.study;
    var arr = toArr(st && st.items ? st.items[kid] : null);
    var out = [];
    arr.forEach(function (it, idx) {
      if (!it || typeof it !== 'object') return;
      if (!String(it.text || '').trim()) return;
      out.push({
        kind: 'study', key: 's_' + it.id, idx: idx, id: it.id,
        title: it.text || '', subject: it.subjectName || '',
        cat: catForSubject(it.subjectName), start: '', end: '', done: !!it.done
      });
    });
    return out;
  }
  function fullDayItems(kid, dateStr) {
    var base = layoutDay(kid, dateStr).map(function (it) {
      it.done = isChecked(kid, dateStr, it.key);
      return it;
    });
    if (dateStr === todayStr() && dayNumOf(dateStr) > 0) {
      var st = dashStudyItems(kid);
      if (st.length) base = base.concat(st);
    }
    return base;
  }
  function dayStats(kid, dateStr) {
    var its = fullDayItems(kid, dateStr), d = 0;
    its.forEach(function (x) { if (x.done) d++; });
    return {
      total: its.length, done: d, all: its.length > 0 && d === its.length,
      pct: its.length ? Math.round(d * 100 / its.length) : 0
    };
  }
  function allClearCount(kid) {
    var c = 0;
    for (var n = 1; n <= TOTAL; n++) if (dayStats(kid, dateOfDay(n)).all) c++;
    return c;
  }
  function dayRows(kid, dateStr, opts) {
    opts = opts || {};
    var items = fullDayItems(kid, dateStr);
    items.sort(function (a, b) {
      var d = toMin(a.start || '99:99') - toMin(b.start || '99:99');
      if (d) return d;
      return (a.kind === 'study' ? 1 : 0) - (b.kind === 'study' ? 1 : 0);
    });
    if (opts.filter && opts.filter !== 'all') items = items.filter(function (x) { return x.cat === opts.filter; });
    return items;
  }

  /* ---------- 윤봄패밀리 읽기 요약 ---------- */
  function readingCount(kid, ym) {
    var rd = SYNC.reading || {};
    return toArr((rd[ym] || {})[kid]).length;
  }
  function readingSummary(kid) {
    return { dec: readingCount(kid, '2026-12'), jan: readingCount(kid, '2027-01') };
  }
  function wbList(kid) {
    var st = SYNC.study;
    var w = st && st.workbookProgress ? st.workbookProgress[kid] : null;
    return toArr(w).filter(function (x) { return x && x.name; });
  }
  function dashToday(kid) {
    var arr = toArr(SYNC.study && SYNC.study.items ? SYNC.study.items[kid] : null);
    var out = [];
    arr.forEach(function (it) {
      if (it && String(it.text || '').trim()) out.push({ text: it.text, subject: it.subjectName || '', done: !!it.done });
    });
    return out;
  }
  function catProgress(kid) {
    var keys = ['math', 'read', 'eng', 'academy', 'life'];
    var tot = {}, done = {};
    keys.forEach(function (c) { tot[c] = 0; done[c] = 0; });
    for (var n = 1; n <= TOTAL; n++) {
      var its = fullDayItems(kid, dateOfDay(n));
      its.forEach(function (it) {
        if (!Object.prototype.hasOwnProperty.call(tot, it.cat)) return;
        tot[it.cat]++;
        if (it.done) done[it.cat]++;
      });
    }
    return { tot: tot, done: done };
  }

  /* ---------- 연동 ---------- */
  function connect() {
    if (SYNC.attached) return;
    if (!window.FB || !FB.db || !FB.user || !window.firebase) return;
    SYNC.attached = true;
    try {
      var db = FB.db;
      db.ref(PATH_ACAD).on('value', function (snap) {
        SYNC.acad = snap.val() || null; SYNC.acadOk = true; SYNC.acadErr = false; SYNC.syncAt = Date.now();
        if (V.open) render();
      }, function () { SYNC.acadErr = true; if (V.open) render(); });
      db.ref(PATH_STATE + '/study').on('value', function (snap) {
        SYNC.study = snap.val() || null; SYNC.studyOk = true; SYNC.studyErr = false; SYNC.syncAt = Date.now();
        if (V.open) render();
      }, function () { SYNC.studyErr = true; if (V.open) render(); });
      db.ref(PATH_STATE + '/reading').on('value', function (snap) {
        SYNC.reading = snap.val() || null; SYNC.readOk = true; SYNC.readErr = false; SYNC.syncAt = Date.now();
        if (V.open) render();
      }, function () { SYNC.readErr = true; if (V.open) render(); });
      /* 📚 시기별 교재 전환 — 새 잎 경로만 읽는다 (윤봄패밀리와 양방향 실시간 연동) */
      db.ref(PATH_TBROAD).on('value', function (snap) {
        var v = snap.val() || {};
        SYNC.tb = v; SYNC.tbOk = true; SYNC.tbErr = false; SYNC.syncAt = Date.now();
        try { localStorage.setItem(TB_CACHE, JSON.stringify(v)); } catch (e) { }
        if (V.open) render();
      }, function () { SYNC.tbErr = true; if (V.open) render(); });
    } catch (e) { SYNC.attached = false; }
  }
  function refreshDash() {
    if (!window.FB || !FB.db || !FB.user) {
      connect();
      toast('가족 암호로 연결되면 최신 정보를 불러와요');
      return;
    }
    var db = FB.db;
    Promise.all([
      db.ref(PATH_ACAD).once('value'),
      db.ref(PATH_STATE + '/study').once('value'),
      db.ref(PATH_STATE + '/reading').once('value'),
      db.ref(PATH_TBROAD).once('value')
    ]).then(function (snaps) {
      SYNC.acad = snaps[0].val() || null; SYNC.acadOk = true; SYNC.acadErr = false;
      SYNC.study = snaps[1].val() || null; SYNC.studyOk = true; SYNC.studyErr = false;
      SYNC.reading = snaps[2].val() || null; SYNC.readOk = true; SYNC.readErr = false;
      SYNC.tb = snaps[3].val() || {}; SYNC.tbOk = true; SYNC.tbErr = false;
      try { localStorage.setItem(TB_CACHE, JSON.stringify(SYNC.tb)); } catch (e) { }
      SYNC.syncAt = Date.now();
      toast('🔄 윤봄패밀리 최신 정보로 새로고침!');
      render();
    }).catch(function () { toast('지금은 불러오지 못했어요'); });
  }
  function syncPillHtml() {
    var parts = [];
    if (SYNC.acadOk) parts.push('학원 스케줄');
    if (SYNC.studyOk) parts.push('윤봄패밀리');
    if (parts.length === 2) return '<div class="vv-sync ok">🔄 윤봄패밀리 · 학원 스케줄 연동됨</div>';
    if (parts.length === 1) return '<div class="vv-sync ok">🔄 ' + parts[0] + ' 연동됨 · 나머지 대기</div>';
    if (SYNC.attached && !(SYNC.acadErr && SYNC.studyErr && SYNC.readErr)) return '<div class="vv-sync wait">🔄 윤봄패밀리 · 학원 스케줄 연결 중…</div>';
    return '<div class="vv-sync off">🔄 오프라인 · 이 기기 기록으로 보는 중</div>';
  }

  /* ---------- 쓰기 (잎 경로만) ---------- */
  function toggleRow(el) {
    var kid = curKid();
    var kind = el.getAttribute('data-kind');
    var date = el.getAttribute('data-date');
    if (kind === 'study') {
      var id = el.getAttribute('data-id');
      var arr = toArr(SYNC.study && SYNC.study.items ? SYNC.study.items[kid] : null);
      var it = null;
      for (var i = 0; i < arr.length; i++) if (arr[i] && arr[i].id === id) { it = arr[i]; break; }
      if (!it) { toast('항목을 찾지 못했어요 · 새로고침 해 주세요'); return; }
      toggleStudy(kid, it);
      return;
    }
    var key = el.getAttribute('data-key');
    if (!key || !date) return;
    var cur = isChecked(kid, date, key);
    if (window.write) window.write('vacation/checks/' + kid + '/' + date + '/' + key, cur ? null : true);
    render();
  }
  /* 윤봄패밀리 오늘 공부: 그 아이 항목의 done 잎 하나만 쓴다 (항목 id·text 먼저 확인) */
  function toggleStudy(kid, item) {
    if (!window.FB || !FB.db || !FB.user || !FB.db.ref) {
      toast('가족 암호로 연결되면 윤봄패밀리와 함께 바뀌어요');
      return;
    }
    var next = !item.done;
    var db = FB.db;
    db.ref(PATH_STATE + '/study/items/' + kid).once('value').then(function (snap) {
      var arr = toArr(snap.val());
      var found = -1;
      for (var i = 0; i < arr.length; i++) {
        if (arr[i] && arr[i].id === item.id && String(arr[i].text || '') === String(item.text || '')) { found = i; break; }
      }
      if (found < 0) { toast('윤봄패밀리 항목이 바뀌었어요 · 새로고침 해 주세요'); refreshDash(); return; }
      return db.ref(PATH_STATE + '/study/items/' + kid + '/' + found + '/done').set(next).then(function () {
        try { arr[found].done = next; } catch (e) { }
        /* 서버 on('value') 가 돌기 전에도 바로 보이게 미러만 살짝 맞춰 둔다 */
        try {
          var cur = toArr(SYNC.study && SYNC.study.items ? SYNC.study.items[kid] : null);
          for (var j = 0; j < cur.length; j++) if (cur[j] && cur[j].id === item.id) cur[j].done = next;
        } catch (e) { }
        toast(next ? ('✓ ' + item.text + ' 완료!') : (item.text + ' · 체크 해제'));
        render();
      });
    }).catch(function () { toast('저장하지 못했어요 · 잠시 뒤 다시 해 주세요'); });
  }
  function toggleOuting(id) {
    if (!id) return;
    var on = !!outingMap()[id];
    if (window.write) window.write('vacation/outings/' + id, on ? null : true);
    render();
  }

  /* ---------- 📚 시기별 교재 전환 (2026-12-27) ----------
     · 저장: homes/6013b071e038aa90/textbook_roadmap_v1/{k1|k2}/{rowId}
         = { subject, color:'en'|'ma'|'ko'|'sc'|'pu', text, order, updatedAt }
     · 윤봄패밀리 '오늘의 기록' 아래 카드와 같은 잎 경로를 실시간으로 읽고 쓴다 (양방향 연동)
     · 처음에는 비어 있다 — 아이별 0줄이면 안내 한 줄만 · 비번 없이 바로 추가/수정/삭제 */
  function tbRows(kid) {
    var m = (SYNC.tb || {})[kid];
    var out = [];
    if (!m || typeof m !== 'object') return out;
    Object.keys(m).forEach(function (id) {
      var r = m[id]; if (!r || typeof r !== 'object') return;
      out.push({
        id: id,
        subject: String(r.subject == null ? '' : r.subject),
        color: TB_COLORS[r.color] ? r.color : 'en',
        text: String(r.text == null ? '' : r.text),
        order: Number(r.order) || 0,
        updatedAt: Number(r.updatedAt) || 0
      });
    });
    out.sort(function (a, b) { return (a.order - b.order) || (a.updatedAt - b.updatedAt); });
    return out;
  }
  function tbArrowHtml(t) {
    return String(t || '').split(/\s*(?:→|->)\s*/).map(function (p) { return esc(p); }).join('<span class="tbr-arw">→</span>');
  }
  function tbStripHtml(kid) {
    var rows = tbRows(kid);
    var h = '<div class="tbr ' + (kid === 'k2' ? 'k2' : 'k1') + '" id="vvTbStrip" aria-label="시기별 교재 전환">'
      + '<div class="tbr-hd"><b>📚 시기별 교재 전환</b><span class="tbr-sub">방학·학기 흐름</span>'
      + '<button type="button" class="tbr-add" data-vv="tb-add" aria-label="교재 전환 추가">+ 추가</button></div>';
    if (!rows.length) {
      h += '<div class="tbr-empty">아직 등록된 교재가 없어요 · + 추가를 눌러 적어 보세요!</div>';
    } else {
      h += '<div class="tbr-rows">' + rows.map(function (r) {
        return '<button type="button" class="tbr-row" data-vv="tb-edit" data-id="' + esc(r.id) + '" title="눌러서 수정·삭제">'
          + '<span class="tbr-tag c-' + r.color + '">' + esc(r.subject || '교재') + '</span>'
          + '<span class="tbr-txt">' + tbArrowHtml(r.text) + '</span></button>';
      }).join('') + '</div>';
    }
    return h + '</div>';
  }
  /* ✏️ 교재 전환 추가·수정 시트 (루틴 편집 시트와 같은 모양 · 비번 없음) */
  var TBED = { open: false, kid: null, mode: '', id: '', subject: '', text: '', color: 'en', err: '' };
  function tbLayerEl() {
    var el = document.getElementById('vvTbLv');
    if (!el) {
      el = document.createElement('div');
      el.id = 'vvTbLv'; el.className = 'vve-lv';
      document.body.appendChild(el);
    }
    return el;
  }
  function tbEditorHtml() {
    var isEdit = TBED.mode === 'edit';
    var chips = TB_COLOR_KEYS.map(function (k) {
      return '<button type="button" class="vve-chip tbr-chip c-' + k + (TBED.color === k ? ' on' : '') + '" data-vv="tb-color" data-c="' + k + '" aria-pressed="' + (TBED.color === k ? 'true' : 'false') + '">' + TB_COLORS[k] + '</button>';
    }).join('');
    return '<div class="vve-bg" data-vv="tb-close" aria-hidden="true"></div>'
      + '<div class="vve-sheet tbr-sheet" role="dialog" aria-modal="true" aria-label="시기별 교재 전환">'
      + '<div class="vve-grab" aria-hidden="true"></div>'
      + '<div class="vve-head"><div class="vve-ttl"><b>' + (isEdit ? '✏️ 교재 전환 수정' : '📚 교재 전환 추가') + '</b><small>' + kidLabel(TBED.kid || curKid()) + ' · 윤봄패밀리와 실시간으로 함께 바뀌어요</small></div>'
      + '<button type="button" class="vve-x" data-vv="tb-close" aria-label="닫기">✕</button></div>'
      + '<div class="vve-body">'
      + '<div class="vve-form tbr-form">'
      + '<label class="vve-lab" for="tbSubject">과목</label>'
      + '<input class="vve-inp" id="tbSubject" type="text" maxlength="12" autocomplete="off" placeholder="예: 영어" value="' + esc(TBED.subject) + '">'
      + '<div class="vve-lab">색상</div><div class="vve-chips tbr-chips">' + chips + '</div>'
      + '<label class="vve-lab" for="tbText">교재 흐름</label>'
      + '<input class="vve-inp" id="tbText" type="text" maxlength="160" autocomplete="off" placeholder="예: ~1/15 하루그래머 → 1/18~ EBS 영문법 → 2월 단어장" value="' + esc(TBED.text) + '">'
      + '<div class="vve-ferr" id="tbErr">' + esc(TBED.err) + '</div>'
      + '<div class="vve-fbtns"><button type="button" class="vve-save" data-vv="tb-save">저장</button>'
      + (isEdit ? '<button type="button" class="vve-cancel tbr-del" data-vv="tb-del">삭제</button>' : '')
      + '<button type="button" class="vve-cancel" data-vv="tb-close">취소</button></div>'
      + '</div></div></div>';
  }
  function tbRenderEditor() { tbLayerEl().innerHTML = tbEditorHtml(); }
  function tbOpenEditor(mode, id) {
    if (!V.open || !window.S || !S.who) return;
    var kid = curKid(), cur = null;
    if (mode === 'edit') tbRows(kid).forEach(function (r) { if (r.id === id) cur = r; });
    if (mode === 'edit' && !cur) return;
    TBED.open = true; TBED.kid = kid; TBED.mode = (mode === 'edit') ? 'edit' : 'add';
    TBED.id = cur ? cur.id : ''; TBED.subject = cur ? cur.subject : ''; TBED.text = cur ? cur.text : '';
    TBED.color = cur ? cur.color : 'en'; TBED.err = '';
    tbLayerEl().classList.add('on');
    tbRenderEditor();
    document.body.style.overflow = 'hidden';
    if (TBED.mode === 'add') setTimeout(function () { var s = document.getElementById('tbSubject'); if (s) { try { s.focus(); } catch (e) { } } }, 150);
  }
  function tbCloseEditor() {
    if (!TBED.open) return;
    TBED.open = false; TBED.id = ''; TBED.err = '';
    var el = document.getElementById('vvTbLv');
    if (el) { el.classList.remove('on'); el.innerHTML = ''; }
    document.body.style.overflow = V.open ? 'hidden' : '';
  }
  /* 잎 경로 하나에만 쓴다: textbook_roadmap_v1/{kid}/{rowId} (row === null 이면 삭제) */
  function tbWrite(kid, id, row, done) {
    if (!window.FB || !FB.db || !FB.user) { toast('가족 암호로 연결되면 저장돼요'); if (done) done(false); return; }
    try {
      var ref = FB.db.ref(PATH_TBROAD + '/' + kid + '/' + id);
      var p = (row === null) ? ref.remove() : ref.set(row);
      p.then(function () {
        if (!SYNC.tb || typeof SYNC.tb !== 'object') SYNC.tb = {};
        if (!SYNC.tb[kid] || typeof SYNC.tb[kid] !== 'object') SYNC.tb[kid] = {};
        if (row === null) delete SYNC.tb[kid][id]; else SYNC.tb[kid][id] = row;
        try { localStorage.setItem(TB_CACHE, JSON.stringify(SYNC.tb)); } catch (e) { }
        if (V.open) render();
        if (done) done(true);
      }).catch(function () { toast('저장하지 못했어요 · 잠시 뒤 다시 해 주세요'); if (done) done(false); });
    } catch (e) { toast('저장하지 못했어요 · 잠시 뒤 다시 해 주세요'); if (done) done(false); }
  }
  function tbSaveForm() {
    var kid = TBED.kid || curKid();
    var subjEl = document.getElementById('tbSubject'), txtEl = document.getElementById('tbText');
    var subject = subjEl ? String(subjEl.value || '').replace(/\s+/g, ' ').trim().slice(0, 12) : '';
    var text = txtEl ? String(txtEl.value || '').replace(/\s+/g, ' ').trim().slice(0, 160) : '';
    var color = TB_COLORS[TBED.color] ? TBED.color : 'en';
    if (!subject) { TBED.err = '과목을 적어 주세요'; tbRenderEditor(); var s1 = document.getElementById('tbSubject'); if (s1) { try { s1.focus(); } catch (e) { } } return; }
    if (!text) { TBED.err = '교재 흐름을 적어 주세요'; tbRenderEditor(); var s2 = document.getElementById('tbText'); if (s2) { try { s2.focus(); } catch (e) { } } return; }
    var isEdit = (TBED.mode === 'edit' && TBED.id);
    var rows = tbRows(kid), order = 1, cur = null;
    if (isEdit) { rows.forEach(function (r) { if (r.id === TBED.id) cur = r; }); order = cur ? (Number(cur.order) || 0) : (rows.length + 1); }
    else { rows.forEach(function (r) { order = Math.max(order, (Number(r.order) || 0) + 1); }); }
    var id = isEdit ? TBED.id : ('r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6));
    var row = { subject: subject, color: color, text: text, order: order, updatedAt: Date.now() };
    tbWrite(kid, id, row, function (ok) {
      if (!ok) return;
      tbCloseEditor();
      toast(isEdit ? '✏️ 저장했어요' : '📚 「' + subject + '」 추가했어요');
    });
  }
  function tbDeleteRow() {
    if (TBED.mode !== 'edit' || !TBED.id) return;
    var kid = TBED.kid || curKid(), cur = null;
    tbRows(kid).forEach(function (r) { if (r.id === TBED.id) cur = r; });
    if (!cur) return;
    if (typeof window.confirm === 'function' && !window.confirm('「' + (cur.subject || '교재') + '」 교재 전환을 삭제할까요?')) return;
    var id = TBED.id, nm = cur.subject || '교재';
    tbWrite(kid, id, null, function (ok) {
      if (!ok) return;
      tbCloseEditor();
      toast('🗑 「' + nm + '」 삭제했어요');
    });
  }
  function tbEditorAction(a, el) {
    if (a === 'tb-close') { tbCloseEditor(); return; }
    if (a === 'tb-add') { tbOpenEditor('add'); return; }
    if (a === 'tb-edit') { tbOpenEditor('edit', el.getAttribute('data-id')); return; }
    if (a === 'tb-color') {
      var c = el.getAttribute('data-c');
      TBED.color = TB_COLORS[c] ? c : 'en';
      var w = tbLayerEl().querySelector('.tbr-chips');
      if (w) Array.prototype.forEach.call(w.querySelectorAll('.vve-chip'), function (b) {
        var on = b.getAttribute('data-c') === TBED.color;
        b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      return;
    }
    if (a === 'tb-save') { tbSaveForm(); return; }
    if (a === 'tb-del') { tbDeleteRow(); return; }
  }

  /* ---------- 📚 독서·한줄평 (윤봄패밀리 독서리스트 읽기 전용 + 전용 잎 경로 bookReviews) ----------
     · 책 목록: state/reading/<YYYY-MM>/<k1|k2> = [{ id,title,author,cover,date }] — 읽기만 한다 (쓰기 금지)
     · 한줄평: vacation/bookReviews/<kid>/<safeBookKey> = { stars:1..5, text, updatedAt } — 이 잎만 쓴다
     · 방학 독서: 2026-12 · 2027-01 부터 (그 뒤 데이터가 있는 달은 자동으로 더한다 · 2026-11 이전은 윤봄패밀리에서) */
  var READ_FROM = '2026-12';
  var READ_WORDS = { 1: '아쉬워요', 2: '그저 그래요', 3: '괜찮아요', 4: '좋아요!', 5: '최고예요!' };
  function ymLabel(ym) {
    var m = String(ym || '').slice(5, 7);
    return (Number(m) || 0) + '월';
  }
  function readMonths() {
    var rd = SYNC.reading || {}, seen = {}, out = [];
    function add(ym) { if (!ym || seen[ym]) return; seen[ym] = 1; out.push(ym); }
    add('2026-12'); add('2027-01');
    var cur = todayStr().slice(0, 7);
    if (cur >= READ_FROM) add(cur);
    Object.keys(rd).forEach(function (ym) {
      if (!/^\d{4}-\d{2}$/.test(ym) || ym < READ_FROM) return;
      var m = rd[ym] || {};
      if (toArr(m.k1).length || toArr(m.k2).length) add(ym);
    });
    return out.sort();
  }
  function safeCover(u) {
    var s = String(u == null ? '' : u).trim();
    if (!/^https:\/\//i.test(s)) return '';
    try {
      var uo = new URL(s);
      return (uo.protocol === 'https:' && uo.hostname) ? s : '';
    } catch (e) { return ''; }
  }
  function safeBookKey(b, ym, idx) {
    var id = String(b && b.id != null ? b.id : '').replace(/[^0-9A-Za-z_-]/g, '_').replace(/_+/g, '_')
      .replace(/^_+|_+$/g, '').slice(0, 60);
    if (id) return id;
    var base = String((b && b.title) || '') + '|' + String((b && b.date) || ym || '') + '|' + idx, h = 0;
    for (var k = 0; k < base.length; k++) h = ((h * 31) + base.charCodeAt(k)) | 0;
    return 'bk_' + Math.abs(h).toString(36) + '_' + idx;
  }
  function readBooks(kid, ym) {
    var rd = SYNC.reading || {};
    var arr = toArr((rd[ym] || {})[kid]), out = [];
    arr.forEach(function (b, i) {
      if (!b || typeof b !== 'object') return;
      var title = String(b.title == null ? '' : b.title).trim();
      if (!title) return;
      out.push({
        key: safeBookKey(b, ym, i), ym: ym, title: title,
        author: String(b.author == null ? '' : b.author).trim(),
        cover: safeCover(b.cover), date: String(b.date || '')
      });
    });
    return out;
  }
  function readAllBooks(kid) {
    var out = [];
    readMonths().forEach(function (ym) { out = out.concat(readBooks(kid, ym)); });
    return out;
  }
  function bookReviewMap(kid) {
    var m = (vacRoot().bookReviews || {})[kid];
    return (m && typeof m === 'object') ? m : {};
  }
  function reviewOf(kid, key) {
    var r = bookReviewMap(kid)[key];
    if (!r || typeof r !== 'object') return null;
    var stars = Math.round(Number(r.stars));
    if (!(stars >= 1 && stars <= 5)) stars = 0;
    var text = String(r.text == null ? '' : r.text).trim();
    if (!stars && !text) return null;
    return { stars: stars, text: text, updatedAt: Number(r.updatedAt) || 0 };
  }
  function reviewPath(kid, key) { return 'vacation/bookReviews/' + kid + '/' + key; }
  function readStats(kid) {
    var books = readAllBooks(kid), rev = 0, rated = 0, sum = 0;
    books.forEach(function (b) {
      var r = reviewOf(kid, b.key);
      if (!r) return;
      rev++;
      if (r.stars) { rated++; sum += r.stars; }
    });
    return { books: books.length, reviews: rev, rated: rated, avg: rated ? Math.round(sum * 10 / rated) / 10 : 0 };
  }
  function starsHtml(n) {
    var s = '<span class="vv-stars" aria-label="별점 ' + n + '점">';
    for (var i = 1; i <= 5; i++) s += '<i' + (i <= n ? ' class="on"' : '') + '>★</i>';
    return s + '</span>';
  }
  function bookCoverHtml(cover, alt) {
    return '<div class="vv-bcover' + (cover ? '' : ' noimg') + '">'
      + (cover ? '<img class="vv-bimg" src="' + esc(cover) + '" alt="' + esc(alt || '') + '" loading="lazy" referrerpolicy="no-referrer">' : '')
      + '<span class="vv-bfall" aria-hidden="true">📕</span></div>';
  }
  /* ---------- 📚 원목 독서 트래커 책장 (아이보리 배경 · 8칸 × 4줄 = 32칸부터 · 8칸(한 줄) 단위 자동 확장) ----------
     · 채워진 칸: 세로 제목 + 작은 세로 저자 + 하단 월 띠(12 / 1) + 한줄평 쓴 책은 금빛 ★
     · 빈 칸: 하얀 책등 자리 (#FFFFFF · 연한 우드 테두리 · 칸마다 조금씩 다른 높이) — 누르면 안내 토스트
     · 책등 색(agit-v61): 실제 책 표지에서 뽑은 색(SPINE_COLOR_ROWS)을 먼저 쓰고, 새 책은 표지 샘플링(CORS 허용 시),
       그래도 안 되면 해시 팔레트 — 높이는 책 key/제목 해시로 결정적 배정 (새로 그려도 같은 책은 같은 책등) */
  var SPINE_PAL = [
    ['#6B3438', '#FFF6EA', '#D9C4BC'], ['#1F5F42', '#FFF6EA', '#C5CFBE'], ['#EFE7D8', '#5A4632', '#766552'], ['#536E88', '#FFF6EA', '#F3ECE3'],
    ['#4F6E5B', '#FFF6EA', '#EAE6D9'], ['#A85440', '#FFF6EA', '#FAECE0'], ['#263B58', '#FFF6EA', '#C7C5C4'], ['#8F6B22', '#FFF9EC', '#FCF5E6'],
    ['#8F5F65', '#FFF6EA', '#F8EDE2'], ['#383C42', '#FFF6EA', '#CBC6BE'], ['#7A5C3E', '#FFF6EA', '#E8DCCD'], ['#3F6B75', '#FFF6EA', '#E4E3DA']
  ];
  /* 2026-12-22: 2026-12 윤이 13권 + 봄이 10권 + 참고 2026-11 7권 = 30권 표지를 실제로 내려받아 PIL 로 대표색을 뽑고 눈으로 대조한 값
     [책 id, 정규화 제목(공백 제거), 책등 배경, 하단 띠, 제목 글자, 띠 글자, 저자 글자] — 글자 대비는 모두 WCAG 4.5:1 이상 */
  var SPINE_COLOR_ROWS = [
    ['rdmx3wguudcq5', '의자게임', '#6B4B3F', '#AE3B34', '#FFF8EE', '#FFF6E6', '#EAD8CB'],
    ['rdmxb8sx833w7', '셜록홈스', '#5C4A3B', '#9E5A55', '#FFF6E8', '#FFF8F0', '#E6D3C1'],
    ['rdmxb98xs17ka', '책먹는여우', '#F0E070', '#E07A3E', '#33241A', '#2E1A0C', '#5B3D24'],
    ['rdmxd1b1npm1m', '플렌더스의개', '#47785F', '#D9B274', '#FFFFFF', '#3A2D18', '#EDF6EF'],
    ['rdmxfu4sdhabv', '셋중하나는외롭다', '#E8BFC8', '#3F6B49', '#3E2C39', '#F4FAF0', '#6B4A55'],
    ['rdmxjzjhzgspu', '수상한이웃집시노다1', '#1E78B4', '#F2C463', '#FFFFFF', '#3A2A10', '#F7FBFF'],
    ['rdmxoc4v7f728', '수상한이웃집시노다3', '#BC4D28', '#2F7578', '#FFFFFF', '#F2FAF8', '#FFF6EE'],
    ['rdmxpvl2souom', '수상한이웃집시노다6', '#E8A33C', '#C7471E', '#33200E', '#FFF6EA', '#4A2E10'],
    ['rdmxrce8nmgte', '폭풍의언덕', '#A82A6B', '#F2D3DC', '#FFFFFF', '#6E1B49', '#FAD9E6'],
    ['rdmxrcekk07wa', '말하지않으면', '#7FBF93', '#E292A8', '#123326', '#3F1520', '#1F4435'],
    ['rdmxtkvmd1znr', '장화홍련전', '#8E4E77', '#EFB2CB', '#FFFFFF', '#5A2040', '#F8DDEC'],
    ['rdmxvir10h3va', '사랑은초록', '#3CBCEE', '#F49AB0', '#0E2C3E', '#431622', '#10384D'],
    ['rdmxyhakr5cdi', '시간고양이6', '#4E71AA', '#CFE2F3', '#FFFFFF', '#24395B', '#F3F7FD'],
    ['rdmxd4h0z054r', '갈라진우리나라한구전쟁', '#F1E8D9', '#9C4B33', '#2B2118', '#FFF6EA', '#5B4A3A'],
    ['rdmxd4wjwtkfw', '별일없는수요일', '#9ACFDF', '#44707D', '#173A46', '#F4FBFC', '#1D414E'],
    ['rdmxduicz7m1y', '마다니만한축구선는없어', '#3E7C45', '#CBD45B', '#FFFFFF', '#26330F', '#EEF8EA'],
    ['rdmxduj1s1i2y', '새로운조선을꿈꾼영조와정조', '#274B7A', '#D9B45C', '#FFFFFF', '#3A2B0E', '#D6E2F4'],
    ['rdmxgq3yggpd0', '금니아니고똥니', '#F7E01C', '#15796F', '#26200E', '#FFFFFF', '#3A3212'],
    ['rdmxvirf7y4pm', '지는건싫어', '#D9231F', '#F7E21A', '#FFFFFF', '#3A1208', '#FFF3E8'],
    ['rdmxwff5uexfv', '가만히들어주었었어', '#7FCBD2', '#C43A5E', '#163C40', '#FFFFFF', '#1B464B'],
    ['rdmxwfg2kwwst', '소원팔찌소동', '#145A7C', '#CFD24C', '#FFFFFF', '#1E2A12', '#CFE4EE'],
    ['rdmxxus3n42qe', '동전먹는고양이', '#7EA9CF', '#8A6A44', '#172B42', '#FFF6E8', '#1E3550'],
    ['rdmxxvjk3lj55', '바삭바삭갈매기', '#7FA37B', '#D9B25E', '#1E2E1C', '#2E200C', '#1D331E'],
    ['rdmwmo54dsoo3', '못갖춘마디', '#6E6187', '#E0A57B', '#FFFFFF', '#3A2312', '#F1E9F8'],
    ['rdmwx7te2eyro', '요괴객주호원각', '#2E3A7A', '#C9A45A', '#FFFFFF', '#2A1C0A', '#C9D2F2'],
    ['rdmwx7tq8fs18', '비로와호랑할배', '#4A9FBF', '#F48274', '#0C2C3C', '#45180F', '#0B2B3A'],
    ['rdmwx7ubacxgy', '미지와무지', '#86B8DE', '#3F5794', '#172F4C', '#F4F8FF', '#1C3757'],
    ['rdmwzlp76gaxr', '너의운명은', '#6E5478', '#EFE6D6', '#FFFFFF', '#3E2C46', '#E9DCEF'],
    ['rdmwx7uuy9f7j', '뭐든지해드림!', '#C8443E', '#BFE3CF', '#FFFFFF', '#1F4A38', '#FFF5F2'],
    ['rdmwzlunhoile', '고민뻥차요구르트', '#F2DE6A', '#86C5E6', '#2C230E', '#173447', '#4A3A16']
  ];
  var SPINE_COLORS = {}, SPINE_TITLE_COLORS = {};
  SPINE_COLOR_ROWS.forEach(function (r) {
    var o = { bg: r[2], band: r[3], fg: r[4], bandFg: r[5], sub: r[6] };
    SPINE_COLORS[r[0]] = o; SPINE_TITLE_COLORS[r[1]] = o;
  });
  var SPINE_SAMPLED = {}, SPINE_COVERS = {}, SPINE_TRY = {};
  function spineTitleKey(title) { return String(title || '').replace(/\s+/g, ''); }
  /* 2026-12-22 (agit-v62): 알라딘 실제 책등(옆면) 스캔 사진 — 공개 주소 https://image.aladin.co.kr/product/<p>/<q>/spineflip/<code>_d.jpg
     (HTTP 200 image/jpeg · 1KB 초과 · 가로<세로 검증 완료, 눈으로 실제 책등 대조 완료). 2026-12 윤이 13권 + 봄이 10권 + 2026-11 7권 중 29권.
     '플렌더스의 개'(rdmxd1b1npm1m)는 알라딘에 책등 이미지가 없어 기존 표지색 CSS 책등으로 깔끔하게 폴백한다.
     agit-v65: 봄이(k2) 12권(2026-12 10권 + 2026-11 2권)만 고화질 원본 /Spine/<code>_d.jpg (HTTP 200 image/jpeg · 높이 1000px 검증)로 교체.
     윤이(k1) URL 은 기존 /spineflip/ 그대로 유지. 봄이 고화질 책등 실패 시 같은 책의 spineflip → CSS 책등 순으로 폴백한다.
     [책 id, 정규화 제목(공백 제거), 책등 이미지 URL] */
  var SPINE_IMG_ROWS = [
    ['rdmx3wguudcq5', '의자게임', 'https://image.aladin.co.kr/product/39665/60/spineflip/8949136058_d.jpg'],
    ['rdmxb8sx833w7', '셜록홈스', 'https://image.aladin.co.kr/product/26994/30/spineflip/8977955742_d.jpg'],
    ['rdmxb98xs17ka', '책먹는여우', 'https://image.aladin.co.kr/product/30/17/spineflip/8934908068_d.jpg'],
    ['rdmxfu4sdhabv', '셋중하나는외롭다', 'https://image.aladin.co.kr/product/27045/32/spineflip/8962472481_d.jpg'],
    ['rdmxjzjhzgspu', '수상한이웃집시노다1', 'https://image.aladin.co.kr/product/31864/57/spineflip/k812833425_d.jpg'],
    ['rdmxoc4v7f728', '수상한이웃집시노다3', 'https://image.aladin.co.kr/product/34031/2/spineflip/k792931163_d.jpg'],
    ['rdmxpvl2souom', '수상한이웃집시노다6', 'https://image.aladin.co.kr/product/34918/96/spineflip/k492933358_d.jpg'],
    ['rdmxrce8nmgte', '폭풍의언덕', 'https://image.aladin.co.kr/product/33325/43/spineflip/8965795648_d.jpg'],
    ['rdmxrcekk07wa', '말하지않으면', 'https://image.aladin.co.kr/product/39740/70/spineflip/k292130902_d.jpg'],
    ['rdmxtkvmd1znr', '장화홍련전', 'https://image.aladin.co.kr/product/30083/58/spineflip/k932839477_d.jpg'],
    ['rdmxvir10h3va', '사랑은초록', 'https://image.aladin.co.kr/product/34093/57/spineflip/8936443348_d.jpg'],
    ['rdmxyhakr5cdi', '시간고양이6', 'https://image.aladin.co.kr/product/35854/65/spineflip/k152037476_d.jpg'],
    ['rdmxd4h0z054r', '갈라진우리나라한구전쟁', 'https://image.aladin.co.kr/product/25871/62/Spine/896591390x_d.jpg'],
    ['rdmxd4wjwtkfw', '별일없는수요일', 'https://image.aladin.co.kr/product/37062/8/Spine/894647503x_d.jpg'],
    ['rdmxduicz7m1y', '마다니만한축구선는없어', 'https://image.aladin.co.kr/product/32472/22/Spine/k612935401_d.jpg'],
    ['rdmxduj1s1i2y', '새로운조선을꿈꾼영조와정조', 'https://image.aladin.co.kr/product/23798/32/Spine/8965913861_d.jpg'],
    ['rdmxgq3yggpd0', '금니아니고똥니', 'https://image.aladin.co.kr/product/24146/7/Spine/8962472201_d.jpg'],
    ['rdmxvirf7y4pm', '지는건싫어', 'https://image.aladin.co.kr/product/33711/28/Spine/k472939449_d.jpg'],
    ['rdmxwff5uexfv', '가만히들어주었었어', 'https://image.aladin.co.kr/product/18963/28/Spine/896635100x_d.jpg'],
    ['rdmxwfg2kwwst', '소원팔찌소동', 'https://image.aladin.co.kr/product/32848/80/Spine/k892936815_d.jpg'],
    ['rdmxxus3n42qe', '동전먹는고양이', 'https://image.aladin.co.kr/product/29787/78/Spine/8962682710_d.jpg'],
    ['rdmxxvjk3lj55', '바삭바삭갈매기', 'https://image.aladin.co.kr/product/4956/1/Spine/8970947272_d.jpg'],
    ['rdmwmo54dsoo3', '못갖춘마디', 'https://image.aladin.co.kr/product/37563/88/spineflip/k302032522_d.jpg'],
    ['rdmwx7te2eyro', '요괴객주호원각', 'https://image.aladin.co.kr/product/38563/72/spineflip/8949124874_d.jpg'],
    ['rdmwx7tq8fs18', '비로와호랑할배', 'https://image.aladin.co.kr/product/36812/93/spineflip/8932044201_d.jpg'],
    ['rdmwx7ubacxgy', '미지와무지', 'https://image.aladin.co.kr/product/39127/99/spineflip/k022137453_d.jpg'],
    ['rdmwzlp76gaxr', '너의운명은', 'https://image.aladin.co.kr/product/25019/14/spineflip/k912632825_d.jpg'],
    ['rdmwx7uuy9f7j', '뭐든지해드림!', 'https://image.aladin.co.kr/product/40033/21/Spine/8901300532_d.jpg'],
    ['rdmwzlunhoile', '고민뻥차요구르트', 'https://image.aladin.co.kr/product/38405/48/Spine/k962135280_d.jpg']
  ];
  var SPINE_IMGS = {}, SPINE_TITLE_IMGS = {}, SPINE_FLIP_FALLBACKS = {}, SPINE_IMG_FAIL = {};
  SPINE_IMG_ROWS.forEach(function (r) {
    SPINE_IMGS[r[0]] = r[2]; SPINE_TITLE_IMGS[r[1]] = r[2];
    if (r[2].indexOf('/Spine/') >= 0) SPINE_FLIP_FALLBACKS[r[0]] = r[2].replace('/Spine/', '/spineflip/');
  });
  /* 알라딘 표지 주소(cover500 등)를 가진 새 책은 책등 주소(spineflip)를 자동으로 만들어 시도하고, 없으면 onerror 로 CSS 책등 폴백 */
  function spineImgFromCover(cover) {
    var m = /^https?:\/\/image\.aladin\.co\.kr\/product\/(\d+)\/(\d+)\/(?:cover\d*|cover)\/([A-Za-z0-9]+?)(?:_\d+)?\.jpg/i.exec(String(cover || ''));
    if (!m) return '';
    return 'https://image.aladin.co.kr/product/' + m[1] + '/' + m[2] + '/spineflip/' + m[3].toLowerCase() + '_d.jpg';
  }
  function spineImgOf(b) {
    if (!b || SPINE_IMG_FAIL[b.key]) return '';
    return SPINE_IMGS[b.key] || SPINE_TITLE_IMGS[spineTitleKey(b.title)] || spineImgFromCover(b.cover) || '';
  }
  function spineHash(s) {
    var t = String(s || ''), h = 7;
    for (var i = 0; i < t.length; i++) h = ((h * 31) + t.charCodeAt(i)) | 0;
    return Math.abs(h);
  }
  function spinePal(b) { return SPINE_PAL[spineHash((b.key || '') + '|' + (b.title || '')) % SPINE_PAL.length]; }
  function spineHex(r, g, b) {
    function h2(v) { v = Math.max(0, Math.min(255, Math.round(v))).toString(16); return v.length < 2 ? '0' + v : v; }
    return '#' + h2(r) + h2(g) + h2(b);
  }
  function spineRgb(hex) {
    var t = String(hex || '').replace('#', '');
    if (t.length !== 6) return [0, 0, 0];
    return [parseInt(t.slice(0, 2), 16) || 0, parseInt(t.slice(2, 4), 16) || 0, parseInt(t.slice(4, 6), 16) || 0];
  }
  function spineMix(a, b, t) {
    var A = spineRgb(a), B = spineRgb(b);
    return spineHex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t);
  }
  function spineContrast(a, b) {
    function L(h) {
      var c = spineRgb(h).map(function (v) {
        v = v / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
    }
    var x = L(a), y = L(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }
  /* 글자색을 지키려고 배경·띠 색을 대비 4.5:1 이 될 때까지 조금씩 어둡게/밝게 */
  function spineTweak(hex, keep, ratio) {
    var to = keep === '#FFFFFF' ? '#000000' : '#FFFFFF', c = hex, i;
    for (i = 1; i <= 24; i++) { c = spineMix(hex, to, i * 0.035); if (spineContrast(keep, c) >= ratio) break; }
    return c;
  }
  function spineColorFromPixels(px) {
    var bins = {}, n = 0, i;
    for (i = 0; i < px.length; i += 4) {
      if (px[i + 3] < 128) continue;
      var r = px[i], g = px[i + 1], b = px[i + 2];
      var mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      var s = mx ? (mx - mn) / mx : 0, l = (mx + mn) / 510;
      if (l > 0.86 || l < 0.10 || s < 0.16) continue;
      var k = (r >> 5) + ',' + (g >> 5) + ',' + (b >> 5);
      var o = bins[k] || (bins[k] = { r: 0, g: 0, b: 0, n: 0, s: 0 });
      o.r += r; o.g += g; o.b += b; o.n++; o.s += s; n++;
    }
    if (!n) return null;
    var arr = [], kk;
    for (kk in bins) { var o2 = bins[kk]; arr.push({ c: [o2.r / o2.n, o2.g / o2.n, o2.b / o2.n], n: o2.n, s: o2.s / o2.n }); }
    arr.sort(function (x, y) { return (y.n * (0.5 + y.s)) - (x.n * (0.5 + x.s)); });
    var bg = spineHex(arr[0].c[0], arr[0].c[1], arr[0].c[2]);
    var fg = '#FFFFFF';
    if (spineContrast(fg, bg) < 4.6) {
      if (spineContrast('#221C18', bg) >= 5.2) fg = '#221C18';
      else bg = spineTweak(bg, fg, 4.6);
    }
    var bc = arr[0].c, band = spineMix(bg, '#000000', 0.3), bestD = 0, j;
    for (j = 1; j < arr.length; j++) {
      var c2 = arr[j].c, d = Math.abs(c2[0] - bc[0]) + Math.abs(c2[1] - bc[1]) + Math.abs(c2[2] - bc[2]);
      if (d > bestD) { bestD = d; band = spineHex(c2[0], c2[1], c2[2]); }
    }
    if (bestD < 70) band = spineMix(bg, '#000000', 0.3);
    var bf = spineContrast('#FFFFFF', band) >= spineContrast('#221C18', band) ? '#FFFFFF' : '#221C18';
    if (spineContrast(bf, band) < 4.5) band = spineTweak(band, bf, 4.5);
    var sub = spineMix(fg, bg, 0.22);
    if (spineContrast(sub, bg) < 4.5) sub = spineMix(fg, bg, 0.1);
    return { bg: bg, band: band, fg: fg, bandFg: bf, sub: sub };
  }
  function spineColorsOf(b) {
    return SPINE_COLORS[b.key] || SPINE_TITLE_COLORS[spineTitleKey(b.title)] || SPINE_SAMPLED[b.key] || null;
  }
  function spineApply(el, c) {
    if (!el || !el.style || !c) return;
    try {
      el.style.setProperty('--c', c.bg); el.style.setProperty('--tx', c.fg); el.style.setProperty('--sub', c.sub);
      el.style.setProperty('--b', c.band); el.style.setProperty('--bf', c.bandFg);
      if (el.classList) el.classList.remove('vv-cov');
    } catch (e) { }
  }
  /* 표지 서버가 CORS 를 허용할 때만(알라딘 등) 캔버스로 표지 대표색을 읽어 책등에 입힌다. 막힌 곳(교보북클럽 등)은 해시 팔레트 그대로 */
  function spineSampleAll() {
    var els;
    try { els = document.querySelectorAll('.vv-spine.vv-cov'); } catch (e) { return; }
    for (var i = 0; i < els.length; i++) {
      var el = els[i], key = el.getAttribute('data-key') || '';
      if (SPINE_SAMPLED[key]) { spineApply(el, SPINE_SAMPLED[key]); continue; }
      var src = SPINE_COVERS[key];
      if (!src || SPINE_TRY[key]) continue;
      SPINE_TRY[key] = 1;
      (function (k, u) {
        try {
          var img = new Image();
          img.crossOrigin = 'anonymous';
          img.referrerPolicy = 'no-referrer';
          img.onload = function () {
            try {
              var cv = document.createElement('canvas'); cv.width = 20; cv.height = 28;
              var cx = cv.getContext('2d');
              if (!cx) return;
              cx.drawImage(img, 0, 0, 20, 28);
              var c = spineColorFromPixels(cx.getImageData(0, 0, 20, 28).data);
              if (!c) return;
              SPINE_SAMPLED[k] = c;
              var list = document.querySelectorAll('.vv-spine.vv-cov');
              for (var j = 0; j < list.length; j++) if (list[j].getAttribute('data-key') === k) spineApply(list[j], c);
            } catch (e) { }
          };
          img.onerror = function () { };
          img.src = u;
        } catch (e2) { }
      })(key, src);
    }
  }
  function spineTitleCls(title) { var n = spineTitleKey(title).length; return n >= 13 ? ' xxlong' : (n >= 11 ? ' xlong' : (n >= 8 ? ' long' : '')); }
  /* agit-v63: 알라딘 실제 책등 사진이 위아래 잘림 없이 100% 보이도록 선반을 길쭉하게(240~264px) — 책마다 10~20px 자연스러운 키 차이 */
  function spineHeight(b, cI) {
    var len = spineTitleKey(b.title).length, h = spineHash((b.key || '') + '|' + cI);
    if (len >= 13) return 264;
    if (len >= 11) return 258 + (h % 5);
    if (len >= 8) return 248 + (h % 9);
    return 240 + (h % 16);
  }
  /* 책등에는 공백을 빼고 세로로 꽂는다 — 고딕 세로 조판(글자 폭 + 자간) 기준으로 칸 높이에 들어가는 글자수만큼 보여 주고 넘치면 깔끔히 … */
  var SPINE_FONT = { '': [13.2, 0.4], ' long': [11.8, 0.35], ' xlong': [10.4, 0.25], ' xxlong': [9.4, 0.1] };
  function spineTitleText(title, cls, bodyH) {
    var t = spineTitleKey(title), f = SPINE_FONT[cls] || SPINE_FONT[''], adv = f[0] + f[1];
    var cap = Math.max(1, Math.floor((bodyH - 2 + f[1]) / adv));
    return t.length > cap ? (t.slice(0, Math.max(1, cap - 1)) + '…') : t;
  }
  function spineAuthorText(author, bodyH) {
    var t = String(author || '').replace(/\s+/g, ' ').trim();
    var cap = Math.max(1, Math.floor((bodyH - 2 + 0.15) / 8.75));
    return t.length > cap ? (t.slice(0, Math.max(1, cap - 1)) + '…') : t;
  }
  function shelfSlots(n) { return Math.max(32, Math.ceil(n / 8) * 8); }
  /* agit-v64: 선반 위 책등을 1px 틈으로 빈틈없이 밀착 — 실제 책등은 원본 비율 폭(natW/natH×높이)을
     21~34px 로 살짝 도톰하게 보정해 얇은 그림책도 잘 보이게, 빈 하얀 책등 칸은 22px 고정폭
     agit-v65: 윤이(k1) 는 기존 최소 21px 그대로(1줄 13권 보존), 봄이(k2) 는 고화질 Spine(1000px) 책등
     agit-v66: 봄이(k2) 는 고정 최소 폭 25px 대신 원본 비율(natW/natH × 높이)의 '최대 2배'(13~25px)로 계산!
     윤이(k1) 는 기존 21~34px 로직 그대로. 로드 전 초기 기본 폭은 봄이 14px · 윤이 21px */
  var SPINE_MIN_W = 21, SPINE_MAX_W = 34, SPINE_CSS_W = 26, SPINE_SLOT_W = 22, SPINE_GAP = 1;
  var SPINE_K2_DEFAULT_W = 14, SPINE_K2_MIN_W = 13, SPINE_K2_SCALE = 2.0;
  var SPINE_RATIO = {};   /* data-key -> naturalWidth / naturalHeight (책등 사진 로드 후 기록) */
  function spineBaseW(who) { return who === 'k2' ? SPINE_K2_DEFAULT_W : SPINE_MIN_W; }
  function spineWidthFor(who, r, hh) {
    if (who === 'k2') return Math.max(SPINE_K2_MIN_W, Math.min(SPINE_MAX_W, Math.round(r * hh * SPINE_K2_SCALE)));
    return Math.max(SPINE_MIN_W, Math.min(SPINE_MAX_W, Math.round(r * hh)));
  }
  function spineWidthOf(b, hh, simg, who) {
    if (!simg) return SPINE_CSS_W;
    var r = SPINE_RATIO[b.key];
    if (!r) return spineBaseW(who);
    return spineWidthFor(who, r, hh);
  }
  function shelfItemWidth(el) {
    if (el.classList.contains('vv-slot')) return SPINE_SLOT_W;
    var w = parseFloat(el.style.getPropertyValue('--w'));
    return isNaN(w) ? SPINE_CSS_W : w;
  }
  /* 책 + 빈 칸을 선반 가로 폭에 맞춰 왼쪽부터 찰싹 채우고 넘치면 다음 선반 줄(.vv-wrow)로 내린다 */
  function layoutShelf(wood) {
    if (!wood || !wood.querySelector) return;
    var items = Array.prototype.slice.call(wood.querySelectorAll('.vv-spine, .vv-slot'));
    if (!items.length) return;
    var g0 = wood.querySelector('.vv-wgrid');
    if (!g0) return;
    var cs = window.getComputedStyle(g0);
    var avail = g0.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
    if (!(avail > 80)) avail = 300;
    var rows = [], cur = [], used = 0;
    items.forEach(function (el) {
      var w = shelfItemWidth(el);
      var need = cur.length ? (used + SPINE_GAP + w) : w;
      if (cur.length && need > avail + 0.5) { rows.push(cur); cur = []; used = 0; need = w; }
      cur.push(el); used = need;
    });
    if (cur.length) rows.push(cur);
    var frag = document.createDocumentFragment();
    rows.forEach(function (row) {
      var wr = document.createElement('div'); wr.className = 'vv-wrow';
      var wg = document.createElement('div'); wg.className = 'vv-wgrid';
      row.forEach(function (el) { wg.appendChild(el); });   /* 노드를 그대로 옮겨 img 로드 상태 유지 */
      wr.appendChild(wg);
      var pl = document.createElement('div'); pl.className = 'vv-plank'; pl.setAttribute('aria-hidden', 'true');
      wr.appendChild(pl);
      frag.appendChild(wr);
    });
    Array.prototype.slice.call(wood.querySelectorAll('.vv-wrow, .vv-wbind')).forEach(function (x) {
      if (x.parentNode) x.parentNode.removeChild(x);
    });
    wood.appendChild(frag);
  }
  function bookShelfHtml(kid, books) {
    var n = books.length, total = shelfSlots(n), idx;
    var h = '<div class="vv-woodhead"><div class="vv-woodttl">2026~2027 BOOK</div>'
      + '<div class="vv-woodbadge">채운 책 <b>' + n + '</b> / ' + total + '칸</div></div>';
    h += '<div class="vv-wood" data-who="' + esc(kid) + '" aria-label="원목 독서 트래커 책장"><div class="vv-wgrid vv-wbind">';
    for (idx = 0; idx < total; idx++) {
      if (idx < n) {
        var b = books[idx], rv = reviewOf(kid, b.key), col = spineColorsOf(b), pal = spinePal(b);
        var mo = Number(String(b.ym || '').slice(5, 7)) || 0;
        var hh = spineHeight(b, idx), tcls = spineTitleCls(b.title), bodyH = hh - 32;
        var simg = spineImgOf(b);   /* agit-v62: 실제 책등 스캔 사진이 있으면 <img>, 없으면 표지색 CSS 책등 */
        var needSmp = !col && !!b.cover && !simg;
        if (needSmp) SPINE_COVERS[b.key] = b.cover;
        var stVar = '--c:' + (col ? col.bg : pal[0]) + ';--tx:' + (col ? col.fg : pal[1]) + ';--sub:' + (col ? col.sub : pal[2])
          + (col ? ';--b:' + col.band + ';--bf:' + col.bandFg : '') + ';--h:' + hh + 'px'
          + ';--w:' + spineWidthOf(b, hh, simg, kid) + 'px';
        var st = spineTitleText(b.title, tcls, bodyH), sa = spineAuthorText(b.author, bodyH);
        h += '<button type="button" class="vv-spine' + tcls + (needSmp ? ' vv-cov' : '') + (simg ? ' vv-real' : '') + '" '
          + 'style="' + stVar + '" '
          + 'data-vv="revopen" data-key="' + esc(b.key) + '" '
          + 'aria-label="' + esc(b.title) + (b.author ? ' · ' + esc(b.author) : '') + ' · 한줄평 ' + (rv ? '수정' : '쓰기') + '" title="' + esc(b.title) + '">'
          + (simg ? '<img class="vv-spimg" src="' + esc(simg) + '" alt="" loading="eager" decoding="async" referrerpolicy="no-referrer">' : '')
          + (rv ? '<span class="vv-spstar" aria-hidden="true">★</span>' : '')
          + '<span class="vv-spbody"><span class="vv-sptitle">' + esc(st) + '</span>'
          + (sa ? '<span class="vv-spauthor">' + esc(sa) + '</span>' : '') + '</span>'
          + '<span class="vv-spband m' + mo + '">' + mo + '</span></button>';
      } else {
        var eh = 234 + (spineHash('slot' + idx) % 24);
        h += '<button type="button" class="vv-slot" style="--h:' + eh + 'px" data-vv="emptyslot" data-idx="' + idx + '" '
          + 'aria-label="빈 책 칸 ' + (idx + 1) + ' · 윤봄패밀리 독서리스트에 책을 추가하면 채워져요"></button>';
      }
    }
    h += '</div></div><div class="vv-woodfeet" aria-hidden="true"><i></i><i></i></div>';
    return h;
  }

  /* 표지가 깨져도 카드가 비지 않게 이모지 폴백으로 바꾼다 (error 는 버블링되지 않아 캡처로 받는다)
     책등 사진(.vv-spimg)이 없거나 실패하면 그 책만 즉시 표지색 CSS 책등으로 되돌린다 */
  document.addEventListener('error', function (ev) {
    var t = ev.target;
    if (!t || t.tagName !== 'IMG' || !t.classList) return;
    if (t.classList.contains('vv-bimg')) {
      var box = t.parentNode;
      if (box && box.classList) box.classList.add('imgerr');
      return;
    }
    if (!t.classList.contains('vv-spimg')) return;
    var btn = t.parentNode;
    if (btn && btn.classList) {
      var k = btn.getAttribute('data-key') || '';
      var wood = btn.closest ? btn.closest('.vv-wood') : null;
      /* agit-v65: 봄이 고화질 Spine 실패 → 같은 책의 spineflip 을 한 번 더 시도하고, 그것도 실패하면 CSS 책등 폴백 */
      var cur = t.getAttribute('src') || '';
      var fb = (k && SPINE_FLIP_FALLBACKS[k] && cur !== SPINE_FLIP_FALLBACKS[k]) ? SPINE_FLIP_FALLBACKS[k] : '';
      if (fb) { t.setAttribute('data-hdfail', '1'); t.src = fb; return; }
      if (k) SPINE_IMG_FAIL[k] = 1;
      btn.classList.remove('vv-real');
      btn.classList.add('vv-imgfail');
      btn.style.setProperty('--w', SPINE_CSS_W + 'px');   /* agit-v64·v66: 사진 실패 → CSS 책등 폭(26px)으로 (봄이도 글씨 보호 위해 26px 유지) */
      if (wood) layoutShelf(wood);
    }
    if (t.parentNode) t.parentNode.removeChild(t);
  }, true);

  /* agit-v64: 책등 사진이 로드되면 원본 비율(natW/natH)로 도톰 폭(--w)을 계산해 바꾸고 선반을 다시 채운다
     agit-v65: 책장의 data-who 로 분기 — 윤이 21px~ · 봄이 25px
     agit-v66: 봄이(k2) 는 원본 비율의 최대 2배(13~25px)로 계산 — 로드 전 14px 에서 정확한 비율로 재계산 */
  document.addEventListener('load', function (ev) {
    var t = ev.target;
    if (!t || t.tagName !== 'IMG' || !t.classList || !t.classList.contains('vv-spimg')) return;
    var btn = t.parentNode;
    if (!btn || !btn.getAttribute) return;
    var k = btn.getAttribute('data-key') || '';
    if (!k || !t.naturalWidth || !t.naturalHeight) return;
    var r = t.naturalWidth / t.naturalHeight;
    if (SPINE_RATIO[k] === r) return;
    SPINE_RATIO[k] = r;
    var wood = btn.closest ? btn.closest('.vv-wood') : null;
    var who = wood ? wood.getAttribute('data-who') : '';
    var hh = parseFloat(btn.style.getPropertyValue('--h')) || 250;
    var w = spineWidthFor(who, r, hh);
    btn.style.setProperty('--w', w + 'px');
    if (wood) layoutShelf(wood);
  }, true);
  var _shelfRzT = null;
  window.addEventListener('resize', function () {
    clearTimeout(_shelfRzT);
    _shelfRzT = setTimeout(function () {
      var wood = document.querySelector('#vvLearn .vv-wood');
      if (wood) layoutShelf(wood);
    }, 120);
  });

  /* ---------- 행/카드 HTML ---------- */
  function rowHtml(it, dateStr) {
    var now = isNowSlot(it, dateStr);
    var cls = 'vv-rit c-' + it.cat + (it.done ? ' done' : '') + (now ? ' now' : '');
    var attrs = ' data-vv="toggle" data-date="' + esc(dateStr) + '" data-kind="' + it.kind + '" data-key="' + esc(it.key) + '"';
    if (it.kind === 'study') attrs += ' data-id="' + esc(it.id) + '" data-idx="' + it.idx + '"';
    var time = (it.kind === 'study') ? '오늘' : (it.start + '~' + it.end);
    var pill = (it.kind === 'study') ? (it.subject || '공부') : (CATS[it.cat] || CATS.etc).short;
    var title = esc(it.title);
    if (it.kind === 'study') title += '<span class="vv-tag">윤봄 연동</span>';
    if (now) title += '<span class="vv-nowbadge">지금!</span>';
    return '<button class="' + cls + '" type="button"' + attrs + ' aria-pressed="' + (it.done ? 'true' : 'false') + '">'
      + '<span class="vv-chk">' + (it.done ? '✓' : '') + '</span>'
      + '<span class="vv-rtime">' + esc(time) + '</span>'
      + '<span class="vv-cpill">' + esc(pill) + '</span>'
      + '<span class="vv-rtitle">' + title + '</span></button>';
  }
  function boardCardHtml(it, dateStr) {
    var now = isNowSlot(it, dateStr);
    var cls = 'vv-bc c-' + it.cat + (it.done ? ' done' : '') + (now ? ' now' : '');
    var attrs = ' data-vv="toggle" data-date="' + esc(dateStr) + '" data-kind="' + it.kind + '" data-key="' + esc(it.key) + '"';
    if (it.kind === 'study') attrs += ' data-id="' + esc(it.id) + '" data-idx="' + it.idx + '"';
    var t = (it.kind === 'study') ? '오늘' : it.start;
    return '<button class="' + cls + '" type="button"' + attrs + '>'
      + '<span class="vv-btop"><span class="vv-btime">' + esc(t) + '</span>' + (now ? '<span class="vv-bbadge">지금!</span>' : '') + '<i class="vv-bchk">' + (it.done ? '✓' : '○') + '</i></span>'
      + '<span class="vv-bttl">' + esc(it.title) + '</span></button>';
  }
  function filterChipsHtml() {
    return '<div class="vv-chips">' + FILTERS.map(function (k) {
      var nm = (k === 'all') ? '전체' : (CATS[k].short || CATS[k].name);
      return '<button type="button" class="vv-chip c-' + k + (V.filter === k ? ' on' : '') + '" data-vv="filter" data-v="' + k + '">' + esc(nm) + '</button>';
    }).join('') + '</div>';
  }
  function weekNavHtml() {
    return '<div class="vv-boardhead"><div class="vv-weeklab"><b>🗓️ ' + (V.week + 1) + '주차</b><small>' + weekRangeLabel(V.week) + '</small></div>'
      + '<div class="vv-wnav"><button type="button" data-vv="wprev"' + (V.week <= 0 ? ' disabled' : '') + ' aria-label="이전 주">‹</button>'
      + '<button type="button" data-vv="wnext"' + (V.week >= WEEKS - 1 ? ' disabled' : '') + ' aria-label="다음 주">›</button></div></div>';
  }
  function boardHtml(kid) {
    var tStr = todayStr();
    var cols = '';
    for (var d = 0; d < 7; d++) {
      var ds = dateOfWeekDow(V.week, d);
      var day = dayNumOf(ds);
      var dw = dowOfDate(ds);
      if (!day) {
        var before = msOfYmd(ds) < START;
        cols += '<div class="vv-col out"><div class="vv-colhead"><b>' + WD[dw] + '</b><small>' + monthDayLabel(ds) + '</small></div>'
          + '<div class="vv-colout">' + (before ? '방학 전' : '개학 후') + '</div></div>';
        continue;
      }
      var rows = dayRows(kid, ds, { filter: V.filter });
      var st = dayStats(kid, ds);
      var cls = 'vv-col' + (ds === tStr ? ' today' : '');
      var body = rows.length ? rows.map(function (it) { return boardCardHtml(it, ds); }).join('')
        : '<div class="vv-colout">' + (V.filter !== 'all' ? '해당 없음' : '일정 없음') + '</div>';
      cols += '<div class="' + cls + '"><div class="vv-colhead"><b>' + WD[dw] + '</b><small>' + monthDayLabel(ds) + '</small><em>' + st.done + '/' + st.total + '</em></div>'
        + '<div class="vv-colbody">' + body + '</div></div>';
    }
    return '<div class="vv-board">' + cols + '</div>';
  }
  function dowTabsHtml() {
    var t = todayStr(), h = '<div class="vv-dowtabs">';
    for (var d = 0; d < 7; d++) {
      var ds = dateOfWeekDow(V.week, d);
      var day = dayNumOf(ds);
      h += '<button type="button" class="vv-dowtab' + (d === V.weekDow ? ' on' : '') + (day && ds === t ? ' today' : '') + (day ? '' : ' out') + '" data-vv="dow" data-d="' + d + '">'
        + '<b>' + WD[dowOfDate(ds)] + '</b><small>' + monthDayLabel(ds) + '</small></button>';
    }
    return h + '</div>';
  }
  function dayBlockHtml(kid, ds, opts) {
    opts = opts || {};
    var day = dayNumOf(ds);
    if (!day) {
      var before = msOfYmd(ds) < START;
      return '<div class="vv-empty">' + (before ? '❄️ 방학 전이에요 · 방학식은 12/24(목)' : '🎒 방학이 끝났어요 · 개학식은 1/28(목)') + '</div>';
    }
    var rows = dayRows(kid, ds);
    var st = dayStats(kid, ds);
    var h = '';
    if (opts.showHead) {
      h += '<div class="vv-daybar"><b>Day ' + day + ' · ' + dateKo(ds) + '</b>' + (ds === todayStr() ? '<span class="vv-todaypill">오늘</span>' : '') + '</div>';
    }
    if (!opts.hideProg) {
      h += '<div class="vv-progline"><span>미션 <b>' + st.done + '</b> / ' + st.total + ' 완료</span><span>' + st.pct + '%</span></div>'
        + '<div class="vv-bar' + (st.all ? ' full' : '') + '"><i style="width:' + st.pct + '%"></i></div>';
    }
    h += '<div class="vv-list">' + (rows.length ? rows.map(function (it) { return rowHtml(it, ds); }).join('') : '<div class="vv-empty">오늘은 체크할 일정이 없어요</div>') + '</div>';
    return h;
  }
  function weeklyHtml(kid) {
    var h = tbStripHtml(kid);   /* 📚 시기별 교재 전환 — 주간 일정 위 컴팩트 띠 (윤봄패밀리와 실시간 연동) */
    h += '<div class="vv-card">';
    h += '<div class="vv-row">'
      + '<button type="button" class="vv-editbtn" data-vv="redopen">✏️ 루틴 편집</button>'
      + '<div class="vv-seg vv-viewseg">'
      + '<button type="button" data-vv="wview" data-v="board" class="' + (V.weeklyView === 'board' ? 'on' : '') + '">🗓️ 한눈에</button>'
      + '<button type="button" data-vv="wview" data-v="days" class="' + (V.weeklyView === 'days' ? 'on' : '') + '">📅 요일별</button></div>'
      + '</div>';
    h += weekNavHtml();
    if (V.weeklyView === 'board') {
      h += '<div class="vv-boardctl"><span class="vv-ctltitle">월~일 주간 한눈에 보기</span></div>';
      h += filterChipsHtml();
      h += boardHtml(kid);
    } else {
      h += '<div class="vv-boardctl"><span class="vv-ctltitle">요일별 체크리스트</span></div>';
      h += dowTabsHtml();
      h += dayBlockHtml(kid, dateOfWeekDow(V.week, V.weekDow), { showHead: true });
    }
    h += '</div>';
    return h;
  }
  function linkedCardHtml(kid, ds) {
    var isToday = ds === todayStr();
    var ready = !!(SYNC.studyOk || SYNC.readOk);
    var h = '<div class="vv-linked' + (ready ? '' : ' wait') + '">';
    if (!ready) {
      return h + '<div class="vv-lhead"><b>📚 윤봄패밀리 연동 대기 중</b><button type="button" class="vv-refbtn" data-vv="refresh">🔄 새로고침</button></div>'
        + '<div class="vv-lsub">가족 암호로 연결되면 독서·문제집 진도를 실시간으로 보여 줘요</div></div>';
    }
    var rs = readingSummary(kid), wbs = wbList(kid), td = dashToday(kid);
    var tdDone = td.filter(function (x) { return x.done; }).length;
    h += '<div class="vv-lhead"><b>📚 윤봄패밀리 연동됨</b><button type="button" class="vv-refbtn" data-vv="refresh">🔄 새로고침</button></div>';
    h += '<div class="vv-lline">12월 독서 <b>' + rs.dec + '권</b> · 1월 독서 <b>' + rs.jan + '권</b> · 문제집 <b>' + wbs.length + '권</b>'
      + (SYNC.studyOk ? ' · 오늘 공부 <b>' + tdDone + '/' + td.length + '</b>' : '') + '</div>';
    if (wbs.length) {
      h += '<div class="vv-wbs">' + wbs.map(function (w) {
        var tot = Number(w.total) || 0, cur = Number(w.cur) || 0;
        var pct = tot > 0 ? Math.min(100, Math.round(cur * 100 / tot)) : 0;
        return '<div class="vv-wb"><span class="vv-wbn">' + esc(w.name || '') + '</span>'
          + '<span class="vv-wbbar"><i style="width:' + pct + '%"></i></span>'
          + '<span class="vv-wbv">' + (tot > 0 ? (cur + '/' + tot) : '아직') + '</span></div>';
      }).join('') + '</div>';
    }
    if (SYNC.studyOk && td.length) {
      if (isToday) {
        h += '<div class="vv-lsub">오늘의 공부는 아래 체크리스트에서 함께 체크해요 (윤봄 연동)</div>';
      } else {
        h += '<div class="vv-lsub">윤봄패밀리 오늘(' + monthDayLabel(todayStr()) + ') 공부 · '
          + td.map(function (x) { return (x.done ? '☑ ' : '☐ ') + esc(x.text); }).join(' · ') + '</div>';
      }
    }
    h += '</div>';
    return h;
  }
  function todayHtml(kid) {
    var ds = dateOfDay(V.day);
    var st = dayStats(kid, ds);
    var isToday = ds === todayStr(), tn = todayDay();
    var h = '<div class="vv-card">';
    h += '<div class="vv-daynav">'
      + '<button type="button" class="vv-navbtn" data-vv="dprev"' + (V.day <= 1 ? ' disabled' : '') + ' aria-label="이전 날">‹</button>'
      + '<div class="vv-daycenter"><b>Day ' + V.day + ' · ' + dateKo(ds) + '</b>'
      + '<div class="vv-daysub">' + (isToday ? '오늘 · ' : '') + '겨울방학 ' + V.day + '일차 / ' + TOTAL + '일'
      + (tn && tn !== V.day ? ' <button type="button" class="vv-todaybtn" data-vv="dtoday">오늘로</button>' : '')
      + '</div></div>'
      + '<button type="button" class="vv-navbtn" data-vv="dnext"' + (V.day >= TOTAL ? ' disabled' : '') + ' aria-label="다음 날">›</button>'
      + '</div>';
    h += '<div class="vv-progline"><span>미션 <b>' + st.done + '</b> / ' + st.total + ' 완료</span><span>' + st.pct + '%</span></div>'
      + '<div class="vv-bar' + (st.all ? ' full' : '') + '"><i style="width:' + st.pct + '%"></i></div>';
    h += '<div class="vv-editrow"><span class="vv-editnote">🧸 ' + kidLabel(kid) + ' 루틴을 직접 추가·수정·삭제할 수 있어요 (비번 없이)</span>'
      + '<button type="button" class="vv-editbtn sm" data-vv="redopen">✏️ 루틴 편집</button></div>';
    h += linkedCardHtml(kid, ds);
    h += dayBlockHtml(kid, ds, { hideProg: true });
    h += '</div>';
    return h;
  }
  function goalsHtml(kid) {
    var h = '<div class="vv-card">';
    h += '<div class="vv-cardttl"><b>🎯 34일 목표</b><span class="vv-cardpill">12/25 ~ 1/27</span></div>'
      + '<div class="vv-cardsub">Day 1부터 Day 34까지 · 날짜를 누르면 그날 체크리스트로 이동해요</div>';
    if (SYNC.studyOk || SYNC.readOk) {
      var wbs = wbList(kid), rs = readingSummary(kid);
      h += '<div class="vv-goalwb"><div class="vv-gwbhead"><b>📚 윤봄패밀리 진도</b><span>12월 독서 ' + rs.dec + '권 · 1월 ' + rs.jan + '권</span></div>';
      if (wbs.length) {
        h += '<div class="vv-wbs">' + wbs.map(function (w) {
          var tot = Number(w.total) || 0, cur = Number(w.cur) || 0;
          var pct = tot > 0 ? Math.min(100, Math.round(cur * 100 / tot)) : 0;
          return '<div class="vv-wb"><span class="vv-wbn">' + esc(w.name || '') + '</span><span class="vv-wbbar"><i style="width:' + pct + '%"></i></span><span class="vv-wbv">' + (tot > 0 ? (cur + '/' + tot) : '아직') + '</span></div>';
        }).join('') + '</div>';
      } else {
        h += '<div class="vv-lsub">아직 문제집 진도가 없어요</div>';
      }
      h += '</div>';
    }
    for (var w = 0; w < WEEKS; w++) {
      var days = [];
      for (var n = 1; n <= TOTAL; n++) if (weekOfDay(n) === w) days.push(n);
      if (!days.length) continue;
      h += '<div class="vv-goalweek"><div class="vv-gwlab">' + (w + 1) + '주차 <small>' + monthDayLabel(dateOfDay(days[0])) + '~' + monthDayLabel(dateOfDay(days[days.length - 1])) + ' · ' + days.length + '일</small></div>';
      days.forEach(function (n2) {
        var ds = dateOfDay(n2), st = dayStats(kid, ds);
        var cls = st.all ? ' all' : (st.done > 0 ? ' some' : ' none');
        h += '<button type="button" class="vv-goalrow' + cls + '" data-vv="jump" data-day="' + n2 + '">'
          + '<span class="vv-gday">D' + n2 + '</span>'
          + '<span class="vv-gdate">' + monthDayLabel(ds) + ' (' + WD[dowOfDay(n2)] + ')</span>'
          + '<span class="vv-gstat">' + (st.all ? '올클리어 ✓' : (st.done + '/' + st.total)) + '</span>'
          + '<i class="vv-gdot">' + (st.all ? '✓' : (st.done > 0 ? '·' : '')) + '</i></button>';
      });
      h += '</div>';
    }
    h += '</div>';
    return h;
  }
  function outingHtml() {
    var list = outingList();
    var om = outingMap();
    var cnt = list.filter(function (p) { return !!om[p.id]; }).length;
    var h = '<div class="vv-card">';
    h += '<div class="vv-cardttl"><b>📍 겨울방학 갈만한 곳</b><span class="vv-cardpill pink">양산·부산·경남</span></div>'
      + '<div class="vv-editrow"><span class="vv-editnote big">가 본 곳은 눌러서 체크! <b>' + cnt + '</b> / ' + list.length + ' 다녀옴</span>'
      + '<button type="button" class="vv-editbtn sm" data-vv="outopen">✏️ 나들이 편집</button></div>';
    if (!list.length) {
      h += '<div class="vv-empty">장소가 하나도 없어요 · ✏️ 나들이 편집으로 추가해 보세요</div>';
    } else {
      h += '<div class="vv-places">';
      list.forEach(function (p) {
        var done = !!om[p.id];
        h += '<div class="vv-place' + (done ? ' done' : '') + '">'
          + '<button type="button" class="vv-pchk" data-vv="outing" data-id="' + esc(p.id) + '" aria-pressed="' + (done ? 'true' : 'false') + '" aria-label="' + esc(p.name) + ' 다녀옴">' + (done ? '✓' : '') + '</button>'
          + '<div class="vv-pinfo"><b>' + esc(p.name) + '</b>' + (p.desc ? '<small>' + esc(p.desc) + '</small>' : '') + '</div>'
          + (p.url ? '<a class="vv-plink" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(p.btn || '홈') + ' ›</a>' : '')
          + '</div>';
      });
      h += '</div>';
    }
    h += '</div>';
    return h;
  }
  function mealHtml() {
    var list = mealList();
    var wk = V.mealWeek;
    var shown = list.filter(function (m) { return mealInWeek(m, wk); });
    var h = '<div class="vv-card vv-mealcard">';
    h += '<div class="vv-cardttl"><b>🍱 초등 30일 식단표</b><span class="vv-cardpill orange">초등 급식 균형 참고</span></div>'
      + '<div class="vv-editrow"><span class="vv-editnote big">밥 · 국/찌개 · 주찬 · 채소 · 과일/간식 구성 (30일 한눈에!)</span>'
      + '<button type="button" class="vv-editbtn sm" data-vv="mealopen">✏️ 식단표 편집</button></div>';
    h += '<div class="vv-mealchips">';
    [[0, '전체 30일'], [1, '1주차(1~7)'], [2, '2주차(8~14)'], [3, '3주차(15~21)'], [4, '4주차(22~30)']].forEach(function (f) {
      h += '<button type="button" class="vv-mchip' + (wk === f[0] ? ' on' : '') + '" data-vv="mealweek" data-w="' + f[0] + '">' + f[1] + '</button>';
    });
    h += '</div><div class="vv-meals">';
    if (!shown.length) {
      h += '<div class="vv-empty">' + (list.length ? '이 주차에 식단이 없어요' : '식단표가 비어 있어요 · ✏️ 식단표 편집에서 추가해 보세요') + '</div>';
    }
    shown.forEach(function (m) {
      var wknd = (m.dow === '일' || m.dow === '토');
      var parts = String(m.main || '').split(' · ');
      var hot = parts.pop();
      var main = parts.length ? (esc(parts.join(' · ')) + ' · <b class="vv-hot">' + esc(hot) + '</b>') : ('<b class="vv-hot">' + esc(hot) + '</b>');
      h += '<div class="vv-meal' + (wknd ? ' wknd' : '') + '">'
        + '<div class="vv-mday' + (wknd ? ' wknd' : '') + '"><b>' + esc(m.day) + '</b><small>' + esc(m.dow || '') + '</small></div>'
        + '<div class="vv-minfo"><div class="vv-mmain">' + main + '</div><div class="vv-msub">' + esc(m.side) + '</div></div></div>';
    });
    h += '</div></div>';
    return h;
  }
  /* ---------- 📚 독서·한줄평 탭 (🍱 식단표 자리 — 화면에서만 교체, vacation/meals 데이터는 그대로) ---------- */
  function readingTabHtml(kid) {
    var view = (V.readView === 'list') ? 'list' : 'shelf';
    var h = '<div class="vv-card vv-rdcard' + (view === 'shelf' ? ' shelf' : '') + '">';
    h += '<div class="vv-cardttl"><b>📚 방학 독서·한줄평</b><span class="vv-cardpill green">' + esc(kidLabel(kid)) + ' · 윤봄패밀리 연동</span></div>';
    h += '<div class="vv-rdnote">📖 책 목록은 <b>윤봄패밀리</b> 독서리스트에서 그대로 불러와요! 별점·한줄평만 여기에 남겨요.</div>';
    if (!SYNC.readOk) {
      h += '<div class="vv-rdwait"><div class="vv-empty">윤봄패밀리 독서리스트를 불러오는 중이에요…<br>가족 암호로 연결되면 바로 보여 줘요</div>'
        + '<button type="button" class="vv-refbtn" data-vv="refresh">🔄 새로고침</button></div></div>';
      return h;
    }
    var months = readMonths();
    var stats = readStats(kid);
    h += '<div class="vv-rdsum">'
      + '<div class="vv-rdsumi"><small>전체 책</small><b>' + stats.books + '<em>권</em></b></div>'
      + '<div class="vv-rdsumi"><small>한줄평</small><b>' + stats.reviews + '<em>권</em></b></div>'
      + (stats.avg ? '<div class="vv-rdsumi star"><small>평균 별점</small><b>⭐ ' + stats.avg.toFixed(1) + '</b></div>' : '')
      + '</div>';
    var cur = (V.readMonth !== 'all' && months.indexOf(V.readMonth) >= 0) ? V.readMonth : 'all';
    h += '<div class="vv-rdbar"><div class="vv-rdchips" role="tablist" aria-label="월 선택">';
    h += '<button type="button" role="tab" aria-selected="' + (cur === 'all' ? 'true' : 'false') + '" class="vv-rdchip' + (cur === 'all' ? ' on' : '') + '" data-vv="rmonth" data-m="all">전체</button>';
    months.forEach(function (ym) {
      h += '<button type="button" role="tab" aria-selected="' + (cur === ym ? 'true' : 'false') + '" class="vv-rdchip' + (cur === ym ? ' on' : '') + '" data-vv="rmonth" data-m="' + esc(ym) + '">' + esc(ymLabel(ym)) + '</button>';
    });
    h += '</div>';
    h += '<div class="vv-rdseg" role="tablist" aria-label="보기 방식">'
      + '<button type="button" role="tab" aria-selected="' + (view === 'shelf' ? 'true' : 'false') + '" class="vv-rdvbtn' + (view === 'shelf' ? ' on' : '') + '" data-vv="rview" data-v="shelf">책장</button>'
      + '<button type="button" role="tab" aria-selected="' + (view === 'list' ? 'true' : 'false') + '" class="vv-rdvbtn' + (view === 'list' ? ' on' : '') + '" data-vv="rview" data-v="list">목록</button>'
      + '</div></div>';
    var books = (cur === 'all') ? readAllBooks(kid) : readBooks(kid, cur);
    if (view === 'shelf') {
      h += bookShelfHtml(kid, books);
      h += '</div>';
      return h;
    }
    if (!books.length) {
      h += '<div class="vv-empty">' + (cur === 'all'
        ? esc(kidLabel(kid)) + '의 방학 독서리스트가 아직 비어 있어요 · 윤봄패밀리 독서리스트에 책을 올리면 여기에 바로 떠요!'
        : esc(ymLabel(cur)) + '에는 아직 읽은 책이 없어요 · 윤봄패밀리 독서리스트에 올리면 여기에 보여요!') + '</div></div>';
      return h;
    }
    h += '<div class="vv-books">';
    books.forEach(function (b) {
      var r = reviewOf(kid, b.key);
      var md = (b.date && b.date.length >= 10) ? (Number(b.date.slice(5, 7)) + '/' + Number(b.date.slice(8, 10))) : '';
      h += '<div class="vv-book" data-key="' + esc(b.key) + '">'
        + bookCoverHtml(b.cover, b.title)
        + '<div class="vv-bmain">'
        + '<div class="vv-btop"><span class="vv-bmonth">' + esc(ymLabel(b.ym)) + '</span>' + (md ? '<span class="vv-bdate">' + esc(md) + '</span>' : '') + '</div>'
        + '<div class="vv-btitle">' + esc(b.title) + '</div>'
        + (b.author ? '<div class="vv-bauthor">' + esc(b.author) + '</div>' : '')
        + (r
          ? '<div class="vv-brevrow">' + (r.stars ? starsHtml(r.stars) + '<span class="vv-bscore">' + r.stars + '점</span>' : '') + '</div>'
            + (r.text ? '<div class="vv-brev">“' + esc(r.text) + '”</div>' : '')
          : '<div class="vv-brevrow none">' + starsHtml(0) + '<span class="vv-bnone">아직 한줄평 없음</span></div>')
        + '<button type="button" class="vv-bedit' + (r ? ' edit' : '') + '" data-vv="revopen" data-key="' + esc(b.key) + '">' + (r ? '✏️ 한줄평 수정' : '✏️ 한줄평 쓰기') + '</button>'
        + '</div></div>';
    });
    h += '</div></div>';
    return h;
  }
  function calHtml(kid) {
    var mi = (V.calMon === 1) ? 1 : 0;
    var spec = mi === 0 ? { y: 2026, m: 11 } : { y: 2027, m: 0 };
    var daysInMonth = new Date(Date.UTC(spec.y, spec.m + 1, 0)).getUTCDate();
    var startDow = new Date(Date.UTC(spec.y, spec.m, 1)).getUTCDay();
    var tStr = todayStr(), allCnt = 0, someCnt = 0, cells = '', i;
    for (i = 0; i < startDow; i++) cells += '<span class="vv-calblank"></span>';
    for (var d = 1; d <= daysInMonth; d++) {
      var ms = Date.UTC(spec.y, spec.m, d);
      var ds = ymdOfMs(ms);
      var n = dayNumOf(ds);
      var wd = new Date(ms).getUTCDay();
      if (!n) {
        cells += '<span class="vv-cald off' + (wd === 0 ? ' sun' : (wd === 6 ? ' sat' : '')) + '">' + d + '</span>';
        continue;
      }
      var st = dayStats(kid, ds);
      if (st.all) allCnt++; else if (st.done > 0) someCnt++;
      var cls = 'vv-cald day ' + (st.all ? 'all' : (st.done > 0 ? 'some' : 'none')) + (ds === tStr ? ' today' : '');
      cells += '<button type="button" class="' + cls + '" data-vv="jump" data-day="' + n + '" aria-label="' + d + '일 · ' + (st.all ? '올클리어' : (st.done > 0 ? '진행 중' : '미기록')) + '">' + d + '<i>' + (st.all ? '✓' : '') + '</i></button>';
    }
    var h = '<div class="vv-card">';
    h += '<div class="vv-calhead"><button type="button" class="vv-navbtn sm" data-vv="calprev"' + (mi === 0 ? ' disabled' : '') + ' aria-label="이전 달">‹</button>'
      + '<div class="vv-calttl"><b>🗓️ ' + spec.y + '년 ' + (spec.m + 1) + '월 달성 달력</b>'
      + '<small>이번 달 올클리어 <b>' + allCnt + '</b>일 · 진행 중 <b>' + someCnt + '</b>일</small></div>'
      + '<button type="button" class="vv-navbtn sm" data-vv="calnext"' + (mi === 1 ? ' disabled' : '') + ' aria-label="다음 달">›</button></div>';
    h += '<div class="vv-callegend"><span><i class="lg all"></i>올클리어</span><span><i class="lg some"></i>진행 중</span><span><i class="lg none"></i>미기록</span></div>';
    h += '<div class="vv-calwds">' + ['일', '월', '화', '수', '목', '금', '토'].map(function (w, k) {
      return '<span' + (k === 0 ? ' class="sun"' : (k === 6 ? ' class="sat"' : '')) + '>' + w + '</span>';
    }).join('') + '</div>';
    h += '<div class="vv-calgrid">' + cells + '</div>';
    h += '<div class="vv-calhint">색이 있는 날은 방학 기간(12/25~1/27)이에요 · 날짜를 누르면 그날 일정으로 이동!</div>';
    h += '</div>';
    var cp = catProgress(kid), bars = '';
    [['math', '수학'], ['read', '국어·독서'], ['eng', '영어'], ['academy', '학원·특강'], ['life', '생활·휴식']].forEach(function (c) {
      var tot = cp.tot[c[0]] || 0, dn = cp.done[c[0]] || 0, pct = tot > 0 ? Math.round(dn * 100 / tot) : 0;
      bars += '<div class="vv-catrow"><div class="vv-catline"><b class="c-' + c[0] + '">' + c[1] + '</b><span><b>' + dn + '</b> / ' + tot + ' (' + pct + '%)</span></div>'
        + '<div class="vv-bar ' + c[0] + '"><i style="width:' + pct + '%"></i></div></div>';
    });
    h += '<div class="vv-card"><div class="vv-cardttl"><b>📊 영역별 달성 현황</b><span class="vv-cardpill">전체 34일 누적</span></div>' + bars + '</div>';
    return h;
  }

  /* ---------- 전체 화면 ---------- */
  function html() {
    var kid = curKid();
    var t = todayStr(), tms = msOfYmd(t);
    var dd, dcls;
    if (tms < START) { dd = '시작 D-' + Math.round((START - tms) / DAYMS); dcls = 'start'; }
    else if (tms > END) { dd = '방학 완료'; dcls = 'done'; }
    else { dd = (dayNumOf(t) || 1) + '일차'; dcls = 'ing'; }
    var all = allClearCount(kid), pct = Math.round(all * 100 / TOTAL);
    var h = '';
    h += '<div class="vv-top"><button type="button" class="vv-back" data-vv="close">← 윤·봄 비밀 아지트</button>'
      + '<div class="vv-kids">'
      + '<button type="button" class="vv-kid yun' + (kid === 'k1' ? ' on' : '') + '" data-vv="who" data-kid="k1">윤이</button>'
      + '<button type="button" class="vv-kid bom' + (kid === 'k2' ? ' on' : '') + '" data-vv="who" data-kid="k2">봄이</button>'
      + '</div></div>';
    h += '<section class="vv-hero d-' + dcls + '">'
      + '<div class="vv-snow" aria-hidden="true"><i>❄</i><i>✦</i><i>❅</i><i>·</i><i>✧</i></div>'
      + '<div class="vv-hero-top"><h2 class="vv-hero-ttl">✨ 슬기로운 겨울방학</h2><span class="vv-dday ' + dcls + '">' + dd + '</span></div>'
      + '<div class="vv-hero-date">2026.12.25(금) ~ 2027.01.27(수) · <b>' + TOTAL + '일 · 평일 ' + weekdayCount() + '일</b></div>'
      + '<div class="vv-hero-prog"><div class="vv-hbar"><i style="width:' + pct + '%"></i></div><div class="vv-hclear"><b>' + all + '</b> / ' + TOTAL + '일 올클리어</div></div>'
      + '<div class="vv-shortcuts">'
      + '<button type="button" data-vv="go" data-view="wquiz">📐 그림수학 ↗</button>'
      + '<button type="button" data-vv="go" data-view="ebs">📺 배움방 ↗</button>'
      + '<button type="button" data-vv="go" data-view="voca">🌿 영단어 ↗</button>'
      + '</div></section>';
    /* 📚 방학콕 — 겨울방학 공부 코너 (오늘 계획 · 강의 모아보기 · 달력) */
    h += '<button type="button" class="vv-bk-entry" data-vv="bk-open" aria-label="방학콕 열기">'
      + '<span class="vv-bk-ico">📚</span>'
      + '<span class="vv-bk-tx"><b>방학콕</b><i>겨울방학 공부 콕! 오늘 계획 · EBS 강의 · 달력</i></span>'
      + '<span class="vv-bk-go">›</span></button>';
    h += '<div class="vv-tabs" role="tablist">' + [['weekly', '🗓️', '주간 일정'], ['today', '📝', '오늘 일정'], ['goals', '🎯', '34일 목표'], ['outing', '📍', '나들이'], ['reading', '📚', '독서·한줄평'], ['cal', '📅', '달성 달력']].map(function (tb) {
      return '<button type="button" role="tab" aria-selected="' + (V.tab === tb[0] ? 'true' : 'false') + '" class="vv-tab t-' + tb[0] + (V.tab === tb[0] ? ' on' : '') + '" data-vv="tab" data-t="' + tb[0] + '"><span>' + tb[1] + '</span>' + tb[2] + '</button>';
    }).join('') + '</div>';
    h += syncPillHtml();
    if (V.tab === 'weekly') h += weeklyHtml(kid);
    else if (V.tab === 'today') h += todayHtml(kid);
    else if (V.tab === 'goals') h += goalsHtml(kid);
    else if (V.tab === 'outing') h += outingHtml();
    else if (V.tab === 'reading') h += readingTabHtml(kid);
    else h += calHtml(kid);
    return h;
  }
  function render() {
    if (!V.open) return;
    var box = document.getElementById('vvLearn');
    if (!box) return;
    var sc = document.getElementById('vvView');
    var st = sc ? sc.scrollTop : 0;
    var bd = box.querySelector('.vv-board');
    var bsl = bd ? bd.scrollLeft : 0;
    box.innerHTML = html();
    spineSampleAll();   /* 새 책(표지색 미리 뽑아 둔 것 없음)만 표지 샘플링 시도 — CORS 막히면 해시 팔레트 그대로 */
    layoutShelf(box.querySelector('.vv-wood'));   /* agit-v64: 책등을 선반 폭에 맞춰 1px 틈으로 밀착 배치 */
    if (sc) sc.scrollTop = V._top ? 0 : st;
    V._top = false;
    var bd2 = box.querySelector('.vv-board');
    if (bd2) {
      if (V._boardJump) {
        /* 이번 주 오늘(없으면 그 주 첫 방학일)이 보이게 보드를 가로로 맞춰 준다 */
        var cols = Array.prototype.slice.call(bd2.children);
        var idx = -1, k;
        for (k = 0; k < cols.length; k++) if (cols[k].classList.contains('today')) { idx = k; break; }
        if (idx < 0) for (k = 0; k < cols.length; k++) if (!cols[k].classList.contains('out')) { idx = k; break; }
        var cw = (cols[0] && cols[0].offsetWidth) ? cols[0].offsetWidth : 128;
        if (idx > 0) bd2.scrollLeft = Math.max(0, idx * (cw + 8) - 4);
        else bd2.scrollLeft = 0;
      } else {
        bd2.scrollLeft = (V._boardLeft != null) ? V._boardLeft : bsl;
      }
    }
    V._boardJump = false;
    V._boardLeft = null;
    var ch2 = box.querySelector('.vv-chips');
    if (ch2) ch2.scrollLeft = 0;   /* 필터 칩은 줄바꿈(flex-wrap)으로 보여 왼쪽이 잘리지 않게 항상 0 */
  }

  /* ---------- ⏰ 지금! 배지 1분 자동 갱신 (방학 화면이 열려 있을 때만 · 타이머 중복 방지) ---------- */
  var NOW_TIMER = null, NOW_KEY = '';
  function nowTick(force) {
    if (!V.open) return;
    var k = nowKey();
    if (!force && k === NOW_KEY) return;
    NOW_KEY = k;
    if (V.tab === 'today' || V.tab === 'weekly') render();
  }
  function startNowTimer() {
    stopNowTimer();
    NOW_KEY = nowKey();
    NOW_TIMER = setInterval(function () { nowTick(false); }, 60000);
  }
  function stopNowTimer() { if (NOW_TIMER) { clearInterval(NOW_TIMER); NOW_TIMER = null; } }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) nowTick(false); });

  /* ---------- 열고 닫기 ---------- */
  function open() {
    if (V.open) return;
    if (!window.S || !S.who) return;
    V.open = true;
    V.tab = 'weekly';
    V.weeklyView = 'board';
    V.filter = 'all';
    var tn = todayDay();
    V.day = (tn >= 1 && tn <= TOTAL) ? tn : 1;
    V.week = weekOfDay(V.day);
    V.weekDow = dowMonOfDate(dateOfDay(V.day));
    V.mealWeek = 0;
    V.readMonth = 'all';
    V.calMon = (todayStr().slice(0, 7) === '2027-01') ? 1 : 0;
    V._top = true;
    V._boardJump = true;
    var el = document.getElementById('vvView');
    if (!el) return;
    el.classList.add('on');
    render();
    startNowTimer();
    el.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    if (window.histPush) histPush('vacation');
    connect();
  }
  function close(noHist) {
    if (!V.open) return;
    if (window.BHKK && BHKK.isOpen && BHKK.isOpen()) BHKK.close(true);
    if (TBED.open) tbCloseEditor();
    if (ED.open) closeEditor();
    V.open = false;
    stopNowTimer();
    var el = document.getElementById('vvView');
    if (el) el.classList.remove('on');
    document.body.style.overflow = '';
    if (!noHist && window.histDrop) histDrop();
  }
  function pop() {
    if (window.BHKK && BHKK.isOpen && BHKK.isOpen()) return BHKK.pop();   /* 📚 방학콕 한 층 먼저 닫기 */
    if (TBED.open) { tbCloseEditor(); return true; }
    if (ED.open) { closeEditor(); return true; }
    if (!V.open) return false;
    close(true);
    return true;
  }
  function rootChanged() { if (V.open) render(); }
  function switchWho(id) {
    if (!window.KIDS || !KIDS[id] || id === curKid()) return;
    window.S.who = id;
    try { localStorage.setItem('agit.who.v1', id); } catch (e) { }
    if (window.render) window.render();
    toast(kidLabel(id) + '로 바꿨어요');
    render();
  }
  /* 히어로 바로가기: 방학 화면을 닫고 아지트의 그 화면으로 (히스토리 한 층 유지) */
  function jumpToView(view) {
    if (!view) return;
    close(true);
    if (window.histTap) window.histTap('view:' + view);
    if (window.go) window.go(view, true);
  }

  /* ---------- 클릭 ---------- */
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-vv]') : null;
    if (!el) return;
    var a = el.getAttribute('data-vv');
    if (a === 'close') { close(); return; }
    if (a === 'who') { switchWho(el.getAttribute('data-kid')); return; }
    if (a === 'bk-open') { if (window.BHKK && BHKK.open) BHKK.open(); return; }   /* 📚 방학콕 */
    if (a === 'tab') {
      V.tab = el.getAttribute('data-t') || 'weekly';
      V._top = true;
      if (V.tab === 'cal') V.calMon = (todayStr().slice(0, 7) === '2027-01') ? 1 : 0;
      if (V.tab === 'weekly' && V.weeklyView === 'board') V._boardJump = true;   /* 다시 열어도 오늘·첫 방학일 칸이 보이게 */
      render(); return;
    }
    if (a === 'go') { jumpToView(el.getAttribute('data-view')); return; }
    if (a === 'refresh') { refreshDash(); return; }
    if (a === 'wview') {
      V.weeklyView = el.getAttribute('data-v') === 'days' ? 'days' : 'board';
      if (V.weeklyView === 'board') V._boardJump = true;
      render(); return;
    }
    if (a === 'wprev') { if (V.week > 0) { V.week--; V._boardJump = true; render(); } return; }
    if (a === 'wnext') { if (V.week < WEEKS - 1) { V.week++; V._boardJump = true; render(); } return; }
    if (a === 'filter') { V.filter = el.getAttribute('data-v') || 'all'; render(); return; }
    if (a === 'dow') { V.weekDow = Math.max(0, Math.min(6, Number(el.getAttribute('data-d')) || 0)); render(); return; }
    if (a === 'dprev') { if (V.day > 1) { V.day--; V._top = true; render(); } return; }
    if (a === 'dnext') { if (V.day < TOTAL) { V.day++; V._top = true; render(); } return; }
    if (a === 'dtoday') { var tn2 = todayDay(); if (tn2) { V.day = tn2; V._top = true; render(); } return; }
    if (a === 'jump') {
      var n = Number(el.getAttribute('data-day')) || 1;
      V.day = Math.max(1, Math.min(TOTAL, n));
      V.tab = 'today'; V._top = true; render(); return;
    }
    if (a === 'toggle') { toggleRow(el); return; }
    if (a === 'outing') { toggleOuting(el.getAttribute('data-id')); return; }
    if (a === 'mealweek') { V.mealWeek = Math.max(0, Math.min(4, Number(el.getAttribute('data-w')) || 0)); render(); return; }
    if (a === 'outopen') { openOutingEditor(); return; }
    if (a === 'revopen') { openReviewEditor(curKid(), el.getAttribute('data-key')); return; }
    if (a === 'emptyslot') { toast('윤봄패밀리 독서리스트에 책을 추가하면 이 칸이 채워져요!'); return; }
    if (a === 'rview') {
      var rv = (el.getAttribute('data-v') === 'list') ? 'list' : 'shelf';
      V.readView = rv;
      try { localStorage.setItem('agit.readview.v1', rv); } catch (e) { }
      render(); return;
    }
    if (a === 'rmonth') {
      var rm = el.getAttribute('data-m') || 'all';
      V.readMonth = (rm === 'all' || readMonths().indexOf(rm) >= 0) ? rm : 'all';
      render(); return;
    }
    if (a === 'mealopen') { openMealEditor(); return; }
    if (a === 'mweek') { V.mealWeek = Math.max(0, Math.min(4, Number(el.getAttribute('data-w')) || 0)); render(); if (ED.open) renderEditor(); return; }
    if (a === 'calprev') { if (V.calMon > 0) { V.calMon--; render(); } return; }
    if (a === 'calnext') { if (V.calMon < 1) { V.calMon++; render(); } return; }
    if (a.indexOf('tb-') === 0) { tbEditorAction(a, el); return; }
    if (a.indexOf('red') === 0) { editorAction(a, el); return; }
  });

  /* ========== ✏️ 루틴 · 나들이 · 식단표 편집 시트 (비번 없음 · 가족 공용) ========== */
  var ED = { open: false, kind: 'routine', kid: null, list: [], form: null, confirmDel: null, confirmReset: false, revKey: null };
  function edEl() {
    var el = document.getElementById('vvEditLv');
    if (!el) {
      el = document.createElement('div');
      el.id = 'vvEditLv';
      el.className = 'vve-lv';
      document.body.appendChild(el);
    }
    return el;
  }
  function cloneRoutines(list) {
    return list.map(function (it) { return { id: it.id, title: it.title, start: it.start, dur: it.dur, cat: it.cat, days: it.days }; });
  }
  function cloneOutings(list) {
    return list.map(function (it) { return { id: it.id, name: it.name, desc: it.desc || '', url: it.url || '', btn: it.btn || '', order: it.order }; });
  }
  function cloneMeals(list) {
    return list.map(function (it) { return { id: it.id, day: it.day, dow: it.dow || '', main: it.main, side: it.side || '' }; });
  }
  function newRoutineId() { return 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function newOutingId() { return 'ou' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function newMealId() { return 'mu' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function routineEnd(it) { return toHM(toMin(it.start) + (Number(it.dur) || 0)); }
  function daysLabel(days) {
    var d = normDays(days);
    if (d === ALL_DAYS) return '매일';
    if (d === DAYS_WEEK) return '평일 (월~금)';
    if (d === DAYS_WEEKEND) return '주말 (토·일)';
    var out = [];
    [1, 2, 3, 4, 5, 6, 0].forEach(function (w) { if (daysHas(d, w)) out.push(WD[w]); });
    return out.join(' · ') || '요일 없음';
  }
  function beginEditor(kind) {
    ED.kind = kind;
    ED.form = null; ED.confirmDel = null; ED.confirmReset = false;
    ED.open = true;
    edEl().classList.add('on');
    renderEditor();
    document.body.style.overflow = 'hidden';
  }
  function openEditor() {                 /* ✏️ 루틴 편집 — 현재 아이 */
    if (!V.open || !window.S || !S.who) return;
    ED.kid = curKid();
    ED.list = cloneRoutines(routineList(ED.kid));
    beginEditor('routine');
  }
  function openOutingEditor() {           /* ✏️ 나들이 편집 — 비번 없음 · 가족 공용 */
    if (!V.open) return;
    ED.list = cloneOutings(outingList());
    beginEditor('outing');
  }
  function openMealEditor() {             /* ✏️ 식단표 편집 — 비번 없음 · 가족 공용 */
    if (!V.open) return;
    ED.list = cloneMeals(mealList());
    beginEditor('meal');
  }
  function closeEditor() {
    if (!ED.open) return;
    ED.open = false; ED.form = null; ED.confirmDel = null; ED.confirmReset = false; ED.revKey = null;
    var el = document.getElementById('vvEditLv');
    if (el) { el.classList.remove('on'); el.innerHTML = ''; }
    document.body.style.overflow = V.open ? 'hidden' : '';
  }
  function edItemHtml(it) {
    var confirming = ED.confirmDel === it.id;
    var acts = confirming
      ? '<span class="vve-cfm">지울까요? <button type="button" class="vve-yes" data-vv="red-del-yes" data-id="' + esc(it.id) + '">지우기</button>'
        + '<button type="button" class="vve-no" data-vv="red-del-no">취소</button></span>'
      : '<button type="button" class="vve-act" data-vv="red-edit" data-id="' + esc(it.id) + '">수정</button>'
        + '<button type="button" class="vve-act del" data-vv="red-del" data-id="' + esc(it.id) + '" aria-label="' + esc(it.title) + ' 지우기">삭제</button>';
    return '<div class="vve-item c-' + it.cat + '">'
      + '<div class="vve-imain">'
      + '<div class="vve-itop"><span class="vve-itime">' + esc(it.start + '~' + routineEnd(it)) + '</span>'
      + '<span class="vve-icat">' + esc(CATS[it.cat].short) + '</span></div>'
      + '<div class="vve-ittl">' + esc(it.title) + '</div>'
      + '<div class="vve-idays">' + esc(daysLabel(it.days)) + '</div>'
      + '</div>'
      + '<div class="vve-iacts">' + acts + '</div>'
      + '</div>';
  }
  function edFormHtml() {
    var f = ED.form;
    if (!f) return '';
    var start = normStart(f.start) || '10:00';
    var dur = Math.max(5, Math.min(300, Math.round(Number(f.dur)) || 20));
    var cats = EDIT_CATS.map(function (c) {
      return '<button type="button" class="vve-chip c-' + c + (f.cat === c ? ' on' : '') + '" data-vv="red-cat" data-c="' + c + '">' + esc(CATS[c].name) + '</button>';
    }).join('');
    var qs = [['all', '매일', ALL_DAYS], ['wd', '평일', DAYS_WEEK], ['we', '주말', DAYS_WEEKEND]].map(function (q) {
      return '<button type="button" class="vve-chip q' + (normDays(f.days) === q[2] ? ' on' : '') + '" data-vv="red-dq" data-q="' + q[0] + '">' + q[1] + '</button>';
    }).join('');
    var dchips = [1, 2, 3, 4, 5, 6, 0].map(function (w) {
      return '<button type="button" class="vve-dchip' + (daysHas(f.days, w) ? ' on' : '') + (w === 0 ? ' sun' : (w === 6 ? ' sat' : '')) + '" data-vv="red-day" data-d="' + w + '" aria-pressed="' + (daysHas(f.days, w) ? 'true' : 'false') + '">' + WD[w] + '</button>';
    }).join('');
    return '<div class="vve-form" id="vveForm">'
      + '<div class="vve-fttl">' + (f.mode === 'edit' ? '✏️ 루틴 고치기' : '➕ 새 루틴 추가') + '</div>'
      + '<label class="vve-lab" for="vveTitle">루틴 이름</label>'
      + '<input class="vve-inp" id="vveTitle" type="text" maxlength="30" autocomplete="off" placeholder="예: 저녁 스트레칭 10분" value="' + esc(f.title) + '">'
      + '<div class="vve-frow">'
      + '<div class="vve-fcol"><label class="vve-lab" for="vveStart">시작 시간</label>'
      + '<input class="vve-inp" id="vveStart" type="time" value="' + esc(start) + '"></div>'
      + '<div class="vve-fcol"><label class="vve-lab" for="vveDur">길이 (분)</label>'
      + '<input class="vve-inp" id="vveDur" type="number" min="5" max="300" step="5" inputmode="numeric" value="' + dur + '">'
      + '<div class="vve-hint" id="vveEndHint">→ ' + toHM(toMin(start) + dur) + '에 끝나요</div></div>'
      + '</div>'
      + '<div class="vve-lab">분류</div><div class="vve-chips" id="vveCat">' + cats + '</div>'
      + '<div class="vve-lab">요일</div><div class="vve-chips" id="vveDaysQ">' + qs + '</div>'
      + '<div class="vve-days" id="vveDays">' + dchips + '</div>'
      + '<div class="vve-ferr" id="vveErr">' + esc(f.err || '') + '</div>'
      + '<div class="vve-fbtns"><button type="button" class="vve-save" data-vv="red-save">저장</button>'
      + '<button type="button" class="vve-cancel" data-vv="red-cancel">취소</button></div>'
      + '</div>';
  }
  function routineEditorHtml() {
    var kid = ED.kid || curKid();
    var list = ED.list || [];
    var rows = list.length ? list.map(edItemHtml).join('')
      : '<div class="vve-empty">루틴이 하나도 없어요 · <b>＋ 새 루틴 추가</b>로 만들어 보세요</div>';
    var resetArea = ED.confirmReset
      ? '<span class="vve-cfm">샘플 루틴으로 되돌릴까요? <button type="button" class="vve-yes" data-vv="red-reset-yes">복원</button><button type="button" class="vve-no" data-vv="red-reset-no">취소</button></span>'
      : '<button type="button" class="vve-reset" data-vv="red-reset">↩️ 기본 루틴 복원</button>';
    return '<div class="vve-bg" data-vv="redclose" aria-hidden="true"></div>'
      + '<div class="vve-sheet" role="dialog" aria-modal="true" aria-label="루틴 편집">'
      + '<div class="vve-grab" aria-hidden="true"></div>'
      + '<div class="vve-head"><div class="vve-ttl"><b>✏️ 루틴 편집</b><small>' + kidLabel(kid) + ' · 비번 없이 바로 저장돼요</small></div>'
      + '<button type="button" class="vve-x" data-vv="redclose" aria-label="닫기">✕</button></div>'
      + '<div class="vve-body">'
      + '<div class="vve-note">🧸 학원 일정은 <b>학원 스케줄 앱</b>에서 고쳐 주세요 · 여기서는 루틴만 추가·수정·삭제해요.</div>'
      + edFormHtml()
      + '<div class="vve-list">' + rows + '</div>'
      + (ED.form ? '' : '<button type="button" class="vve-add" data-vv="red-add">＋ 새 루틴 추가</button>')
      + '<div class="vve-foot">' + resetArea + '</div>'
      + '</div></div>';
  }

  /* ---------- 📍 나들이 편집 시트 ---------- */
  function edOutingItemHtml(it) {
    var confirming = ED.confirmDel === it.id;
    var acts = confirming
      ? '<span class="vve-cfm">지울까요? <button type="button" class="vve-yes" data-vv="red-del-yes" data-id="' + esc(it.id) + '">지우기</button>'
        + '<button type="button" class="vve-no" data-vv="red-del-no">취소</button></span>'
      : '<button type="button" class="vve-act" data-vv="red-edit" data-id="' + esc(it.id) + '">수정</button>'
        + '<button type="button" class="vve-act del" data-vv="red-del" data-id="' + esc(it.id) + '" aria-label="' + esc(it.name) + ' 지우기">삭제</button>';
    var link = it.url ? '<span class="vve-itime">' + esc(it.btn || '홈') + ' · ' + esc(hostOf(it.url)) + '</span>' : '';
    return '<div class="vve-item k-out">'
      + '<div class="vve-imain">'
      + '<div class="vve-itop"><span class="vve-icat">📍 나들이</span>' + link + '</div>'
      + '<div class="vve-ittl">' + esc(it.name) + '</div>'
      + (it.desc ? '<div class="vve-idays">' + esc(it.desc) + '</div>' : '')
      + '</div>'
      + '<div class="vve-iacts">' + acts + '</div>'
      + '</div>';
  }
  function edOutFormHtml() {
    var f = ED.form;
    if (!f) return '';
    var btns = OUT_BTNS.map(function (b) {
      return '<button type="button" class="vve-chip' + (f.btn === b ? ' on' : '') + '" data-vv="red-obtn" data-b="' + esc(b) + '" aria-pressed="' + (f.btn === b ? 'true' : 'false') + '">' + esc(b) + '</button>';
    }).join('');
    return '<div class="vve-form" id="vveForm">'
      + '<div class="vve-fttl">' + (f.mode === 'edit' ? '✏️ 나들이 고치기' : '➕ 새 나들이 추가') + '</div>'
      + '<label class="vve-lab" for="vveName">장소 이름 (필수)</label>'
      + '<input class="vve-inp" id="vveName" type="text" maxlength="30" autocomplete="off" placeholder="예: 국립부산과학관" value="' + esc(f.name) + '">'
      + '<label class="vve-lab" for="vveDesc">메모 (지역 · 종류 · 팁)</label>'
      + '<input class="vve-inp" id="vveDesc" type="text" maxlength="60" autocomplete="off" placeholder="예: 부산 기장 · 과학·박물관 (월 휴관)" value="' + esc(f.desc) + '">'
      + '<label class="vve-lab" for="vveUrl">링크 (선택 · https://...)</label>'
      + '<input class="vve-inp" id="vveUrl" type="text" inputmode="url" maxlength="200" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="https://" value="' + esc(f.url) + '">'
      + '<div class="vve-lab">버튼 이름 (선택)</div><div class="vve-chips" id="vveOBtn">' + btns + '</div>'
      + '<div class="vve-ferr" id="vveErr">' + esc(f.err || '') + '</div>'
      + '<div class="vve-fbtns"><button type="button" class="vve-save" data-vv="red-save">저장</button>'
      + '<button type="button" class="vve-cancel" data-vv="red-cancel">취소</button></div>'
      + '</div>';
  }
  function outingEditorHtml() {
    var list = ED.list || [];
    var rows = list.length ? list.map(edOutingItemHtml).join('')
      : '<div class="vve-empty">장소가 하나도 없어요 · <b>＋ 새 나들이 추가</b>로 만들어 보세요</div>';
    var resetArea = ED.confirmReset
      ? '<span class="vve-cfm">기본 나들이 10곳으로 되돌릴까요? <button type="button" class="vve-yes" data-vv="red-reset-yes">복원</button><button type="button" class="vve-no" data-vv="red-reset-no">취소</button></span>'
      : '<button type="button" class="vve-reset" data-vv="red-reset">↩️ 기본 목록 복원</button>';
    return '<div class="vve-bg" data-vv="redclose" aria-hidden="true"></div>'
      + '<div class="vve-sheet" role="dialog" aria-modal="true" aria-label="나들이 편집">'
      + '<div class="vve-grab" aria-hidden="true"></div>'
      + '<div class="vve-head"><div class="vve-ttl"><b>✏️ 나들이 편집</b><small>가족 공용 · 비번 없이 바로 저장돼요</small></div>'
      + '<button type="button" class="vve-x" data-vv="redclose" aria-label="닫기">✕</button></div>'
      + '<div class="vve-body">'
      + '<div class="vve-note">📍 장소는 <b>수정</b>·<b>삭제</b>로 바꿀 수 있고, <b>다녀옴 체크</b> 기록은 그대로 남아요.</div>'
      + edOutFormHtml()
      + '<div class="vve-list">' + rows + '</div>'
      + (ED.form ? '' : '<button type="button" class="vve-add" data-vv="red-add">＋ 새 나들이 추가</button>')
      + '<div class="vve-foot">' + resetArea + '</div>'
      + '</div></div>';
  }

  /* ---------- 🍱 식단표 편집 시트 ---------- */
  function edMealItemHtml(it) {
    var confirming = ED.confirmDel === it.id;
    var acts = confirming
      ? '<span class="vve-cfm">지울까요? <button type="button" class="vve-yes" data-vv="red-del-yes" data-id="' + esc(it.id) + '">지우기</button>'
        + '<button type="button" class="vve-no" data-vv="red-del-no">취소</button></span>'
      : '<button type="button" class="vve-act" data-vv="red-edit" data-id="' + esc(it.id) + '">수정</button>'
        + '<button type="button" class="vve-act del" data-vv="red-del" data-id="' + esc(it.id) + '" aria-label="' + esc(it.day) + ' 식단 지우기">삭제</button>';
    return '<div class="vve-item k-meal">'
      + '<div class="vve-imain">'
      + '<div class="vve-itop"><span class="vve-itime">' + esc(it.day) + '</span>'
      + '<span class="vve-icat">' + esc(it.dow || '-') + '</span></div>'
      + '<div class="vve-ittl">' + esc(it.main) + '</div>'
      + (it.side ? '<div class="vve-idays">' + esc(it.side) + '</div>' : '')
      + '</div>'
      + '<div class="vve-iacts">' + acts + '</div>'
      + '</div>';
  }
  function edMealFormHtml() {
    var f = ED.form;
    if (!f) return '';
    var dchips = [1, 2, 3, 4, 5, 6, 0].map(function (w) {
      return '<button type="button" class="vve-dchip' + (f.dow === WD[w] ? ' on' : '') + (w === 0 ? ' sun' : (w === 6 ? ' sat' : '')) + '" data-vv="red-mdow" data-d="' + w + '" aria-pressed="' + (f.dow === WD[w] ? 'true' : 'false') + '">' + WD[w] + '</button>';
    }).join('');
    return '<div class="vve-form" id="vveForm">'
      + '<div class="vve-fttl">' + (f.mode === 'edit' ? '✏️ 식단 고치기' : '➕ 새 식단 추가') + '</div>'
      + '<label class="vve-lab" for="vveDay">날짜 (예: 31일)</label>'
      + '<input class="vve-inp" id="vveDay" type="text" maxlength="10" autocomplete="off" placeholder="예: 31일" value="' + esc(f.day) + '">'
      + '<div class="vve-lab">요일</div><div class="vve-days" id="vveMDow">' + dchips + '</div>'
      + '<label class="vve-lab" for="vveMain">메인 (밥 · 국/찌개 · 주찬)</label>'
      + '<input class="vve-inp" id="vveMain" type="text" maxlength="70" autocomplete="off" placeholder="예: 기장밥 · 소고기미역국 · 돼지불고기" value="' + esc(f.main) + '">'
      + '<label class="vve-lab" for="vveSide">곁들임 (채소 · 과일/간식)</label>'
      + '<input class="vve-inp" id="vveSide" type="text" maxlength="70" autocomplete="off" placeholder="예: 계란말이 · 배추김치 · 🍓 딸기 · 우유" value="' + esc(f.side) + '">'
      + '<div class="vve-ferr" id="vveErr">' + esc(f.err || '') + '</div>'
      + '<div class="vve-fbtns"><button type="button" class="vve-save" data-vv="red-save">저장</button>'
      + '<button type="button" class="vve-cancel" data-vv="red-cancel">취소</button></div>'
      + '</div>';
  }
  function mealEditorHtml() {
    var list = ED.list || [];
    var shown = list.filter(function (m) { return mealInWeek(m, V.mealWeek); });
    var rows = shown.length ? shown.map(edMealItemHtml).join('')
      : '<div class="vve-empty">' + (list.length ? '이 주차에 식단이 없어요 · <b>＋ 새 식단 추가</b>로 채워 보세요' : '식단표가 비어 있어요 · <b>＋ 새 식단 추가</b>로 만들어 보세요') + '</div>';
    var chips = [[0, '전체 30일'], [1, '1주차(1~7)'], [2, '2주차(8~14)'], [3, '3주차(15~21)'], [4, '4주차(22~30)']].map(function (c) {
      return '<button type="button" class="vv-mchip' + (V.mealWeek === c[0] ? ' on' : '') + '" data-vv="mweek" data-w="' + c[0] + '">' + c[1] + '</button>';
    }).join('');
    var resetArea = ED.confirmReset
      ? '<span class="vve-cfm">기본 30일 식단표로 되돌릴까요? <button type="button" class="vve-yes" data-vv="red-reset-yes">복원</button><button type="button" class="vve-no" data-vv="red-reset-no">취소</button></span>'
      : '<button type="button" class="vve-reset" data-vv="red-reset">↩️ 기본 식단표 복원</button>';
    return '<div class="vve-bg" data-vv="redclose" aria-hidden="true"></div>'
      + '<div class="vve-sheet" role="dialog" aria-modal="true" aria-label="식단표 편집">'
      + '<div class="vve-grab" aria-hidden="true"></div>'
      + '<div class="vve-head"><div class="vve-ttl"><b>✏️ 식단표 편집</b><small>가족 공용 · 비번 없이 바로 저장돼요</small></div>'
      + '<button type="button" class="vve-x" data-vv="redclose" aria-label="닫기">✕</button></div>'
      + '<div class="vve-body">'
      + '<div class="vve-note">🍱 지금 보이는 주차 기준이에요 · 아래 칩으로 주차를 바꿀 수 있어요.</div>'
      + '<div class="vv-mealchips vve-mchips">' + chips + '</div>'
      + edMealFormHtml()
      + '<div class="vve-list">' + rows + '</div>'
      + (ED.form ? '' : '<button type="button" class="vve-add" data-vv="red-add">＋ 새 식단 추가</button>')
      + '<div class="vve-foot">' + resetArea + '</div>'
      + '</div></div>';
  }
  /* ---------- 📚 한줄평 쓰기 시트 (비번 없음 · vacation/bookReviews/<kid>/<key> 잎 하나만) ---------- */
  function openReviewEditor(kid, key) {
    if (!V.open || !kid || !key) return;
    var book = null;
    readAllBooks(kid).forEach(function (b) { if (b.key === key) book = b; });
    if (!book) { toast('책을 찾지 못했어요 · 새로고침 해 주세요'); return; }
    var r = reviewOf(kid, key);
    ED.kind = 'review'; ED.kid = kid; ED.revKey = key; ED.list = [];
    ED.form = {
      mode: r ? 'edit' : 'add', title: book.title, author: book.author, cover: book.cover, ym: book.ym,
      stars: r ? r.stars : 0, text: r ? r.text : '', err: ''
    };
    ED.confirmDel = null; ED.confirmReset = false; ED._top = true;
    ED.open = true;
    edEl().classList.add('on');
    renderEditor();
    document.body.style.overflow = 'hidden';
  }
  function reviewEditorHtml() {
    var f = ED.form || { stars: 0, text: '', title: '', author: '', cover: '', ym: '' };
    var kid = ED.kid || curKid();
    var sc = Math.max(0, Math.min(5, Number(f.stars) || 0));
    var stars = '';
    for (var i = 1; i <= 5; i++) {
      stars += '<button type="button" class="vv-rvstar' + (i <= sc ? ' on' : '') + '" data-vv="red-star" data-s="' + i + '" aria-label="별점 ' + i + '점" aria-pressed="' + (i <= sc ? 'true' : 'false') + '">★</button>';
    }
    var delArea = ED.confirmDel === 'review'
      ? '<span class="vve-cfm">한줄평을 지울까요? <button type="button" class="vve-yes" data-vv="red-del-yes">지우기</button><button type="button" class="vve-no" data-vv="red-del-no">취소</button></span>'
      : '<button type="button" class="vve-reset vv-rvdel" data-vv="red-del">🗑️ 한줄평 지우기</button>';
    return '<div class="vve-bg" data-vv="redclose" aria-hidden="true"></div>'
      + '<div class="vve-sheet" role="dialog" aria-modal="true" aria-label="한줄평 쓰기">'
      + '<div class="vve-grab" aria-hidden="true"></div>'
      + '<div class="vve-head"><div class="vve-ttl"><b>✏️ 한줄평 쓰기</b><small>' + esc(kidLabel(kid)) + ' · 비번 없이 바로 저장돼요</small></div>'
      + '<button type="button" class="vve-x" data-vv="redclose" aria-label="닫기">✕</button></div>'
      + '<div class="vve-body">'
      + '<div class="vv-rvbook">' + bookCoverHtml(f.cover, f.title)
      + '<div class="vv-rvbinfo"><div class="vv-btop"><span class="vv-bmonth">' + esc(ymLabel(f.ym)) + '</span></div>'
      + '<div class="vv-btitle">' + esc(f.title || '') + '</div>'
      + (f.author ? '<div class="vv-bauthor">' + esc(f.author) + '</div>' : '') + '</div></div>'
      + '<div class="vve-lab">별점 (1~5)</div>'
      + '<div class="vv-rvstars" id="vveStars" role="group" aria-label="별점">' + stars + '</div>'
      + '<div class="vv-rvscore" id="vveScore">' + (sc ? (sc + '점 · ' + READ_WORDS[sc]) : '별을 눌러 별점을 골라 주세요') + '</div>'
      + '<label class="vve-lab" for="vveRevText">한줄평</label>'
      + '<textarea class="vve-inp vv-rvtext" id="vveRevText" rows="3" maxlength="120" placeholder="재미있었던 점, 기억에 남는 장면을 한 줄로!">' + esc(f.text || '') + '</textarea>'
      + '<div class="vv-rvcount" id="vveRevCount">' + String(f.text || '').length + ' / 120</div>'
      + '<div class="vve-ferr" id="vveErr">' + esc(f.err || '') + '</div>'
      + '<div class="vve-fbtns"><button type="button" class="vve-save" data-vv="red-save">저장</button>'
      + '<button type="button" class="vve-cancel" data-vv="red-cancel">취소</button></div>'
      + (f.mode === 'edit' ? '<div class="vve-foot">' + delArea + '</div>' : '')
      + '</div></div>';
  }
  function saveReviewForm() {
    var f = ED.form;
    if (!f || ED.kind !== 'review') return;
    var kid = ED.kid || curKid(), key = ED.revKey;
    if (!key) return;
    var stars = Math.round(Number(f.stars));
    var text = String(f.text == null ? '' : f.text).replace(/\s+/g, ' ').trim().slice(0, 120);
    var err = '';
    if (!(stars >= 1 && stars <= 5)) err = '별을 눌러 별점을 골라 주세요 (1~5)';
    else if (!text) err = '한줄평을 한 줄 적어 주세요';
    if (err) { f.err = err; renderEditor(); return; }
    if (window.write) window.write(reviewPath(kid, key), { stars: stars, text: text, updatedAt: Date.now() });
    var wasEdit = f.mode === 'edit';
    closeEditor();
    if (V.open) render();
    toast(wasEdit ? '✏️ 한줄평을 고쳤어요!' : '⭐ 한줄평을 저장했어요!');
  }
  function reviewEditorAction(a, el) {
    if (a === 'redclose') { closeEditor(); return; }
    if (a === 'red-star') {
      var s = Math.max(1, Math.min(5, Number(el.getAttribute('data-s')) || 0));
      if (ED.form) { ED.form.stars = s; ED.form.err = ''; renderEditor(); }
      return;
    }
    if (a === 'red-save') { saveReviewForm(); return; }
    if (a === 'red-cancel') { closeEditor(); return; }
    if (a === 'red-del') { ED.confirmDel = 'review'; renderEditor(); return; }
    if (a === 'red-del-no') { ED.confirmDel = null; renderEditor(); return; }
    if (a === 'red-del-yes') {
      var kid = ED.kid || curKid(), key = ED.revKey;
      if (key && window.write) window.write(reviewPath(kid, key), null);   /* 이 잎 하나만 지운다 */
      closeEditor();
      if (V.open) render();
      toast('🗑️ 한줄평을 지웠어요');
      return;
    }
  }
  function editorHtml() {
    if (ED.kind === 'review') return reviewEditorHtml();
    if (ED.kind === 'outing') return outingEditorHtml();
    if (ED.kind === 'meal') return mealEditorHtml();
    return routineEditorHtml();
  }
  function renderEditor() {
    if (!ED.open) return;
    var el = edEl();
    var prev = el.querySelector('.vve-body');
    var st = prev ? prev.scrollTop : 0;
    el.innerHTML = editorHtml();
    var b = el.querySelector('.vve-body');
    if (b) b.scrollTop = ED._top ? 0 : st;
    ED._top = false;
  }
  function nextMealDay() {
    var nums = [];
    (ED.list || []).forEach(function (m) { var n = mealDayNum(m.day); if (isFinite(n)) nums.push(n); });
    if (V.mealWeek) {
      var ranges = { 1: [1, 7], 2: [8, 14], 3: [15, 21], 4: [22, 30] };
      var r = ranges[V.mealWeek];
      for (var n = r[0]; n <= r[1]; n++) if (nums.indexOf(n) < 0) return n;
    }
    var max = 0;
    nums.forEach(function (x) { if (x > max) max = x; });
    return max + 1;
  }
  function dowForMealDay(n) {
    if (isFinite(n) && n >= 1 && n <= TOTAL) return WD[dowOfDay(n)];
    return WD[new Date().getDay()];
  }
  function mealDupDay(list, day, skipId) {
    for (var i = 0; i < list.length; i++) {
      if (skipId && list[i].id === skipId) continue;
      var a = mealDayNum(list[i].day), b = mealDayNum(day);
      if (isFinite(a) && isFinite(b)) { if (a === b) return true; }
      else if (normMealDay(list[i].day) === normMealDay(day)) return true;
    }
    return false;
  }
  function saveOutingForm() {
    var f = ED.form;
    if (!f) return;
    var name = String(f.name == null ? '' : f.name).replace(/\s+/g, ' ').trim().slice(0, 30);
    var desc = String(f.desc == null ? '' : f.desc).replace(/\s+/g, ' ').trim().slice(0, 60);
    var rawUrl = String(f.url == null ? '' : f.url).trim();
    var err = '';
    if (!name) err = '장소 이름을 적어 주세요';
    else if (rawUrl && normUrl(rawUrl) === null) err = '링크는 https:// 로 시작하는 주소만 넣어 주세요';
    if (err) { f.err = err; renderEditor(); return; }
    var url = rawUrl ? normUrl(rawUrl) : '';
    var isEdit = f.mode === 'edit' && f.id;
    var maxOrd = -1;
    ED.list.forEach(function (it) { if (isFinite(Number(it.order)) && Number(it.order) > maxOrd) maxOrd = Number(it.order); });
    var order = isEdit ? (isFinite(Number(f.order)) ? Number(f.order) : 0) : (maxOrd + 1);
    var it = { id: isEdit ? f.id : newOutingId(), name: name, desc: desc, url: url, btn: normOutBtn(f.btn), order: order };
    var list = ED.list.slice();
    if (isEdit) {
      var found = -1;
      for (var i = 0; i < list.length; i++) if (list[i].id === it.id) { found = i; break; }
      if (found >= 0) list[found] = it; else list.push(it);
    } else list.push(it);
    ED.list = outingSort(list);
    ED.form = null; ED.confirmDel = null; ED._top = true;
    saveOutings(ED.list);
    renderEditor();
    toast(isEdit ? '✏️ 나들이를 고쳤어요!' : '➕ 새 나들이를 추가했어요!');
  }
  function saveMealForm() {
    var f = ED.form;
    if (!f) return;
    var day = normMealDay(f.day);
    var main = String(f.main == null ? '' : f.main).replace(/\s+/g, ' ').trim().slice(0, 70);
    var side = String(f.side == null ? '' : f.side).replace(/\s+/g, ' ').trim().slice(0, 70);
    var dow = normDow(f.dow);
    var isEdit = f.mode === 'edit' && f.id;
    var err = '';
    var dn = mealDayNum(day);
    if (!day) err = '날짜를 적어 주세요 (예: 31일)';
    else if (isFinite(dn) && (dn < 1 || dn > 99)) err = '날짜 숫자는 1~99 사이로 적어 주세요';
    else if (!main) err = '메인 메뉴를 적어 주세요 (예: 밥 · 국 · 주찬)';
    else if (!dow) err = '요일을 골라 주세요';
    else if (mealDupDay(ED.list, day, isEdit ? f.id : null)) err = day + ' 식단이 이미 있어요 · 그 날을 고치거나 다른 날짜로 넣어 주세요';
    if (err) { f.err = err; renderEditor(); return; }
    var it = { id: isEdit ? f.id : newMealId(), day: day, dow: dow, main: main, side: side };
    var list = ED.list.slice();
    if (isEdit) {
      var found = -1;
      for (var i = 0; i < list.length; i++) if (list[i].id === it.id) { found = i; break; }
      if (found >= 0) list[found] = it; else list.push(it);
    } else list.push(it);
    ED.list = mealSort(list);
    ED.form = null; ED.confirmDel = null; ED._top = true;
    saveMeals(ED.list);
    renderEditor();
    toast(isEdit ? '✏️ 식단을 고쳤어요!' : '➕ 새 식단을 추가했어요!');
  }
  function saveEdForm() {
    if (ED.kind === 'review') { saveReviewForm(); return; }
    if (ED.kind === 'outing') { saveOutingForm(); return; }
    if (ED.kind === 'meal') { saveMealForm(); return; }
    saveRoutineForm();
  }
  function saveRoutineForm() {
    var f = ED.form;
    if (!f) return;
    var title = String(f.title == null ? '' : f.title).replace(/\s+/g, ' ').trim().slice(0, 30);
    var start = normStart(f.start);
    var dur = Math.round(Number(f.dur));
    var days = normDays(f.days);
    var err = '';
    if (!title) err = '루틴 이름을 적어 주세요';
    else if (!start) err = '시작 시간을 HH:MM으로 맞춰 주세요 (예: 10:00)';
    else if (!isFinite(dur) || dur < 5 || dur > 300) err = '길이는 5분~300분 사이로 적어 주세요';
    else if (toMin(start) + dur > 22 * 60 + 30) err = '밤 10시 30분 전에 끝나야 일정 보드에 나와요';
    else if (!days) err = '요일을 하나 이상 골라 주세요';
    if (err) { f.err = err; renderEditor(); return; }
    var isEdit = f.mode === 'edit' && f.id;
    var it = { id: isEdit ? f.id : newRoutineId(), title: title, start: start, dur: dur, cat: validRoutineCat(f.cat), days: days };
    var list = ED.list.slice();
    if (isEdit) {
      var found = -1;
      for (var i = 0; i < list.length; i++) if (list[i].id === it.id) { found = i; break; }
      if (found >= 0) list[found] = it; else list.push(it);
    } else list.push(it);
    ED.list = routineSort(list);
    ED.form = null; ED.confirmDel = null; ED._top = true;
    saveRoutines(ED.kid, ED.list);
    renderEditor();
    toast(isEdit ? '✏️ 루틴을 고쳤어요!' : '➕ 새 루틴을 추가했어요!');
  }
  function deleteRoutine(id) {
    ED.list = ED.list.filter(function (it) { return it.id !== id; });
    ED.confirmDel = null;
    if (ED.form && ED.form.mode === 'edit' && ED.form.id === id) ED.form = null;
    saveRoutines(ED.kid, ED.list);
    renderEditor();
    toast('🗑️ 루틴을 지웠어요');
  }
  function deleteEdItem(id) {
    if (ED.kind === 'outing') {
      ED.list = ED.list.filter(function (it) { return it.id !== id; });
      ED.confirmDel = null;
      if (ED.form && ED.form.mode === 'edit' && ED.form.id === id) ED.form = null;
      saveOutings(ED.list);
      renderEditor();
      toast('🗑️ 나들이를 지웠어요');
      return;
    }
    if (ED.kind === 'meal') {
      ED.list = ED.list.filter(function (it) { return it.id !== id; });
      ED.confirmDel = null;
      if (ED.form && ED.form.mode === 'edit' && ED.form.id === id) ED.form = null;
      saveMeals(ED.list);
      renderEditor();
      toast('🗑️ 식단을 지웠어요');
      return;
    }
    deleteRoutine(id);
  }
  function editorAction(a, el) {
    if (ED.kind === 'review') { reviewEditorAction(a, el); return; }
    if (a === 'redopen') { openEditor(); return; }
    if (a === 'redclose') { closeEditor(); return; }
    if (a === 'red-add') {
      ED.confirmDel = null; ED.confirmReset = false; ED._top = true;
      if (ED.kind === 'outing') {
        var maxOrd = -1;
        ED.list.forEach(function (it) { if (isFinite(Number(it.order)) && Number(it.order) > maxOrd) maxOrd = Number(it.order); });
        ED.form = { mode: 'add', id: null, name: '', desc: '', url: '', btn: '홈', order: maxOrd + 1, err: '' };
      } else if (ED.kind === 'meal') {
        var nd = nextMealDay();
        ED.form = { mode: 'add', id: null, day: nd + '일', dow: dowForMealDay(nd), main: '', side: '', err: '' };
      } else {
        ED.form = { mode: 'add', id: null, title: '', start: '10:00', dur: 20, cat: 'life', days: DAYS_WEEK, err: '' };
      }
      renderEditor(); return;
    }
    if (a === 'red-edit') {
      var eid = el.getAttribute('data-id'), hit = null;
      for (var i = 0; i < ED.list.length; i++) if (ED.list[i].id === eid) { hit = ED.list[i]; break; }
      if (!hit) return;
      ED.confirmDel = null; ED.confirmReset = false; ED._top = true;
      if (ED.kind === 'outing') {
        ED.form = { mode: 'edit', id: hit.id, name: hit.name, desc: hit.desc || '', url: hit.url || '', btn: hit.btn || '', order: hit.order, err: '' };
      } else if (ED.kind === 'meal') {
        ED.form = { mode: 'edit', id: hit.id, day: hit.day, dow: hit.dow || '', main: hit.main, side: hit.side || '', err: '' };
      } else {
        ED.form = { mode: 'edit', id: hit.id, title: hit.title, start: hit.start, dur: hit.dur, cat: hit.cat, days: hit.days, err: '' };
      }
      renderEditor(); return;
    }
    if (a === 'red-obtn') {
      if (ED.form && ED.kind === 'outing') {
        var ob = el.getAttribute('data-b');
        ED.form.btn = (ED.form.btn === ob) ? '' : ob;
        ED.form.err = ''; renderEditor();
      }
      return;
    }
    if (a === 'red-mdow') {
      if (ED.form && ED.kind === 'meal') {
        ED.form.dow = WD[Math.max(0, Math.min(6, Number(el.getAttribute('data-d')) || 0))];
        ED.form.err = ''; renderEditor();
      }
      return;
    }
    if (ED.kind !== 'routine') {
      if (a === 'red-save') { saveEdForm(); return; }
      if (a === 'red-cancel') { ED.form = null; renderEditor(); return; }
      if (a === 'red-del') { ED.confirmDel = el.getAttribute('data-id'); ED.confirmReset = false; renderEditor(); return; }
      if (a === 'red-del-yes') { deleteEdItem(el.getAttribute('data-id')); return; }
      if (a === 'red-del-no') { ED.confirmDel = null; renderEditor(); return; }
      if (a === 'red-reset') { ED.confirmReset = true; ED.confirmDel = null; renderEditor(); return; }
      if (a === 'red-reset-yes') {
        ED.form = null; ED.confirmDel = null; ED.confirmReset = false; ED._top = true;
        if (ED.kind === 'outing') {
          restoreDefaultOutings();
          ED.list = cloneOutings(outingList());
          renderEditor();
          toast('↩️ 기본 목록으로 되돌렸어요');
        } else {
          restoreDefaultMeals();
          ED.list = cloneMeals(mealList());
          renderEditor();
          toast('↩️ 기본 식단표로 되돌렸어요');
        }
        return;
      }
      if (a === 'red-reset-no') { ED.confirmReset = false; renderEditor(); return; }
      return;
    }
    if (a === 'red-cat') {
      if (ED.form) { ED.form.cat = validRoutineCat(el.getAttribute('data-c')); ED.form.err = ''; renderEditor(); }
      return;
    }
    if (a === 'red-dq') {
      if (ED.form) {
        var q = el.getAttribute('data-q');
        ED.form.days = q === 'all' ? ALL_DAYS : (q === 'we' ? DAYS_WEEKEND : DAYS_WEEK);
        ED.form.err = ''; renderEditor();
      }
      return;
    }
    if (a === 'red-day') {
      if (ED.form) {
        var dw = el.getAttribute('data-d'), cur = normDays(ED.form.days);
        if (cur.indexOf(dw) >= 0) cur = cur.replace(dw, ''); else cur = normDays(cur + dw);
        ED.form.days = cur; ED.form.err = ''; renderEditor();
      }
      return;
    }
    if (a === 'red-save') { saveEdForm(); return; }
    if (a === 'red-cancel') { ED.form = null; renderEditor(); return; }
    if (a === 'red-del') { ED.confirmDel = el.getAttribute('data-id'); ED.confirmReset = false; renderEditor(); return; }
    if (a === 'red-del-yes') { deleteRoutine(el.getAttribute('data-id')); return; }
    if (a === 'red-del-no') { ED.confirmDel = null; renderEditor(); return; }
    if (a === 'red-reset') { ED.confirmReset = true; ED.confirmDel = null; renderEditor(); return; }
    if (a === 'red-reset-yes') {
      ED.form = null; ED.confirmDel = null; ED.confirmReset = false; ED._top = true;
      restoreDefaultRoutines(ED.kid);
      ED.list = cloneRoutines(routineList(ED.kid));
      renderEditor();
      toast('↩️ 기본 루틴으로 되돌렸어요');
      return;
    }
    if (a === 'red-reset-no') { ED.confirmReset = false; renderEditor(); return; }
  }
  function updateEndHint() {
    var f = ED.form;
    if (!f) return;
    var h = document.getElementById('vveEndHint');
    if (!h) return;
    var s = normStart(f.start), d = Math.round(Number(f.dur));
    h.textContent = (s && isFinite(d) && d > 0) ? ('→ ' + toHM(toMin(s) + d) + '에 끝나요') : '';
  }
  document.addEventListener('input', function (ev) {
    var t = ev.target;
    if (TBED.open && t && t.id === 'tbSubject') { TBED.subject = t.value; if (TBED.err) { TBED.err = ''; var e0 = document.getElementById('tbErr'); if (e0) e0.textContent = ''; } return; }
    if (TBED.open && t && t.id === 'tbText') { TBED.text = t.value; if (TBED.err) { TBED.err = ''; var e1 = document.getElementById('tbErr'); if (e1) e1.textContent = ''; } return; }
    if (!ED.open || !ED.form) return;
    if (!t || !t.id) return;
    if (t.id === 'vveTitle') ED.form.title = t.value;
    else if (t.id === 'vveStart') { ED.form.start = t.value; updateEndHint(); }
    else if (t.id === 'vveDur') { ED.form.dur = t.value; updateEndHint(); }
    else if (t.id === 'vveName') ED.form.name = t.value;
    else if (t.id === 'vveDesc') ED.form.desc = t.value;
    else if (t.id === 'vveUrl') ED.form.url = t.value;
    else if (t.id === 'vveDay') ED.form.day = t.value;
    else if (t.id === 'vveMain') ED.form.main = t.value;
    else if (t.id === 'vveSide') ED.form.side = t.value;
    else if (t.id === 'vveRevText') {
      ED.form.text = t.value;
      var rc = document.getElementById('vveRevCount');
      if (rc) rc.textContent = String(t.value || '').length + ' / 120';
    }
    else return;
    if (ED.form.err) {
      ED.form.err = '';
      var e = document.getElementById('vveErr');
      if (e) e.textContent = '';
    }
  });

  window.VACA = {
    open: open, close: close, pop: pop, connect: connect, rootChanged: rootChanged,
    refresh: refreshDash, switchWho: switchWho,
    /* 테스트용 */
    state: function () {
      return {
        open: V.open, tab: V.tab, weeklyView: V.weeklyView, week: V.week, weekDow: V.weekDow,
        day: V.day, filter: V.filter, mealWeek: V.mealWeek, calMon: V.calMon, readMonth: V.readMonth, readView: V.readView,
        kid: curKid(), editing: ED.open, editKind: ED.kind, editKid: ED.kid, editCount: ED.list.length,
        outingCount: outingList().length, outingCustom: !!outingWrap(),
        mealCount: mealList().length, mealCustom: !!mealWrap(),
        bookCount: readAllBooks(curKid()).length, reviewCount: Object.keys(bookReviewMap(curKid())).length,
        tbCount: tbRows(curKid()).length, tbEditing: TBED.open,
        sync: {
          attached: SYNC.attached, acadOk: SYNC.acadOk, studyOk: SYNC.studyOk, readOk: SYNC.readOk,
          tbOk: SYNC.tbOk, tbErr: SYNC.tbErr
        }
      };
    },
    spineImgOf: spineImgOf, spineImgFromCover: spineImgFromCover,
    spineImgRows: SPINE_IMG_ROWS.length
  };
})();
