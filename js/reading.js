/* ===== 📖 윤·봄 영어 리딩 — 아지트 안 영어 리딩 책장 =====
   저장은 잎 경로만 쓴다 (기존 용돈·사자성어·영단어·어휘·수학퀴즈·쿠폰 기록과 겹치지 않는다).
     k1/reading/books/<bookId>          { n: 읽은 횟수, last: 'YYYY-MM-DD', log: ['YYYY-MM-DD', ...] }
     k1/reading/time/<date>/<entryId>   그날의 리딩 시간 칩 하나 (분, 숫자)
     k1/reading/goal                    이번 주 목표 분 (기본 100)
     k1/reading/custom/<sid>            { name, level, created, books: [{ id, t }] }
   윤 = k1, 봄 = k2. 아이마다 완전히 따로 저장된다. */
'use strict';
(function () {
  var WC = ['일', '월', '화', '수', '목', '금', '토'];
  var COLORS = ['c-butter', 'c-sky', 'c-rose', 'c-green', 'c-aqua', 'c-coral', 'c-lav', 'c-mint', 'c-peach', 'c-plum', 'c-lime', 'c-blue'];
  var LVCOL = ['#EE6A45', '#8466DC', '#3E9A5F', '#3B84C4', '#B08A3E'];

  /* ---------- 수록 도서 (봄 40권 · 윤 54권 = 총 94권) ---------- */
  var RD_SERIES = {
    k1: [
      {
        id: 'atoz', name: 'A to Z 미스터리', emoji: '📚',
        levels: [{
          id: 'az', label: 'A ~ Z', mini: 'A ~ Z', short: 'A to Z', tagName: 'A to Z',
          books: [
            { id: 'atoz-a', t: 'The Absent Author', tag: 'A' },
            { id: 'atoz-b', t: 'The Bald Bandit', tag: 'B' },
            { id: 'atoz-c', t: 'The Canary Caper', tag: 'C' },
            { id: 'atoz-d', t: 'The Deadly Dungeon', tag: 'D' },
            { id: 'atoz-e', t: 'The Empty Envelope', tag: 'E' },
            { id: 'atoz-f', t: "The Falcon's Feathers", tag: 'F' },
            { id: 'atoz-g', t: "The Goose's Gold", tag: 'G' },
            { id: 'atoz-h', t: 'The Haunted Hotel', tag: 'H' },
            { id: 'atoz-i', t: 'The Invisible Island', tag: 'I' },
            { id: 'atoz-j', t: "The Jaguar's Jewel", tag: 'J' },
            { id: 'atoz-k', t: 'The Kidnapped King', tag: 'K' },
            { id: 'atoz-l', t: 'The Lucky Lottery', tag: 'L' },
            { id: 'atoz-m', t: 'The Missing Mummy', tag: 'M' },
            { id: 'atoz-n', t: 'The Ninth Nugget', tag: 'N' },
            { id: 'atoz-o', t: 'The Orange Outlaw', tag: 'O' },
            { id: 'atoz-p', t: 'The Panda Puzzle', tag: 'P' },
            { id: 'atoz-q', t: 'The Quicksand Question', tag: 'Q' },
            { id: 'atoz-r', t: 'The Runaway Racehorse', tag: 'R' },
            { id: 'atoz-s', t: 'The School Skeleton', tag: 'S' },
            { id: 'atoz-t', t: 'The Talking T. Rex', tag: 'T' },
            { id: 'atoz-u', t: 'The Unwilling Umpire', tag: 'U' },
            { id: 'atoz-v', t: "The Vampire's Vacation", tag: 'V' },
            { id: 'atoz-w', t: 'The White Wolf', tag: 'W' },
            { id: 'atoz-x', t: "The X'ed-Out X-Ray", tag: 'X' },
            { id: 'atoz-y', t: 'The Yellow Yacht', tag: 'Y' },
            { id: 'atoz-z', t: 'The Zombie Zone', tag: 'Z' }
          ]
        }]
      },
      {
        id: 'mth', name: '매직트리하우스', emoji: '🌲',
        levels: [{
          id: 'n1', label: '1 ~ 28권', mini: '1 ~ 28', short: 'MTH', tagName: '매직트리하우스',
          books: [
            { id: 'mth-1', t: 'Dinosaurs Before Dark' },
            { id: 'mth-2', t: 'The Knight at Dawn' },
            { id: 'mth-3', t: 'Mummies in the Morning' },
            { id: 'mth-4', t: 'Pirates Past Noon' },
            { id: 'mth-5', t: 'Night of the Ninjas' },
            { id: 'mth-6', t: 'Afternoon on the Amazon' },
            { id: 'mth-7', t: 'Sunset of the Sabertooth' },
            { id: 'mth-8', t: 'Midnight on the Moon' },
            { id: 'mth-9', t: 'Dolphins at Daybreak' },
            { id: 'mth-10', t: 'Ghost Town at Sundown' },
            { id: 'mth-11', t: 'Lions at Lunchtime' },
            { id: 'mth-12', t: 'Polar Bears Past Bedtime' },
            { id: 'mth-13', t: 'Vacation Under the Volcano' },
            { id: 'mth-14', t: 'Day of the Dragon King' },
            { id: 'mth-15', t: 'Viking Ships at Sunrise' },
            { id: 'mth-16', t: 'Hour of the Olympics' },
            { id: 'mth-17', t: 'Tonight on the Titanic' },
            { id: 'mth-18', t: 'Buffalo Before Breakfast' },
            { id: 'mth-19', t: 'Tigers at Twilight' },
            { id: 'mth-20', t: 'Dingoes at Dinnertime' },
            { id: 'mth-21', t: 'Civil War on Sunday' },
            { id: 'mth-22', t: 'Revolutionary War on Wednesday' },
            { id: 'mth-23', t: 'Twister on Tuesday' },
            { id: 'mth-24', t: 'Earthquake in the Early Morning' },
            { id: 'mth-25', t: 'Stage Fright on a Summer Night' },
            { id: 'mth-26', t: 'Good Morning, Gorillas' },
            { id: 'mth-27', t: 'Thanksgiving on Thursday' },
            { id: 'mth-28', t: 'High Tide in Hawaii' }
          ]
        }]
      }
    ],
    k2: [
      {
        id: 'ort', name: 'ORT', emoji: '📚',
        levels: [
          {
            id: 'l1', label: 'Level 1', mini: 'Level 1', short: 'Lv1', tagName: 'ORT L1',
            books: [
              { id: 'ort-l1-1', t: 'Who Is It?' },
              { id: 'ort-l1-2', t: 'Floppy Floppy' },
              { id: 'ort-l1-3', t: 'Six in a Bed' },
              { id: 'ort-l1-4', t: 'A Good Trick' },
              { id: 'ort-l1-5', t: 'Fun at the Beach' },
              { id: 'ort-l1-6', t: 'The Pancake' }
            ]
          },
          {
            id: 'l2', label: 'Level 2', mini: 'Level 2', short: 'Lv2', tagName: 'ORT L2',
            books: [
              { id: 'ort-l2-1', t: "The Toy's Party" },
              { id: 'ort-l2-2', t: 'New Trainers' },
              { id: 'ort-l2-3', t: 'A New Dog' },
              { id: 'ort-l2-4', t: 'What a Bad Dog!' },
              { id: 'ort-l2-5', t: 'The Go-Kart' },
              { id: 'ort-l2-6', t: 'The Dream' }
            ]
          },
          {
            id: 'l3', label: 'Level 3', mini: 'Level 3', short: 'Lv3', tagName: 'ORT L3',
            books: [
              { id: 'ort-l3-1', t: 'On the Sand' },
              { id: 'ort-l3-2', t: 'The Egg Hunt' },
              { id: 'ort-l3-3', t: 'Nobody Wanted to Play' },
              { id: 'ort-l3-4', t: 'A Cat in the Tree' },
              { id: 'ort-l3-5', t: 'The Rope Swing' },
              { id: 'ort-l3-6', t: 'By the Stream' }
            ]
          },
          {
            id: 'l4', label: 'Level 4', mini: 'Level 4', short: 'Lv4', tagName: 'ORT L4',
            books: [
              { id: 'ort-l4-1', t: 'House for Sale' },
              { id: 'ort-l4-2', t: 'The New House' },
              { id: 'ort-l4-3', t: 'Come In!' },
              { id: 'ort-l4-4', t: 'The Secret Room' },
              { id: 'ort-l4-5', t: 'The Play' },
              { id: 'ort-l4-6', t: 'Storm!' }
            ]
          },
          {
            id: 'l5', label: 'Level 5', mini: 'Level 5', short: 'Lv5', tagName: 'ORT L5',
            books: [
              { id: 'ort-l5-1', t: 'The Magic Key' },
              { id: 'ort-l5-2', t: 'Pirate Adventure' },
              { id: 'ort-l5-3', t: 'The Dragon Tree' },
              { id: 'ort-l5-4', t: 'Gran' },
              { id: 'ort-l5-5', t: 'Castle Adventure' },
              { id: 'ort-l5-6', t: 'Village in the Snow' }
            ]
          }
        ]
      },
      {
        id: 'sir', name: '스텝인투리딩 1단계', chipName: '스텝인투리딩 1', emoji: '📘',
        levels: [{
          id: 'l1', label: 'Step 1', mini: 'Step 1', short: 'Step1', tagName: '스텝인투리딩 1',
          books: [
            { id: 'sir-l1-1', t: 'Big Egg' },
            { id: 'sir-l1-2', t: 'Cat Traps' },
            { id: 'sir-l1-3', t: 'Jack and Jill and Big Dog Bill' },
            { id: 'sir-l1-4', t: 'One Hundred Shoes' },
            { id: 'sir-l1-5', t: 'Mouse Makes Words' },
            { id: 'sir-l1-6', t: 'Wheels!' },
            { id: 'sir-l1-7', t: 'Watch Your Step, Mr. Rabbit!' },
            { id: 'sir-l1-8', t: 'Dancing Dinos' },
            { id: 'sir-l1-9', t: 'The Snowman' },
            { id: 'sir-l1-10', t: "Bear's Big Day" }
          ]
        }]
      }
    ]
  };

  /* ---------- 화면 상태 (저장되지 않음) ---------- */
  var RS = {
    kid: null, tab: 'shelf',
    series: { k1: null, k2: null },
    level: { k1: 'all', k2: 'all' },
    unread: { k1: false, k2: false },
    addOpen: false, addErr: ''
  };
  var RT = { k1: { base: 0, startedAt: null }, k2: { base: 0, startedAt: null } };
  var rdTick = null;
  var TK = 'agit.rd.timer.';

  /* ---------- 날짜 · 숫자 도구 ---------- */
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function todayS() { return ymd(new Date()); }
  function parseD(s) { var p = String(s).split('-'); return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2])); }
  function addDaysS(s, n) { var d = parseD(s); d.setDate(d.getDate() + n); return ymd(d); }
  function mmdd(s) { var p = String(s).split('-'); return p[1] + '-' + p[2]; }
  function koDate(s) { var p = String(s).split('-'); return Number(p[1]) + '월 ' + Number(p[2]) + '일'; }
  function lblDate(s) { var d = parseD(s); return Number(String(s).split('-')[1]) + '월 ' + Number(String(s).split('-')[2]) + '일 ' + WC[d.getDay()] + '요일'; }
  function weekDates() {
    var now = new Date();
    var dow = now.getDay();
    var diff = (dow === 0 ? -6 : 1 - dow);
    var mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diff);
    var out = [];
    for (var i = 0; i < 7; i++) out.push(ymd(new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i)));
    return out;
  }
  function fmtMin(m) {
    m = Math.max(0, Math.round(Number(m) || 0));
    if (m >= 60) { var h = Math.floor(m / 60), r = m % 60; return h + '시간' + (r ? ' ' + r + '분' : ''); }
    return m + '분';
  }
  function e2(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function listOf(v) {
    if (!v) return [];
    if (Array.isArray(v)) return v.filter(function (x) { return x != null; });
    var out = [];
    Object.keys(v).sort(function (a, b) { return Number(a) - Number(b) || String(a).localeCompare(String(b)); })
      .forEach(function (k) { if (v[k] != null) out.push(v[k]); });
    return out;
  }
  function logArr(l) {
    if (!l) return [];
    if (Array.isArray(l)) return l.slice();
    var out = [];
    Object.keys(l).sort(function (a, b) { return Number(a) - Number(b); }).forEach(function (k) { out.push(l[k]); });
    return out;
  }

  /* ---------- 저장된 기록 읽기 ---------- */
  function rdOf(kid) { var k = window.S && S.root && S.root[kid]; return (k && k.reading) || {}; }
  function rdRec(kid, id) {
    var b = rdOf(kid).books || {};
    var r = b[id];
    if (!r) return null;
    var n = Number(r.n) || 0;
    if (n <= 0) return null;
    return { n: n, last: r.last || null, log: logArr(r.log) };
  }
  function rdTimes(kid) { return rdOf(kid).time || {}; }
  function rdMinMap(kid) {
    var t = rdTimes(kid), out = {};
    Object.keys(t).forEach(function (d) {
      var m = t[d] || {}, s = 0;
      Object.keys(m).forEach(function (k) { var v = Number(m[k]); if (v > 0) s += v; });
      if (s > 0) out[d] = s;
    });
    return out;
  }
  function rdGoal(kid) { var v = parseInt(rdOf(kid).goal, 10); return (v >= 1 && v <= 999) ? v : 100; }

  /* ---------- 책장 목록 (기본 + 아이가 추가한 리더스) ---------- */
  function customList(kid) {
    var c = rdOf(kid).custom || {}, out = [];
    Object.keys(c).forEach(function (sid) {
      var v = c[sid];
      if (!v || !v.name) return;
      var books = listOf(v.books).filter(function (b) { return b && b.id && (b.t || b.title); })
        .map(function (b) { return { id: b.id, t: b.t || b.title }; });
      if (!books.length) return;
      out.push({
        id: 'c:' + sid, sid: sid, name: String(v.name), emoji: '📘', custom: true, created: v.created || '',
        levels: [{ id: 'lv', label: String(v.level || '기본'), mini: String(v.level || '기본'), short: String(v.level || '리더스'), tagName: String(v.name), books: books }]
      });
    });
    out.sort(function (a, b) { return String(a.created).localeCompare(String(b.created)) || a.sid.localeCompare(b.sid); });
    return out;
  }
  function seriesList(kid) {
    var out = [];
    (RD_SERIES[kid] || []).forEach(function (s) { out.push(s); });
    customList(kid).forEach(function (s) { out.push(s); });
    return out;
  }
  function selSeries(kid) {
    var list = seriesList(kid);
    if (!list.length) return null;
    var id = RS.series[kid], hit = null;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) { hit = list[i]; break; }
    if (!hit) { hit = list[0]; RS.series[kid] = hit.id; }
    return hit;
  }
  function seriesBooks(s) {
    var out = [];
    s.levels.forEach(function (lv, li) {
      lv.books.forEach(function (b, i) { out.push({ id: b.id, t: b.t, s: s, lv: lv, li: li, i: i, tag: b.tag || null }); });
    });
    return out;
  }
  function allBooks(kid) {
    var out = [];
    seriesList(kid).forEach(function (s) { seriesBooks(s).forEach(function (b) { out.push(b); }); });
    return out;
  }
  function bookById(kid, id) {
    var all = allBooks(kid);
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }
  function bookLabel(b) {
    if (b.tag) return b.tag + ' · #' + p2(b.i + 1);
    return (b.lv.short || 'Lv') + ' · #' + p2(b.i + 1);
  }
  function bookColor(b) { return COLORS[(b.i + b.li * 3) % COLORS.length]; }
  function statsOf(kid, s) {
    var total = 0, read = 0, per = [];
    s.levels.forEach(function (lv) {
      var t = 0, r = 0;
      lv.books.forEach(function (b) { t++; if (rdRec(kid, b.id)) r++; });
      total += t; read += r;
      per.push({ lv: lv, total: t, read: r, pct: t ? Math.round((r / t) * 100) : 0 });
    });
    return { total: total, read: read, pct: total ? Math.round((read / total) * 100) : 0, per: per };
  }
  function todayReads(kid) {
    var t = todayS(), c = 0, books = rdOf(kid).books || {};
    Object.keys(books).forEach(function (id) {
      var r = rdRec(kid, id);
      if (r) r.log.forEach(function (d) { if (d === t) c++; });
    });
    return c;
  }

  /* ---------- 타이머 ---------- */
  function timer(kid) { return RT[kid] || (RT[kid] = { base: 0, startedAt: null }); }
  function elapsed(kid) {
    var t = timer(kid);
    if (!t.startedAt) return t.base;
    return t.base + Math.floor((Date.now() - t.startedAt) / 1000);
  }
  function clockStr(sec) { sec = Math.max(0, Math.floor(sec)); return p2(Math.floor(sec / 60)) + ':' + p2(sec % 60); }
  function stopTick() { if (rdTick) { clearInterval(rdTick); rdTick = null; } }
  function startTick() {
    stopTick();
    rdTick = setInterval(function () {
      var v = document.getElementById('view-reading');
      if (!v || !v.classList.contains('on')) { stopTick(); return; }
      var el = document.querySelector('#rdBody .rd-clock');
      if (el) el.textContent = clockStr(elapsed(S.who));
    }, 500);
  }
  function saveTimerLocal(kid) {
    try { localStorage.setItem(TK + kid, JSON.stringify({ base: timer(kid).base })); } catch (e) { }
  }
  function loadTimerLocal(kid) {
    try {
      var raw = localStorage.getItem(TK + kid);
      if (!raw) return;
      var o = JSON.parse(raw);
      if (o && typeof o.base === 'number' && o.base > 0) RT[kid] = { base: Math.floor(o.base), startedAt: null };
    } catch (e) { }
  }
  function loadTimers() { loadTimerLocal('k1'); loadTimerLocal('k2'); }

  /* ---------- 쓰기 (잎 경로만) ---------- */
  function wBook(kid, id, val) {
    var m = {}; m[kid + '/reading/books/' + id] = val;
    if (window.writeMany) writeMany(m);
  }
  function addMinutes(mins) {
    var kid = S.who, d = todayS();
    var eid = 't' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    var path = kid + '/reading/time/' + d + '/' + eid;
    var m = {}; m[path] = Number(mins) || 0;
    if (window.writeMany) writeMany(m);
    toast('오늘 리딩 +' + mins + '분');
  }

  /* ---------- 동작 ---------- */
  function tapBook(id) {
    var kid = S.who;
    var bk = bookById(kid, id);
    if (!bk) return;
    var rec = rdRec(kid, id) || { n: 0, last: null, log: [] };
    rec.n += 1; rec.last = todayS(); rec.log.push(rec.last);
    wBook(kid, id, { n: rec.n, last: rec.last, log: rec.log });
    toast(bk.t + ' · ' + rec.n + '회 읽음!');
  }
  function minusBook(id) {
    var kid = S.who;
    var rec = rdRec(kid, id);
    if (!rec) return;
    var n = rec.n - 1, log = rec.log.slice();
    log.pop();
    if (n <= 0) wBook(kid, id, null);
    else wBook(kid, id, { n: n, last: log.length ? log[log.length - 1] : null, log: log });
    toast('읽음 1회를 되돌렸어요');
  }
  function delTime(date, eid) {
    var m = {}; m[S.who + '/reading/time/' + date + '/' + eid] = null;
    if (window.writeMany) writeMany(m);
    toast('시간 기록을 지웠어요');
  }
  function setGoal(v) {
    var n = parseInt(v, 10);
    if (isNaN(n) || n < 1 || n > 999) { toast('1~999분 사이로 넣어 주세요'); RD.enter(); return; }
    var m = {}; m[S.who + '/reading/goal'] = n;
    if (window.writeMany) writeMany(m);
    toast('이번 주 목표를 ' + n + '분으로 바꿨어요');
  }
  function switchKid(kid) {
    if (!window.KIDS || !KIDS[kid] || kid === S.who) return;
    S.who = kid;
    try { localStorage.setItem(window.WHO_KEY || 'agit.who.v1', kid); } catch (e) { }
    RD.enter();
  }
  function startTimer() {
    var t = timer(S.who);
    if (t.startedAt) return;
    t.startedAt = Date.now();
    RD.enter();
  }
  function pauseTimer() {
    var t = timer(S.who);
    if (!t.startedAt) return;
    t.base = elapsed(S.who); t.startedAt = null;
    saveTimerLocal(S.who);
    RD.enter();
  }
  function resetTimer() {
    var t = timer(S.who);
    t.base = 0; t.startedAt = null;
    saveTimerLocal(S.who);
    RD.enter();
  }
  function saveTimer() {
    var kid = S.who, e = elapsed(kid);
    if (e < 1) { toast('먼저 타이머를 시작해 주세요'); return; }
    var mins = Math.max(1, Math.round(e / 60));
    var t = timer(kid);
    t.base = 0; t.startedAt = null;
    saveTimerLocal(kid);
    addMinutes(mins);
  }
  function openAdd() {
    RS.addOpen = true; RS.addErr = '';
    if (window.histPush) histPush('reading-add');
    RD.enter();
    setTimeout(function () { var i = document.getElementById('rdAddName'); if (i) i.focus(); }, 80);
  }
  function closeAdd(noHist) {
    if (!RS.addOpen) return;
    RS.addOpen = false; RS.addErr = '';
    if (!noHist && window.histDrop) histDrop();
    RD.enter();
  }
  function saveAdd() {
    var kid = S.who;
    var nameI = document.getElementById('rdAddName');
    var lvI = document.getElementById('rdAddLevel');
    var tI = document.getElementById('rdAddTitles');
    var cI = document.getElementById('rdAddCount');
    var name = (nameI && nameI.value || '').trim();
    var level = (lvI && lvI.value || '').trim() || 'Level 1';
    var raw = (tI && tI.value || '').replace(/\r/g, '');
    var titles = raw.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
    var count = parseInt(cI && cI.value, 10);
    if (!name) { RS.addErr = '시리즈 이름을 적어 주세요.'; RD.enter(); return; }
    if (!titles.length) {
      if (!count || count < 1 || count > 100) { RS.addErr = '제목을 한 줄에 한 권씩 적거나, 자동으로 만들 권수(1~100)를 넣어 주세요.'; RD.enter(); return; }
      for (var i = 1; i <= count; i++) titles.push(name + ' #' + p2(i));
    }
    if (titles.length > 100) { RS.addErr = '한 시리즈에는 100권까지 넣을 수 있어요.'; RD.enter(); return; }
    var sid = 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    var books = titles.map(function (t, i) { return { id: 'cu-' + sid + '-' + (i + 1), t: t }; });
    RS.addOpen = false; RS.addErr = '';
    RS.series[kid] = 'c:' + sid;
    RS.level[kid] = 'all';
    if (window.histDrop) histDrop();
    var m = {};
    m[kid + '/reading/custom/' + sid] = { name: name, level: level, created: new Date().toISOString(), books: books };
    if (window.writeMany) writeMany(m);
    toast('📘 ' + name + ' · ' + books.length + '권을 책장에 꽂았어요!');
  }

  /* ---------- 그리기 : 책장 탭 ---------- */
  function bookCard(kid, b) {
    var rec = rdRec(kid, b.id), n = rec ? rec.n : 0, isRead = n > 0;
    var col = bookColor(b);
    var top = '<span class="rd-bktop"><span class="rd-bkid">' + e2(bookLabel(b)) + '</span>' +
      (isRead ? '<span class="rd-times">' + n + '회</span>' : '') + '</span>';
    var title = '<span class="rd-bktitle">' + e2(b.t) + '</span>';
    if (isRead) {
      return '<div class="rd-book ' + col + '" role="button" tabindex="0" data-rd="book" data-id="' + e2(b.id) + '" aria-label="' + e2(b.t) + ' — 지금 ' + n + '회 읽음. 누르면 한 번 더 기록">' + top + title +
        '<span class="rd-bkbot"><span class="rd-date">' + (rec.last ? mmdd(rec.last) : '') + '</span>' +
        '<span class="rd-tap">탭 +1회</span>' +
        '<button class="rd-minus" type="button" data-rd="minus" data-id="' + e2(b.id) + '" aria-label="' + e2(b.t) + ' 읽음 1회 되돌리기">−</button></span></div>';
    }
    return '<div class="rd-book unread" role="button" tabindex="0" data-rd="book" data-id="' + e2(b.id) + '" aria-label="' + e2(b.t) + ' — 읽음으로 기록">' + top + title +
      '<span class="rd-bkbot"><span class="rd-unread-t">안 읽음</span><span class="rd-tap">탭 +1회</span></span></div>';
  }

  function shelfHtml(kid, s) {
    var st = statsOf(kid, s);
    var wk = weekDates();
    var mins = rdMinMap(kid);
    var todayMin = mins[todayS()] || 0;
    var todayBooks = todayReads(kid);
    var goal = rdGoal(kid);
    var wkSum = 0;
    wk.forEach(function (d) { wkSum += mins[d] || 0; });
    var wkPct = goal > 0 ? Math.min(100, Math.round((wkSum / goal) * 100)) : 0;
    var achieved = wkSum >= goal;
    var totalMin = 0; Object.keys(mins).forEach(function (d) { totalMin += mins[d]; });

    var KID = window.KIDS && KIDS[kid] ? KIDS[kid] : { name: '' };
    var h = '';

    /* 진행률 카드 */
    var lvRows = st.per.map(function (p, i) {
      var cls = 'l' + ((i % 5) + 1);
      return '<div class="rd-lv ' + cls + '">' +
        '<div class="rd-lvtop"><b>' + e2(p.lv.mini || p.lv.label) + '</b><span>' + p.total + '권</span></div>' +
        '<div class="rd-lvpct">' + p.pct + '%</div>' +
        '<div class="rd-lvcnt">' + p.read + ' / ' + p.total + '</div>' +
        '<div class="rd-lvbar"><i style="width:' + p.pct + '%"></i></div></div>';
    }).join('');
    var progCard =
      '<section class="rd-card rd-prog" aria-label="진행률">' +
        '<div class="rd-proghead"><div class="rd-progname">🌿 ' + e2(KID.name) + ' · ' + e2(s.name) + '</div>' +
          '<div class="rd-prognum"><span class="rd-cnt">' + st.read + ' / ' + st.total + '권</span><span class="rd-pct">' + st.pct + '%</span></div></div>' +
        '<div class="rd-progbar"><i style="width:' + st.pct + '%"></i></div>' +
        '<div class="rd-lvgrid">' + lvRows + '</div>' +
      '</section>';

    /* 타이머 카드 */
    var t = timer(kid), running = !!t.startedAt, el = elapsed(kid);
    var timerCard =
      '<section class="rd-card rd-timer" aria-label="리딩 타이머">' +
        '<div class="rd-timerhead"><div class="rd-timertitle">⏱ 리딩 타이머</div>' +
          '<div class="rd-pills"><span>오늘 ' + todayBooks + '권</span><span class="min">오늘 ' + fmtMin(todayMin) + '</span></div></div>' +
        '<div class="rd-tbox">' +
          '<span class="rd-clock" role="timer">' + clockStr(el) + '</span>' +
          '<button class="rd-tbtn start' + (running ? ' run' : '') + '" data-rd="t-start" type="button">' + (running ? '⏸ 일시정지' : '▶ 시작') + '</button>' +
          '<button class="rd-tbtn save" data-rd="t-save" type="button">저장</button>' +
          '<button class="rd-tbtn reset" data-rd="t-reset" type="button" aria-label="타이머 초기화">↺</button>' +
        '</div>' +
        '<div class="rd-quick"><span class="rd-qlabel">바로 추가</span>' +
          '<button class="rd-qbtn" data-rd="plus" data-m="5" type="button">+5분</button>' +
          '<button class="rd-qbtn" data-rd="plus" data-m="10" type="button">+10분</button>' +
          '<button class="rd-qbtn" data-rd="plus" data-m="15" type="button">+15분</button>' +
          '<span class="rd-total">총 누적 <b>' + fmtMin(totalMin) + '</b></span></div>' +
        '<div class="rd-divider"></div>' +
        '<div class="rd-goalhead"><span class="rd-gl">🎯 이번 주 목표 (' + mmdd(wk[0]) + '~' + mmdd(wk[6]) + ')</span>' +
          '<span class="rd-gn"><b>' + wkSum + '</b> / <input class="rd-goalin" id="rdGoalIn" type="number" inputmode="numeric" min="1" max="999" step="5" value="' + goal + '" aria-label="이번 주 목표 분">분</span></div>' +
        '<div class="rd-goalbar"><i style="width:' + wkPct + '%"></i></div>' +
        '<div class="rd-goalfoot">' +
          (achieved ? '<span class="rd-achv">🏆 이번 주 목표 달성!</span>' : '<span class="rd-remain">목표까지 ' + Math.max(0, goal - wkSum) + '분 남았어요</span>') +
          '<span class="rd-goalpct">' + wkPct + '%</span></div>' +
      '</section>';

    h += '<div class="rd-twocol">' + progCard + timerCard + '</div>';

    /* 필터 */
    var lv = RS.level[kid] || 'all';
    var fchips = '<button class="rd-fchip' + (lv === 'all' ? ' on' : '') + '" data-rd="level" data-lv="all" type="button">전체 (' + st.total + ')</button>';
    if (s.levels.length > 1) {
      s.levels.forEach(function (x) {
        var cnt = 0; x.books.forEach(function (b) { cnt++; });
        fchips += '<button class="rd-fchip' + (lv === x.id ? ' on' : '') + '" data-rd="level" data-lv="' + e2(x.id) + '" type="button">' + e2(x.label) + ' (' + cnt + ')</button>';
      });
    }
    var un = !!RS.unread[kid];
    h += '<div class="rd-filters">' + fchips +
      '<button class="rd-unread' + (un ? ' on' : '') + '" data-rd="unread" type="button" role="switch" aria-checked="' + (un ? 'true' : 'false') + '"><span class="rd-cb">' + (un ? '✓' : '') + '</span>안 읽은 책만</button></div>';

    /* 레벨별 책 그리드 */
    var shown = 0;
    s.levels.forEach(function (x, li) {
      if (lv !== 'all' && lv !== x.id) return;
      var all = [], readCount = 0;
      x.books.forEach(function (b, i) {
        var rec = rdRec(kid, b.id);
        if (rec) readCount++;
        if (un && rec) return;
        all.push({ id: b.id, t: b.t, s: s, lv: x, li: li, i: i, tag: b.tag || null });
      });
      if (un && !all.length) return;
      shown += all.length;
      var tot = x.books.length;
      var pct = tot ? Math.round((readCount / tot) * 100) : 0;
      h += '<div class="rd-grphead"><span class="rd-dot" style="background:' + LVCOL[li % LVCOL.length] + '"></span><b>' + e2(x.label) + '</b>' +
        '<span class="rd-gc">' + readCount + ' / ' + tot + '권 (' + pct + '%)</span></div>';
      h += '<div class="rd-grid">' + all.map(function (b) { return bookCard(kid, b); }).join('') + '</div>';
    });
    if (un && shown === 0) {
      h += '<div class="rd-empty"><b>안 읽은 책이 없어요!</b><span>이 시리즈를 모두 읽었어요. ‘안 읽은 책만’을 끄면 전체 책이 보여요.</span></div>';
    }
    return h;
  }

  /* ---------- 그리기 : 날짜별 리딩 기록 탭 ---------- */
  function historyHtml(kid) {
    var KID = window.KIDS && KIDS[kid] ? KIDS[kid] : { name: '' };
    var books = allBooks(kid);
    var mins = rdMinMap(kid);
    var byDate = {};
    var readBooks = 0;
    books.forEach(function (b) {
      var rec = rdRec(kid, b.id);
      if (!rec) return;
      readBooks++;
      rec.log.forEach(function (d) {
        if (!byDate[d]) byDate[d] = { events: 0, list: [], map: {} };
        byDate[d].events++;
        if (!byDate[d].map[b.id]) {
          var item = { title: b.t, count: 0, tag: b.lv.tagName || b.s.name, color: COLORS[(b.i + b.li * 3) % COLORS.length] };
          byDate[d].map[b.id] = item;
          byDate[d].list.push(item);
        }
        byDate[d].map[b.id].count++;
      });
    });
    var dateSet = {};
    Object.keys(byDate).forEach(function (d) { if (byDate[d].events > 0) dateSet[d] = 1; });
    Object.keys(mins).forEach(function (d) { if (mins[d] > 0) dateSet[d] = 1; });
    var dates = Object.keys(dateSet).sort().reverse();

    var today = todayS();
    var cursor = dateSet[today] ? today : addDaysS(today, -1);
    var streak = 0;
    while (dateSet[cursor]) { streak++; cursor = addDaysS(cursor, -1); }

    var totalMin = 0; Object.keys(mins).forEach(function (d) { totalMin += mins[d]; });
    var h = '';
    h += '<div class="rd-stats">' +
      '<div class="rd-stat"><span class="rd-st-ic">🔥</span><span class="rd-st-lb">연속 리딩</span><b>' + streak + '일</b></div>' +
      '<div class="rd-stat"><span class="rd-st-ic">📚</span><span class="rd-st-lb">총 읽은 권수</span><b>' + readBooks + '권</b></div>' +
      '<div class="rd-stat"><span class="rd-st-ic">⏱</span><span class="rd-st-lb">총 리딩 시간</span><b>' + fmtMin(totalMin) + '</b></div>' +
      '</div>';

    var sub = streak > 0 ? (e2(KID.name) + '의 리딩 기록이 ' + streak + '일째 이어지고 있어요') : '책 표지를 누르거나 타이머를 저장하면 기록이 쌓여요';
    h += '<div class="rd-streakline"><b>' + (streak > 0 ? '🔥 ' + streak + '일 연속' : '아직 연속 기록이 없어요') + '</b><span>' + sub + '</span></div>';

    h += '<h2 class="rd-histtitle">날짜별 리딩 기록 <small>' + e2(KID.name) + ' · 누적 ' + readBooks + '권</small></h2>';

    if (!dates.length) {
      h += '<div class="rd-empty"><b>아직 기록이 없어요</b><span>책 표지를 누르거나 리딩 타이머를 저장하면 날짜별 기록이 여기에 모여요.</span></div>';
      return h;
    }
    dates.forEach(function (d) {
      var rec = byDate[d];
      var dayMins = mins[d] || 0;
      var isToday = d === today;
      var t = rdTimes(kid)[d] || {};
      var eids = Object.keys(t).filter(function (k) { return Number(t[k]) > 0; })
        .sort(function (a, b) { return String(a).localeCompare(String(b)); });
      h += '<article class="rd-day' + (isToday ? ' today' : '') + '" data-date="' + d + '">' +
        '<div class="rd-dayhead"><div class="rd-daydate"><b>' + lblDate(d) + '</b>' + (isToday ? '<em>오늘</em>' : '') + '</div>' +
          '<div class="rd-daymeta">' + (rec ? '<span>' + rec.events + '권</span>' : '') + (dayMins ? '<span>' + fmtMin(dayMins) + '</span>' : '') + '</div></div>';
      if (rec && rec.list.length) {
        h += '<div class="rd-bookchips">' + rec.list.map(function (b) {
          return '<span class="rd-bchip"><i class="rd-cdot ' + b.color + '"></i><b>' + e2(b.title) + '</b><small>' + e2(b.tag) + '</small><em>×' + b.count + '</em></span>';
        }).join('') + '</div>';
      }
      if (eids.length) {
        h += '<div class="rd-timechips">' + eids.map(function (k) {
          return '<span class="rd-tchip">⏱ ' + fmtMin(t[k]) + '<button type="button" data-rd="tdel" data-date="' + d + '" data-eid="' + e2(k) + '" aria-label="' + e2(lblDate(d)) + ' ' + t[k] + '분 기록 삭제">×</button></span>';
        }).join('') + '</div>';
      }
      if (!rec || !rec.list.length) {
        if (dayMins > 0) h += '<p class="rd-daynote">타이머·빠른 추가로 ' + fmtMin(dayMins) + '을 기록한 날이에요</p>';
      }
      h += '</article>';
    });
    return h;
  }

  /* ---------- 새 리더스 추가 패널 ---------- */
  function addPanelHtml(kid) {
    if (!RS.addOpen) return '';
    var KID = window.KIDS && KIDS[kid] ? KIDS[kid] : { name: '' };
    return '<section class="rd-addcard" aria-label="새 리더스 추가">' +
      '<h3>📘 새 리더스 추가</h3>' +
      '<p class="rd-addsub"><b>' + e2(KID.name) + '</b>이 책장에 새 시리즈를 꽂아요.</p>' +
      '<label class="rd-fl"><span>시리즈명</span><input id="rdAddName" type="text" maxlength="30" placeholder="예: 헨리 앤 머지" autocomplete="off"></label>' +
      '<label class="rd-fl"><span>레벨명</span><input id="rdAddLevel" type="text" maxlength="24" placeholder="예: Level 1 / 1단계" autocomplete="off"></label>' +
      '<label class="rd-fl"><span>제목 목록 <small>한 줄에 한 권씩</small></span><textarea id="rdAddTitles" rows="4" placeholder="한 줄에 한 권씩 적어 주세요."></textarea></label>' +
      '<label class="rd-fl rd-flc"><span>또는 자동으로</span><input id="rdAddCount" type="number" inputmode="numeric" min="1" max="100" placeholder="8"><span>권 만들기</span></label>' +
      (RS.addErr ? '<div class="rd-adderr" role="alert">' + e2(RS.addErr) + '</div>' : '') +
      '<div class="rd-addfoot"><button class="rd-abtn" type="button" data-rd="add-cancel">취소</button>' +
      '<button class="rd-abtn pri" type="button" data-rd="add-save">책장에 추가</button></div></section>';
  }

  /* ---------- 전체 그리기 ---------- */
  function enter() {
    var box = document.getElementById('rdBody');
    if (!box || !window.S || !S.root) return;
    var kid = S.who || 'k1';
    if (RS.kid !== kid) { RS.kid = kid; }
    var list = seriesList(kid);
    var s = selSeries(kid);
    var kidObj = window.KIDS && KIDS[kid] ? KIDS[kid] : { name: '' };

    var h = '';
    h += '<div class="rd-wrap">';
    h += '<div class="rd-toprow">' +
      '<button class="rd-back" type="button" data-rd="back" aria-label="아지트로"><i>‹</i> 아지트로</button>' +
      '<div class="rd-who" role="tablist" aria-label="아이 선택">' +
        '<button class="rd-wbt yun' + (kid === 'k1' ? ' on' : '') + '" type="button" data-rd="who" data-kid="k1" role="tab" aria-selected="' + (kid === 'k1') + '">윤</button>' +
        '<button class="rd-wbt bom' + (kid === 'k2' ? ' on' : '') + '" type="button" data-rd="who" data-kid="k2" role="tab" aria-selected="' + (kid === 'k2') + '">봄</button>' +
      '</div></div>';
    h += '<div class="rd-titlerow"><h1>📖 윤·봄 영어 리딩</h1></div>';
    h += '<p class="rd-sub">표지를 눌러 읽음 체크 · 날짜별 권수·시간 기록</p>';

    /* 시리즈 바 */
    h += '<div class="rd-seriesrow">';
    list.forEach(function (x) {
      var cnt = 0; x.levels.forEach(function (lv) { cnt += lv.books.length; });
      var nm = x.chipName || x.name;
      h += '<button class="rd-series' + (s && x.id === s.id ? ' on' : '') + '" type="button" data-rd="series" data-s="' + e2(x.id) + '">' +
        (x.emoji || '📚') + ' ' + e2(nm) + ' <b>(' + cnt + ')</b></button>';
    });
    h += '<button class="rd-series add" type="button" data-rd="add-open">+ 새 리더스 추가</button>';
    h += '</div>';

    /* 탭 */
    h += '<div class="rd-tabs" role="tablist">' +
      '<button class="rd-tab' + (RS.tab === 'shelf' ? ' on' : '') + '" type="button" data-rd="tab" data-tab="shelf" role="tab" aria-selected="' + (RS.tab === 'shelf') + '">📖 책 표지 &amp; 진행률</button>' +
      '<button class="rd-tab' + (RS.tab === 'history' ? ' on' : '') + '" type="button" data-rd="tab" data-tab="history" role="tab" aria-selected="' + (RS.tab === 'history') + '">📅 날짜별 리딩 기록</button>' +
      '</div>';

    h += addPanelHtml(kid);

    if (RS.tab === 'history') {
      h += '<div class="rd-tabbody">' + historyHtml(kid) + '</div>';
    } else if (s) {
      h += '<div class="rd-tabbody">' + shelfHtml(kid, s) + '</div>';
    }
    h += '</div>';
    box.innerHTML = h;

    var t = timer(kid);
    if (t.startedAt) startTick(); else stopTick();
  }

  function pop() {
    if (!RS.addOpen) return false;
    RS.addOpen = false; RS.addErr = '';
    enter();
    return true;
  }

  /* ---------- 클릭 / 키보드 ---------- */
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-rd]') : null;
    if (!el) return;
    var a = el.getAttribute('data-rd');
    if (a === 'back') { if (RS.addOpen) { closeAdd(); return; } if (window.go) go('map'); }
    else if (a === 'who') { switchKid(el.getAttribute('data-kid')); }
    else if (a === 'series') { if (S.who) { RS.series[S.who] = el.getAttribute('data-s'); RS.level[S.who] = 'all'; enter(); } }
    else if (a === 'level') { if (S.who) { RS.level[S.who] = el.getAttribute('data-lv'); enter(); } }
    else if (a === 'unread') { if (S.who) { RS.unread[S.who] = !RS.unread[S.who]; enter(); } }
    else if (a === 'tab') { RS.tab = el.getAttribute('data-tab'); enter(); }
    else if (a === 'book') { tapBook(el.getAttribute('data-id')); }
    else if (a === 'minus') { minusBook(el.getAttribute('data-id')); }
    else if (a === 'plus') { addMinutes(Number(el.getAttribute('data-m')) || 0); }
    else if (a === 't-start') { if (timer(S.who).startedAt) pauseTimer(); else startTimer(); }
    else if (a === 't-save') { saveTimer(); }
    else if (a === 't-reset') { resetTimer(); }
    else if (a === 'tdel') { delTime(el.getAttribute('data-date'), el.getAttribute('data-eid')); }
    else if (a === 'add-open') { openAdd(); }
    else if (a === 'add-cancel') { closeAdd(); }
    else if (a === 'add-save') { saveAdd(); }
  });

  document.addEventListener('change', function (ev) {
    if (ev.target && ev.target.id === 'rdGoalIn') setGoal(ev.target.value);
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Enter') return;
    if (ev.target && ev.target.id === 'rdGoalIn') { ev.target.blur(); return; }
    if (ev.target && ev.target.getAttribute && ev.target.getAttribute('data-rd') === 'book') {
      tapBook(ev.target.getAttribute('data-id'));
    }
  });

  loadTimers();

  window.RD = { enter: enter, pop: pop };
})();
