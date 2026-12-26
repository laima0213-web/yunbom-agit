/* 🌿 영단어 탐험 — 윤(초6·예비중)·봄(초3) 두 트랙 · 40일 × 10단어
   저장은 반드시 k1|k2/voca/... 와 k1|k2/stickers 잎 경로만 쓴다. */
(function () {
  'use strict';

  var DATA = window.VOCA_DATA || { k1: [], k2: [] };
  var PASS = 7;                       /* 10문제 중 7개 이상이면 클리어 */
  var WORLD = [
    { tag: 'WORLD 01', name: '새싹 숲', from: 1, to: 5 },
    { tag: 'WORLD 02', name: '반짝 해변', from: 6, to: 10 },
    { tag: 'WORLD 03', name: '구름 산', from: 11, to: 15 },
    { tag: 'WORLD 04', name: '별빛 성', from: 16, to: 20 },
    { tag: 'WORLD 05', name: '무지개 다리', from: 21, to: 25 },
    { tag: 'WORLD 06', name: '햇살 들판', from: 26, to: 30 },
    { tag: 'WORLD 07', name: '달빛 호수', from: 31, to: 35 },
    { tag: 'WORLD 08', name: '우주 정거장', from: 36, to: 40 }
  ];
  var CHAR_SVG =
    '<svg class="vc-svg" viewBox="0 0 120 132" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs>' +
        '<linearGradient id="vcg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DDF7E9"/><stop offset="1" stop-color="#A6E2C4"/></linearGradient>' +
        '<linearGradient id="vcg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD788"/><stop offset="1" stop-color="#F0A93C"/></linearGradient>' +
      '</defs>' +
      '<ellipse cx="60" cy="123" rx="29" ry="6" fill="#1E6B52" opacity=".10"/>' +
      '<path d="M60 44C60 30 49 22 37 22c0 14 10 22 23 22z" fill="#6FC9A1"/>' +
      '<path d="M60 44c0-16 11-25 24-25 0 15-11 25-24 25z" fill="#8EDCB8"/>' +
      '<path d="M60 44v9" stroke="#57B88F" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M60 50c-22 0-35 15-35 36 0 21 14 33 35 33s35-12 35-33c0-21-13-36-35-36z" fill="url(#vcg1)" stroke="#79CDA9" stroke-width="1.4"/>' +
      '<ellipse cx="47" cy="67" rx="9" ry="6" fill="#FFFFFF" opacity=".5"/>' +
      '<path d="M26 54c0-6 15-10 34-10s34 4 34 10c0 5-15 8-34 8s-34-3-34-8z" fill="url(#vcg2)"/>' +
      '<path d="M41 48c0-10 9-18 19-18s19 8 19 18c0 6-9 9-19 9s-19-3-19-9z" fill="#FFC763"/>' +
      '<path d="M41 48c0 6 9 9 19 9s19-3 19-9" fill="none" stroke="#E39A2C" stroke-width="2" stroke-linecap="round"/>' +
      '<ellipse cx="48" cy="81" rx="6.4" ry="7.4" fill="#2F3E36"/>' +
      '<ellipse cx="72" cy="81" rx="6.4" ry="7.4" fill="#2F3E36"/>' +
      '<circle cx="50.3" cy="78.3" r="2.3" fill="#fff"/>' +
      '<circle cx="74.3" cy="78.3" r="2.3" fill="#fff"/>' +
      '<circle cx="46" cy="84" r="1.1" fill="#fff" opacity=".75"/>' +
      '<circle cx="70" cy="84" r="1.1" fill="#fff" opacity=".75"/>' +
      '<ellipse cx="37" cy="91" rx="6" ry="4" fill="#F7A8A8" opacity=".6"/>' +
      '<ellipse cx="83" cy="91" rx="6" ry="4" fill="#F7A8A8" opacity=".6"/>' +
      '<path d="M55 90c2 4.5 8 4.5 10 0" fill="none" stroke="#2F3E36" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M97 39l2.2 5.4 5.4 2.2-5.4 2.2-2.2 5.4-2.2-5.4-5.4-2.2 5.4-2.2z" fill="#FFD766"/>' +
      '<path d="M17 70l1.6 3.9 3.9 1.6-3.9 1.6-1.6 3.9-1.6-3.9-3.9-1.6 3.9-1.6z" fill="#B7E6CF"/>' +
    '</svg>';

  /* ---------- 작은 도구 ---------- */
  function esc2(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function note(msg) { if (window.toast) toast(msg); }
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  /* ---------- 효과음 (Web Audio · 첫 손가락 터치에서 열린다) ---------- */
  var AC = null, SND = read('agit.voca.snd') !== '0';
  function acx() {
    var C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    if (!AC) { try { AC = new C(); } catch (e) { return null; } }
    if (AC.state === 'suspended') { try { AC.resume(); } catch (e) { } }
    return AC;
  }
  function tone(freq, start, dur, type, vol) {
    var c = AC; if (!c) return;
    try {
      var o = c.createOscillator(), g = c.createGain(), t = c.currentTime + start;
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol || 0.14, t + 0.014);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(c.destination);
      o.start(t); o.stop(t + dur + 0.03);
    } catch (e) { }
  }
  function sfx(kind) {
    if (!SND) return;
    if (!acx()) return;
    if (kind === 'ok') { tone(660, 0, 0.11, 'sine', 0.13); tone(990, 0.08, 0.15, 'sine', 0.11); }
    else if (kind === 'no') { tone(240, 0, 0.14, 'triangle', 0.12); tone(180, 0.11, 0.18, 'triangle', 0.1); }
    else if (kind === 'tap') { tone(560, 0, 0.06, 'sine', 0.08); }
    else if (kind === 'star') { [523, 659, 784, 1046].forEach(function (f, i) { tone(f, i * 0.085, 0.18, 'sine', 0.11); }); }
    else if (kind === 'win') { [523, 659, 784, 1046, 1318].forEach(function (f, i) { tone(f, i * 0.1, 0.22, 'triangle', 0.11); }); }
  }

  /* ---------- 발음 듣기 (en-US) ---------- */
  function pickVoice() {
    if (!window.speechSynthesis) return null;
    var v = null;
    try { v = speechSynthesis.getVoices() || []; } catch (e) { return null; }
    var i;
    for (i = 0; i < v.length; i++) if (/en[-_]US/i.test(v[i].lang)) return v[i];
    for (i = 0; i < v.length; i++) if (/^en/i.test(v[i].lang)) return v[i];
    return null;
  }
  function say(txt) {
    if (!window.speechSynthesis) { note('이 기기에서는 발음이 안 나와요'); return; }
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(txt));
      u.lang = 'en-US'; u.rate = 0.82; u.pitch = 1.05;
      var v = pickVoice(); if (v) u.voice = v;
      speechSynthesis.speak(u);
    } catch (e) { }
  }
  if (window.speechSynthesis) {
    try {
      speechSynthesis.onvoiceschanged = function () { pickVoice(); };
      speechSynthesis.getVoices();
    } catch (e) { }
  }

  /* ---------- 저장된 진행 (잎 경로만) ---------- */
  function kid() { return (window.S && S.root && S.who) ? S.root[S.who] : null; }
  function prog() { var k = kid(); return (k && k.voca) || {}; }
  function days() { return DATA[VS.track] || []; }
  function dayOf(n) { return days()[n - 1] || null; }
  function itemsOf(n) { var d = dayOf(n); return (d && d.w) || []; }
  function dkey(n) { return VS.track + 'd' + n; }
  function rec(n) { return (prog().days || {})[dkey(n)] || {}; }
  function bestOf(n) { return Number(rec(n).best) || 0; }
  function cleared(n) { return !!rec(n).pass; }
  function starCount() {
    var st = prog().stars || {}, n = 0;
    Object.keys(st).forEach(function (k) { if (k.indexOf(VS.track) === 0) n++; });
    return n;
  }
  function lvOf() { return Math.min(1 + Math.floor(allItems().length / 20), 1 + Math.floor(starCount() / 20)); }
  function clearedCount() {
    var n = 0, i;
    for (i = 1; i <= days().length; i++) if (cleared(i)) n++;
    return n;
  }
  function nextDay() {
    var i;
    for (i = 1; i <= days().length; i++) if (!cleared(i)) return i;
    return 0;
  }
  function starKey(n, i) { return VS.track + 'd' + n + '-' + i; }
  function hasStar(n, i) { return !!(prog().stars || {})[starKey(n, i)]; }
  function giveStar(n, i) {
    if (hasStar(n, i)) return 0;
    if (window.write) write(S.who + '/voca/stars/' + starKey(n, i), 1);
    return 1;
  }
  function wrongList() {
    var w = prog().wrong || {}, out = [];
    Object.keys(w).forEach(function (key) {
      var r = w[key]; if (!r) return;
      if (String(r.t || '') !== VS.track) return;
      var it = (itemsOf(Number(r.d)) || [])[Number(r.i)];
      if (!it) return;
      out.push({ key: key, d: Number(r.d), i: Number(r.i), it: it, at: Number(r.at) || 0 });
    });
    out.sort(function (a, b) { return b.at - a.at; });
    return out;
  }
  function addWrong(list) {
    if (!list || !list.length) return;
    var upd = {};
    list.forEach(function (x) {
      upd[S.who + '/voca/wrong/' + starKey(x.d, x.i)] = { t: VS.track, d: x.d, i: x.i, at: Date.now() };
    });
    if (window.writeMany) writeMany(upd);
  }

  /* ---------- 상태 ---------- */
  var VS = {
    track: null, mode: 'home', tab: 'learn',   /* tab: 'learn'(기본 학습) | 'game'(🎮 게임 모드) */
    day: 0, ci: 0, flip: false,
    q: null, qi: 0, pick: -1, res: null,
    m: null, noteOn: false, timer: null,
    whoSeen: null, viewOn: false   /* 마지막으로 본 로그인 아이(S.who) · 영단어 화면이 열려 있는지 */
  };
  /* 지금 로그인한 아이 — 'k1'(윤) 또는 'k2'(봄), 아직 선택 전이면 null */
  function curWho() {
    var w = (window.S && S.who) || '';
    return (w === 'k1' || w === 'k2') ? w : null;
  }
  /* 로그인한 아이의 트랙이 기본 — 기기에 저장된 지난 트랙(localStorage)보다 이게 먼저다 */
  function whoTrack() {
    var w = curWho() || 'k1';
    return DATA[w] && DATA[w].length ? w : 'k1';
  }
  function defTrack() { return whoTrack(); }
  function viewIsOn() {
    var el = document.getElementById('view-voca');
    return !!(el && el.classList && el.classList.contains('on'));
  }
  /* 영단어 화면을 새로 열 때(다른 탭에서 돌아오기 포함)와 아이가 바뀔 때
     현재 로그인한 아이의 트랙으로 맞춘다. 화면 안에서 트랙 버튼을 눌러 다른 트랙을
     구경/복습하는 것은 여기서 방해하지 않고, 화면을 다시 열면 다시 현재 아이 트랙으로. */
  function syncVoca() {
    var on = viewIsOn(), w = curWho();
    var opened = on && !VS.viewOn;               /* 화면이 새로 열림 */
    var whoChanged = !!w && w !== VS.whoSeen;    /* 로그인한 아이가 바뀜 */
    VS.viewOn = on;
    if (w) VS.whoSeen = w;
    /* 🎮 게임 화면이 열린 채 영단어 화면을 벗어나거나 아이가 바뀌면 게임 화면을 닫는다 */
    if (window.VG && VG.isOpen && VG.isOpen() && (!on || whoChanged)) VG.close(true);
    if (opened || whoChanged) {
      VS.track = whoTrack();
      if (whoChanged) VS.tab = 'learn';          /* 아이가 바뀌면 기본 학습 탭부터 (게임 모드는 그대로 존재) */
      if (VS.open) { closeToHome(true); return; }
      if (on) renderHome();
      return;
    }
    if (!VS.track) VS.track = whoTrack();
  }
  function trackName(t) {
    return t === 'k1' ? '초6·예비중 윤이 · 400' : '초3 봄이 · 기초 400';
  }

  /* ---------- 퀴즈 만들기 ---------- */
  function allItems() {
    var out = [], ds = days(), d, i;
    for (d = 0; d < ds.length; d++) {
      for (i = 0; i < (ds[d].w || []).length; i++) out.push({ d: d + 1, i: i, it: ds[d].w[i] });
    }
    return out;
  }
  function optsFor(item, field, bank) {
    var want = field === 'w' ? 0 : 1;
    var uniq = {}, opts = [], k;
    uniq[item[want]] = 1;
    opts.push(item[want]);
    var src = shuffle(bank);
    for (k = 0; k < src.length && opts.length < 4; k++) {
      var t = src[k].it[want];
      if (!t || uniq[t]) continue;
      uniq[t] = 1; opts.push(t);
    }
    return shuffle(opts);
  }
  function buildQuiz(list, bank) {
    return list.map(function (x, idx) {
      var it = x.it;
      var type = idx % 2 === 0 ? 'w2m' : 'm2w';
      if (type === 'w2m') {
        return { d: x.d, i: x.i, it: it, type: type, prompt: it[0], hint: it[2], opts: optsFor(it, 'm', bank), ans: it[1] };
      }
      return { d: x.d, i: x.i, it: it, type: type, prompt: it[1], hint: '', opts: optsFor(it, 'w', bank), ans: it[0] };
    });
  }
  function buildDayQuiz(n) {
    var list = itemsOf(n).map(function (it, i) { return { d: n, i: i, it: it }; });
    var same = list.slice();
    var bank = same.length >= 6 ? same : same.concat(allItems());
    return buildQuiz(list, bank);
  }

  /* ---------- 홈 ---------- */
  function renderHome() {
    var body = document.getElementById('vocaBody');
    if (!body) return;
    if (!days().length) {
      body.innerHTML = '<div class="vc-empty">단어를 불러오지 못했어요.<br>잠시 뒤 다시 열어 주세요.</div>';
      return;
    }
    var star = starCount(), nd = nextDay(), wrongN = wrongList().length;
    var clearedN = clearedCount();
    var totalW = allItems().length, totalD = days().length;

    var html = '<div class="vc-top">' +
      '<span class="vc-pill"><b>Lv.' + lvOf() + '</b> 단어 탐험가</span>' +
      '<span class="vc-pill star">★ <b>' + star + '</b> / ' + totalW + '</span>' +
      '<button class="vc-snd' + (SND ? ' on' : '') + '" data-vc="snd">♫ ' + (SND ? '효과음 켜짐' : '효과음 꺼짐') + '</button>' +
      '</div>';

    /* 학습 | 🎮 게임 모드 전환 알약 (기본 = 학습 · 기존 학습 화면은 그대로 보존) */
    html += '<div class="vc-modes" role="tablist" aria-label="영단어 모드">' +
      '<button type="button" role="tab" aria-selected="' + (VS.tab !== 'game') + '" class="' + (VS.tab !== 'game' ? 'on' : '') + '" data-vc="tab" data-t="learn"><span class="vc-mode-ic" aria-hidden="true">📖</span>학습</button>' +
      '<button type="button" role="tab" aria-selected="' + (VS.tab === 'game') + '" class="' + (VS.tab === 'game' ? 'on' : '') + '" data-vc="tab" data-t="game"><span class="vc-mode-ic" aria-hidden="true">🎮</span>게임 모드</button>' +
      '</div>';

    if (VS.tab === 'game' && window.VG) {
      html += window.VG.homeHtml();
      body.innerHTML = html;
      return;
    }

    html += '<div class="vc-tracks">' +
      '<button class="' + (VS.track === 'k1' ? 'on' : '') + '" data-vc="track" data-t="k1">' + trackName('k1') + '</button>' +
      '<button class="' + (VS.track === 'k2' ? 'on' : '') + '" data-vc="track" data-t="k2">' + trackName('k2') + '</button>' +
      '</div>';

    html += '<div class="vc-hero">' +
      '<div class="vc-hl">' +
        '<span class="vc-kick">하루 10단어 · ' + clearedN + '/' + totalD + '일 탐험</span>' +
        '<h3>단어를 모으면,<br>모험이 시작돼!</h3>' +
        '<div class="vc-hbtn">' +
          '<button class="vc-b1" data-vc="stage">' + (nd ? '스테이지 ' + pad2(nd) + ' 도전' : '복습 도전') + '</button>' +
          '<button class="vc-b2" data-vc="cards">카드로 연습</button>' +
        '</div>' +
      '</div>' +
      '<div class="vc-hr">' + CHAR_SVG + '</div>' +
      '</div>';

    html += '<div class="vc-sec"><h4>영단어 탐험 지도</h4><span>클리어하면 ⭐ 스티커!</span></div>';

    html += WORLD.map(function (w) {
      var doneIn = 0;
      for (var d = w.from; d <= w.to; d++) if (cleared(d)) doneIn++;
      var cur = (nd && nd >= w.from && nd <= w.to);
      var btns = '';
      for (var n = w.from; n <= w.to; n++) {
        var ok = cleared(n);
        var isNext = (n === nd);
        btns += '<button class="vc-day' + (ok ? ' done' : '') + (isNext ? ' now' : '') + '" data-vc="day" data-d="' + n + '">' +
          '<span class="vc-dn">' + pad2(n) + '</span>' +
          '<span class="vc-ds">' + (ok ? '⭐완료' : (isNext ? '도전!' : (n - w.from + 1) + '일차')) + '</span>' +
          '</button>';
      }
      return '<div class="vc-world' + (cur ? ' cur' : '') + '">' +
        '<div class="vc-wh"><span class="vc-wtag">' + w.tag + '</span>' +
        '<b>' + w.name + '</b>' +
        '<span class="vc-wn">' + doneIn + ' / ' + (w.to - w.from + 1) + '</span></div>' +
        '<div class="vc-days">' + btns + '</div></div>';
    }).join('');

    html += '<div class="vc-minirow">' +
      '<div class="vc-mini">' +
        '<span class="vc-mtag mint">MINI GAME</span>' +
        '<b>찰떡 짝꿍 찾기</b>' +
        '<p>영단어와 뜻 4쌍을<br>빠르게 연결해 봐!</p>' +
        '<button class="vc-mb" data-vc="match">짝맞추기 시작</button>' +
      '</div>' +
      '<div class="vc-mini">' +
        '<span class="vc-mtag lav">REVIEW NOTE</span>' +
        '<b>오답 복습 노트</b>' +
        '<p>헷갈린 단어만 모아서<br>다시 풀어 봐요</p>' +
        '<button class="vc-mb gho" data-vc="note">복습 노트 열기' + (wrongN ? ' (' + wrongN + ')' : '') + '</button>' +
      '</div>' +
      '</div>';

    body.innerHTML = html;
  }

  /* ---------- 전체 화면 학습 틀 ---------- */
  function openPlay() {
    var v = document.getElementById('vcView');
    if (!v) return;
    if (!VS.open) { VS.open = true; if (window.histPush) histPush('voca'); }
    v.classList.add('on');
    document.body.style.overflow = 'hidden';
    v.scrollTop = 0;
  }
  function closePlay(noHist) {
    var v = document.getElementById('vcView');
    if (!v || !VS.open) return;
    VS.open = false;
    v.classList.remove('on');
    document.body.style.overflow = '';
    if (!noHist && window.histDrop) histDrop();
  }
  function resetPlay() {
    if (VS.timer) { clearTimeout(VS.timer); VS.timer = null; }
    VS.mode = 'home'; VS.q = null; VS.m = null; VS.res = null;
    VS.day = 0; VS.qi = 0; VS.pick = -1; VS.ok = 0;
    matched = {};
  }
  function closeToHome(noHist) {
    if (!VS.open) return;
    closePlay(noHist);
    resetPlay();
    renderHome();
  }
  function pop() {
    if (!VS.open) return false;
    closeToHome(true);
    return true;
  }
  function barTop(kind, day) {
    var title = kind === 'cards' ? ('DAY ' + pad2(day) + ' · 카드 연습')
      : kind === 'match' ? '찰떡 짝꿍 찾기'
      : kind === 'review' ? '오답 복습'
      : ('DAY ' + pad2(day) + ' · ' + ((dayOf(day) || {}).n || '스테이지'));
    var cnt = '';
    if (kind === 'cards') cnt = (VS.ci + 1) + ' / ' + itemsOf(day).length;
    else if (kind === 'quiz' || kind === 'review') cnt = '문제 ' + Math.min(VS.qi + 1, (VS.q || []).length) + ' / ' + (VS.q || []).length;
    else if (kind === 'match') cnt = '4쌍';
    return '<div class="vc-lbar"><button class="vc-bk" data-vc="close">←</button>' +
      '<div class="vc-lt">' + esc2(title) + '</div>' +
      '<div class="vc-lc">' + cnt + '</div></div>';
  }
  function paint(html) {
    var box = document.getElementById('vcLearn');
    if (box) box.innerHTML = html;
  }

  /* ---------- 카드 연습 ---------- */
  function startCards(n) {
    if (!itemsOf(n).length) { note('이 일차 단어를 찾지 못했어요'); return; }
    VS.mode = 'cards'; VS.day = n; VS.ci = 0; VS.flip = false;
    openPlay(); renderCards();
  }
  function renderCards() {
    var it = itemsOf(VS.day)[VS.ci];
    if (!it) { startQuiz(VS.day); return; }
    var w = it[0], m = it[1], p = it[2], e = it[3], em = it[4];
    var ex = esc2(e).replace(new RegExp('\\b' + esc2(w) + '\\b', 'ig'), '<b>$&</b>');
    var html = barTop('cards', VS.day);
    html += '<div class="vc-cwrap"><button class="vc-card' + (VS.flip ? ' flip' : '') + '" data-vc="flip">' +
      '<span class="vc-face vc-front">' +
        '<span class="vc-tag">DAY ' + pad2(VS.day) + ' · 단어 카드</span>' +
        '<span class="vc-word">' + esc2(w) + '</span>' +
        '<span class="vc-pron">[' + esc2(p) + ']</span>' +
        '<span class="vc-say" data-vc="say" data-t="' + esc2(w) + '">🔊 발음 듣기</span>' +
        '<span class="vc-tapz">카드를 누르면 뜻이 보여요</span>' +
      '</span>' +
      '<span class="vc-face vc-back">' +
        '<span class="vc-tag">뜻과 예문</span>' +
        '<span class="vc-mlbl">뜻</span>' +
        '<span class="vc-mean">' + esc2(m) + '</span>' +
        '<span class="vc-ex">' + ex + '</span>' +
        '<span class="vc-exm">' + esc2(em) + '</span>' +
        '<span class="vc-say sm" data-vc="sayw" data-t="' + esc2(w) + '">🔊 단어 다시 듣기</span>' +
      '</span></button></div>';
    html += '<div class="vc-ctrl">' +
      '<button class="hmm" data-vc="hmm">🤔 다시 볼래요</button>' +
      '<button class="ok" data-vc="know">이제 알겠어요</button>' +
      '</div>';
    paint(html);
  }
  function cardStep(known) {
    var it = itemsOf(VS.day)[VS.ci];
    if (known) {
      if (giveStar(VS.day, VS.ci)) sfx('star'); else sfx('tap');
    } else {
      addWrong([{ d: VS.day, i: VS.ci }]);
      note('🤔 오답 노트에 담아 두었어요');
      sfx('tap');
    }
    if (VS.ci + 1 < itemsOf(VS.day).length) {
      VS.ci++; VS.flip = false;
      renderCards();
    } else {
      finishCards();
    }
  }
  function finishCards() {
    if (window.write) write(S.who + '/voca/days/' + dkey(VS.day) + '/learn', 1);
    var html = barTop('cards', VS.day);
    html += '<div class="vc-result">' +
      '<div class="vc-em">🌿</div>' +
      '<h3>카드 ' + itemsOf(VS.day).length + '장 완료!</h3>' +
      '<p class="vc-rp">이제 스테이지에 도전해서<br>10문제 중 <b>7개 이상</b> 맞히면 <b>⭐ 스티커 1개</b>!</p>' +
      '<div class="vc-rbtns"><button class="gho" data-vc="home">지도로</button>' +
      '<button class="pri" data-vc="toquiz">스테이지 도전 ▶</button></div>' +
      '</div>';
    paint(html);
    sfx('win');
  }

  /* ---------- 스테이지 퀴즈 ---------- */
  function startQuiz(n, list) {
    VS.day = n;
    VS.q = list || buildDayQuiz(n);
    VS.qi = 0; VS.pick = -1; VS.res = null; VS.ok = 0;
    VS.mode = list ? 'review' : 'quiz';
    openPlay(); renderQuiz();
  }
  function startReview() {
    var w = wrongList();
    if (!w.length) { note('아직 오답이 없어요!'); return; }
    var list = w.slice(0, 10).map(function (x) { return { d: x.d, i: x.i, it: x.it }; });
    var bank = allItems();
    startQuiz(list[0].d, buildQuiz(shuffle(list), bank));
  }
  function renderQuiz() {
    var box = document.getElementById('vcLearn');
    if (!box) return;
    if (VS.res) { renderResult(); return; }
    var q = (VS.q || [])[VS.qi];
    if (!q) { finishQuiz(); return; }
    var html = barTop(VS.mode === 'review' ? 'review' : 'quiz', VS.day);
    html += '<div class="vc-qprog"><i style="width:' + Math.round((VS.qi / (VS.q.length || 1)) * 100) + '%"></i></div>';
    html += '<div class="vc-qcard">' +
      '<div class="vc-qtype">' + (q.type === 'w2m' ? '뜻이 무엇일까요?' : '어떤 단어일까요?') + '</div>' +
      '<div class="vc-qword">' + esc2(q.prompt) + (q.hint ? '<small>[' + esc2(q.hint) + ']</small>' : '') + '</div>' +
      (q.type === 'w2m' ? '<button class="vc-qs" data-vc="say" data-t="' + esc2(q.it[0]) + '">🔊 발음 듣기</button>' : '') +
      '<div class="vc-opts">' + q.opts.map(function (o, i) {
        var cls = '';
        if (VS.pick >= 0) {
          if (o === q.ans) cls = ' ok';
          else if (i === VS.pick) cls = ' no';
        }
        return '<button class="vc-opt' + cls + '" data-vc="pick" data-i="' + i + '">' + esc2(o) + '</button>';
      }).join('') + '</div>';
    if (VS.pick >= 0) {
      var good = q.opts[VS.pick] === q.ans;
      html += '<div class="vc-fb ' + (good ? 'ok' : 'no') + '">' +
        (good ? '<b>정답이에요! 🎉</b> ' + esc2(q.it[0]) + ' = ' + esc2(q.it[1])
              : '<b>아쉬워요</b> 정답은 <b>' + esc2(q.ans) + '</b>' + (q.type === 'm2w' ? ' (' + esc2(q.it[2]) + ')' : '') + '.' ) +
        '</div>';
      if (!good) html += '<button class="vc-next" data-vc="next">다음 문제 ▶</button>';
    }
    html += '</div>';
    if (VS.mode !== 'review') {
      html += '<div class="vc-foot"><button class="vc-tolink" data-vc="tocards">이 일차 단어 카드로 연습하기</button></div>';
    }
    box.innerHTML = html;
  }
  function pickOpt(i) {
    if (VS.pick >= 0) return;
    var q = VS.q[VS.qi];
    VS.pick = i;
    var good = q.opts[i] === q.ans;
    if (good) {
      VS.ok = (VS.ok || 0) + 1;
      giveStar(q.d, q.i);
      if (VS.mode === 'review' && window.write) write(S.who + '/voca/wrong/' + starKey(q.d, q.i), null);
      sfx('ok');
      renderQuiz();
      VS.timer = setTimeout(function () { VS.timer = null; nextQ(); }, 720);
    } else {
      addWrong([{ d: q.d, i: q.i }]);
      sfx('no');
      renderQuiz();
    }
  }
  function nextQ() {
    if (VS.timer) { clearTimeout(VS.timer); VS.timer = null; }
    if (VS.qi + 1 < (VS.q || []).length) {
      VS.qi++; VS.pick = -1;
      renderQuiz();
    } else {
      finishQuiz();
    }
  }
  function finishQuiz() {
    var right = VS.ok || 0;
    var total = (VS.q || []).length;
    var star = 0, first = false;
    if (VS.mode === 'quiz') {
      var before = bestOf(VS.day);
      var upd = {};
      upd[S.who + '/voca/days/' + dkey(VS.day) + '/best'] = Math.max(before, right);
      upd[S.who + '/voca/days/' + dkey(VS.day) + '/at'] = Date.now();
      upd[S.who + '/voca/days/' + dkey(VS.day) + '/n'] = (Number(rec(VS.day).n) || 0) + 1;
      if (right >= PASS && !cleared(VS.day)) {
        first = true;
        star = 1;
        upd[S.who + '/voca/days/' + dkey(VS.day) + '/pass'] = 1;
        /* 별을 실제로 받은 시점 — '오늘 모은 쿠폰' 집계용. 잎 경로에 한 번만 쓴다 */
        upd[S.who + '/voca/rewardAt/' + dkey(VS.day)] = Date.now();
        upd[S.who + '/stickers'] = (Number((kid() || {}).stickers) || 0) + 1;
      }
      if (window.writeMany) writeMany(upd);
      if (first) sfx('win'); else sfx('star');
    } else {
      sfx('star');
    }
    VS.res = { right: right, total: total, star: star, first: first, mode: VS.mode, day: VS.day };
    renderResult();
  }
  var MESS = ['🌱', '🌱', '🌿', '🌿', '🍀', '🍀', '🌳', '🌟', '🌟', '🏆', '🏆'];
  function renderResult() {
    var r = VS.res, pct = Math.round((r.right / r.total) * 100);
    var em, msg;
    if (r.mode === 'review') {
      em = r.right === r.total ? '🌟' : '🌿';
      msg = r.right === r.total ? '복습 완벽해요!' : '복습 완료!';
    } else {
      em = r.right >= 9 ? '🏆' : r.right >= PASS ? '🌳' : r.right >= 4 ? '🌿' : '🌱';
      msg = r.right >= 9 ? '완벽해요! 단어 탐험가!' : r.right >= PASS ? '스테이지 클리어!' : '조금만 더! 다시 도전해 봐요';
    }
    var html = barTop(r.mode === 'review' ? 'review' : 'quiz', r.day);
    html += '<div class="vc-result">' +
      '<div class="vc-em">' + em + '</div>' +
      '<h3>' + msg + '</h3>' +
      '<div class="vc-score">' + r.right + '<small> / ' + r.total + '</small></div>' +
      '<div class="vc-pbar"><i style="width:' + pct + '%"></i></div>';
    if (r.first) {
      html += '<div class="vc-award"><span class="em2">⭐</span><div><b>아지트 스티커 1개!</b>' +
        '<span>처음으로 이 스테이지를 클리어했어요</span></div></div>';
    } else if (r.mode === 'quiz' && r.right >= PASS) {
      html += '<p class="vc-rp">이미 클리어한 스테이지예요 · 연습 완료!<br>별은 <b>★ ' + starCount() + ' / ' + allItems().length + '</b>개 모았어요</p>';
    } else if (r.mode === 'quiz') {
      html += '<p class="vc-rp">7개 이상 맞히면 <b>⭐ 스티커 1개</b>!<br>오답은 복습 노트에 담아 두었어요</p>';
    } else {
      html += '<p class="vc-rp">오답 복습 완료! 맞힌 단어는<br>복습 노트에서 빠졌어요</p>';
    }
    html += '<div class="vc-rbtns">' +
      '<button class="gho" data-vc="home">지도로</button>' +
      '<button class="pri" data-vc="again">' + (r.mode === 'review' ? '한 번 더' : '다시 도전') + '</button>' +
      '</div></div>';
    paint(html);
  }
  /* ---------- 찰떡 짝꿍 찾기 ---------- */
  function startMatch() {
    matched = {};
    var nd = nextDay() || 1;
    var d = nd;
    var pool = itemsOf(d).map(function (it, i) { return { d: d, i: i, w: it[0], m: it[1], it: it }; });
    if (pool.length < 4) pool = allItems().map(function (x) { return { d: x.d, i: x.i, w: x.it[0], m: x.it[1], it: x.it }; });
    var pick = shuffle(pool).slice(0, 4);
    VS.mode = 'match';
    VS.day = d;
    VS.m = {
      day: d,
      pairs: pick,
      left: shuffle(pick.map(function (p, k) { return { k: k, text: p.w }; })),
      right: shuffle(pick.map(function (p, k) { return { k: k, text: p.m }; })),
      sel: null, selSide: '', done: 0, bad: null, tries: 0
    };
    openPlay(); renderMatch();
  }
  function renderMatch() {
    var m = VS.m; if (!m) { startMatch(); return; }
    var html = barTop('match', m.day);
    html += '<div class="vc-mhead"><b>영단어와 뜻을 짝지어 봐요</b><span>' + m.done + ' / 4 쌍</span></div>';
    function tiles(side, arr) {
      return '<div class="vc-mcol">' + arr.map(function (t) {
        var cls = 'vc-tile';
        if (m.bad && m.bad.side === side && m.bad.k === t.k) cls += ' bad';
        if (m.selDone && m.selDone.indexOf(t.k) >= 0) cls += ' ok';
        if (m.selSide === side && m.sel === t.k) cls += ' sel';
        return '<button class="' + cls + '" data-vc="tile" data-side="' + side + '" data-k="' + t.k + '">' + esc2(t.text) + '</button>';
      }).join('') + '</div>';
    }
    html += '<div class="vc-mgrid">' + tiles('l', m.left) + tiles('r', m.right) + '</div>';
    html += '<div class="vc-mfoot">터치해서 짝을 맞춰 보세요 · ' + m.tries + '번 시도</div>';
    if (m.done >= 4) {
      html = barTop('match', m.day) +
        '<div class="vc-result"><div class="vc-em">🎉</div><h3>짝을 모두 찾았어요!</h3>' +
        '<p class="vc-rp">' + m.tries + '번 만에 성공!<br>찾은 단어는 별로 모았어요</p>' +
        '<div class="vc-rbtns"><button class="gho" data-vc="home">지도로</button>' +
        '<button class="pri" data-vc="match">한 번 더</button></div></div>';
    }
    paint(html);
  }
  var matched = {};
  function tapTile(side, k) {
    var m = VS.m; if (!m || m.done >= 4) return;
    if (matched['m' + side + k]) return;
    if (!m.selSide || m.selSide === side) {
      m.sel = k; m.selSide = side; sfx('tap'); renderMatch(); return;
    }
    m.tries++;
    if (m.sel === k) {
      matched['ml' + k] = 1; matched['mr' + k] = 1;
      m.selDone = (m.selDone || []).concat([k]);
      m.done++;
      var p = m.pairs[k];
      if (p) { giveStar(p.d, p.i); }
      m.sel = null; m.selSide = ''; m.bad = null;
      sfx('ok');
      renderMatch();
      if (m.done >= 4) setTimeout(function () { if (VS.m) renderMatch(); }, 260);
    } else {
      m.bad = { side: side, k: k };
      sfx('no');
      renderMatch();
      setTimeout(function () { if (VS.m) { VS.m.bad = null; VS.m.sel = null; VS.m.selSide = ''; renderMatch(); } }, 420);
    }
  }

  /* ---------- 오답 복습 노트 ---------- */
  function openNote() {
    var list = wrongList();
    var html = '<div class="grab"></div>' +
      '<h3>📝 오답 복습 노트</h3>' +
      '<p class="hint">틀리거나 헷갈린 단어를 모아 두었어요 · ' + list.length + '개</p>';
    if (!list.length) {
      html += '<div class="ia-noteempty">아직 오답이 없어요.<br>스테이지에서 틀린 단어가 여기에 담겨요.</div>';
    } else {
      html += '<div class="vc-nlist">' + list.map(function (x) {
        return '<div class="vc-nitem"><div class="vc-ntx">' +
          '<span class="vc-nday">DAY ' + pad2(x.d) + '</span>' +
          '<div class="vc-nword">' + esc2(x.it[0]) + ' <span class="vc-npron">[' + esc2(x.it[2]) + ']</span></div>' +
          '<div class="vc-nmean">' + esc2(x.it[1]) + '</div></div>' +
          '<button class="vc-nok" data-vc="note-del" data-k="' + esc2(x.key) + '">알겠어요</button>' +
          '</div>';
      }).join('') + '</div>';
    }
    html += '<div class="foot">' +
      '<button class="btn ghost" data-act="sheet-close">닫기</button>' +
      (list.length ? '<button class="btn warn" data-vc="note-clear">모두 지우기</button>' : '') +
      '</div>' +
      (list.length ? '<div style="height:8px"></div><button class="btn pri" style="width:100%" data-vc="review">틀린 단어 다시 풀기 ▶</button>' : '');
    if (window.openSheet) openSheet(html);
  }
  function delNote(key) {
    if (window.write) write(S.who + '/voca/wrong/' + key, null);
    note('오답 노트에서 뺐어요');
    openNote(); renderHome();
  }
  function clearNoteAsk() {
    if (!window.openSheet) return;
    openSheet('<div class="grab"></div><h3>오답 노트를 다 지울까요?</h3>' +
      '<p class="hint">모아 둔 오답이 모두 사라져요.</p>' +
      '<div class="foot"><button class="btn ghost" data-vc="note">취소</button>' +
      '<button class="btn warn" data-vc="note-clear-yes">모두 지우기</button></div>');
  }
  function clearNote() {
    var w = prog().wrong || {}, upd = {}, n = 0;
    Object.keys(w).forEach(function (k) {
      if (String((w[k] || {}).t || '') !== VS.track) return;
      upd[S.who + '/voca/wrong/' + k] = null; n++;
    });
    if (n && window.writeMany) writeMany(upd);
    note('오답 노트를 비웠어요');
    if (window.closeSheet) closeSheet();
    renderHome();
  }

  /* ---------- 클릭 ---------- */
  document.addEventListener('click', function (ev) {
    syncVoca();                                /* 탭을 옮겼다 돌아오면 그 사이 화면 상태를 먼저 맞춘다 */
    var el = ev.target.closest ? ev.target.closest('[data-vc]') : null;
    if (!el) return;
    acx();                                     /* 아이폰 소리 잠금 풀기 */
    var a = el.getAttribute('data-vc');
    switch (a) {
      case 'snd':
        SND = !SND; store('agit.voca.snd', SND ? '1' : '0');
        if (SND) sfx('ok');
        renderHome();
        break;
      case 'tab': {
        var tb = el.getAttribute('data-t') === 'game' ? 'game' : 'learn';
        if (VS.tab === tb) break;
        VS.tab = tb;
        sfx('tap');
        if (VS.open) closeToHome(true);
        else renderHome();
        break;
      }
      case 'track':
        VS.track = el.getAttribute('data-t');
        store('agit.voca.track', VS.track);
        renderHome();
        break;
      case 'stage': {
        var nd = nextDay();
        if (!nd) { nd = 1; note(days().length + '일을 다 돌았어요! 복습으로 다시 🎉'); }
        startQuiz(nd);
        break;
      }
      case 'cards': {
        var n2 = nextDay() || 1;
        if (VS.open && VS.day) n2 = VS.day;
        startCards(n2);
        break;
      }
      case 'day': startQuiz(Number(el.getAttribute('data-d'))); break;
      case 'close': closeToHome(); break;
      case 'home': closeToHome(); break;
      case 'again':
        if (VS.res && VS.res.mode === 'review') startReview();
        else startQuiz(VS.day);
        break;
      case 'flip': VS.flip = !VS.flip; renderCards(); break;
      case 'know': cardStep(true); break;
      case 'hmm': cardStep(false); break;
      case 'tocards': startCards(VS.day); break;
      case 'toquiz': startQuiz(VS.day); break;
      case 'pick': pickOpt(Number(el.getAttribute('data-i'))); break;
      case 'next': nextQ(); break;
      case 'say': ev.stopPropagation(); sfx('tap'); say(el.getAttribute('data-t')); break;
      case 'sayw': ev.stopPropagation(); sfx('tap'); say(el.getAttribute('data-t')); break;
      case 'match':
        if (window.closeSheet) closeSheet();
        matched = {}; startMatch(); break;
      case 'tile': tapTile(el.getAttribute('data-side'), Number(el.getAttribute('data-k'))); break;
      case 'note': openNote(); break;
      case 'note-del': delNote(el.getAttribute('data-k')); break;
      case 'note-clear': clearNoteAsk(); break;
      case 'note-clear-yes': clearNote(); break;
      case 'review':
        if (window.closeSheet) closeSheet();
        startReview(); break;
    }
  });

  /* ---------- 바깥에서 부르는 것 ---------- */
  window.VOCA = {
    enter: function () {
      syncVoca();                     /* 화면을 열 때 · 아이가 바뀌었을 때 현재 아이 트랙으로 */
      if (VS.open) return;
      renderHome();
    },
    pop: pop,
    /* 엄마 메뉴에서 초기화한 뒤 홈을 새로 그린다 · 게임 모드도 이 홈을 쓴다 */
    refreshHome: function () {
      if (VS.open) closeToHome(true);
      else renderHome();
    },
    open: function (n) { startQuiz(n || nextDay() || 1); },
    sfx: sfx,   /* 🎮 영단어 게임 모드가 같은 효과음 설정을 쓴다 */
    say: say    /* 🎮 영단어 게임 모드 발음 듣기 */
  };

  /* 아이 전환·뒤로가기처럼 클릭 밖에서 화면이 바뀌는 경우도 살핀다 (아주 가벼운 확인) */
  setInterval(function () {
    if (!window.S) return;
    if (viewIsOn() !== VS.viewOn || (curWho() && curWho() !== VS.whoSeen)) syncVoca();
  }, 400);
})();
