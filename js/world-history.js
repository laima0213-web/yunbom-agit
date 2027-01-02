/* ===== 📺 겨울방학 세계사 유튜브 (8주) — 📺 배움방(EBS 무료 강좌) 아래 새 섹션 (2027-01-02 · agit-v76) =====
   · 화·목 본편 시대순 8주(2027.1.5 ~ 2.25) + 자투리·주말 몰아보기
   · 링크·구간 타임스탬프는 검증본(work/world-history-2027-links.md · 2027-01-02 확인 · 19개 고유 영상) 그대로 — 주소를 바꾸지 않는다
   · 체크 저장(새 잎 경로만 · 기존 EBS 기록 k1|k2/ebs/* 는 건드리지 않는다):
       homes/6013b071e038aa90/agit/yunbom_agit_v1/worldHistoryYt/{k1|k2}/{itemId} = true  (해제 = null)
   · 아이 선택(S.who)을 그대로 따라 윤(민트)·봄(코랄피치) 테마와 진행률이 바뀐다
   · 알림창(alert/confirm/prompt) 없이 인라인 토스트만 쓴다 */
'use strict';
(function () {
  var PATH = 'worldHistoryYt';   /* agit/yunbom_agit_v1 아래 새 잎 경로 */
  var YT = 'https://www.youtube.com/';

  /* ---------- 화·목 본편 — 시대순 8주 ---------- */
  var WEEKS = [
    {
      key: 'w1', no: '1주차', era: '고대 이집트', date: '1/5 · 1/7',
      items: [
        { id: 'w1-tue', day: '화', title: '[이집트] 황금마스크를 찾아서 1~3편 연속보기 | 파라오의 무덤',
          ch: '지니스쿨 역사', len: '18:04', url: 'https://www.youtube.com/watch?v=ET-lPS5xJrU' },
        { id: 'w1-thu', day: '목', title: '10분만에 알아보는 고대 이집트',
          ch: '궁금소', len: '10:27', url: 'https://www.youtube.com/watch?v=fqKoj6Xd3uk' }
      ]
    },
    {
      key: 'w2', no: '2주차', era: '고대 그리스', date: '1/12 · 1/14',
      items: [
        { id: 'w2-tue1', day: '화', title: '그리스 로마 신화 : 트로이 전쟁의 시작 — 여신들의 미모 전쟁',
          ch: '지니스쿨 역사', len: '3:26', url: 'https://www.youtube.com/watch?v=rnE94NLT-mc' },
        { id: 'w2-tue2', day: '화', title: '설민석의 세계사 리뷰 2편 · 그리스 로마 신화',
          ch: '설쌤TV', seg: '14:29~32:14', len: '약 17분 45초', full: '1:05:46',
          url: 'https://www.youtube.com/watch?v=H20GtDgyffY&t=869s' },
        { id: 'w2-thu', day: '목', title: '아테네 vs 스파르타 : 고대 그리스 도시국가 폴리스',
          ch: '지니스쿨 역사', len: '6:13', url: 'https://www.youtube.com/watch?v=QSey4S4ZDX0',
          note: '여유가 있으면 지니스쿨 역사의 고대 편을 하나 더 봐도 좋아요' }
      ]
    },
    {
      key: 'w3', no: '3주차', era: '헬레니즘 · 진시황', date: '1/19 · 1/21',
      items: [
        { id: 'w3-tue', day: '화', title: '[EBS놀이터] 시간을 달리는 세계사 — 알렉산드로스 대왕 · 한니발 장군',
          ch: 'EBS 키즈', len: '28:10', url: 'https://www.youtube.com/watch?v=XF9Biyga_9U' },
        { id: 'w3-thu', day: '목', title: '[EBS놀이터] 시간을 달리는 세계사 — 중국 최초의 통일 · 진시황',
          ch: 'EBS 키즈', len: '26:51', url: 'https://www.youtube.com/watch?v=coFeJS0YqFY' }
      ]
    },
    {
      key: 'w4', no: '4주차', era: '로마 제국 · 중세 유럽', date: '1/26 · 1/28',
      items: [
        { id: 'w4-tue', day: '화', title: '설민석의 세계사 리뷰 2편 · 로마 콜로세움 · 트라야누스 황제',
          ch: '설쌤TV', seg: '00:00~14:29', len: '약 14분 반', full: '1:05:46',
          url: 'https://www.youtube.com/watch?v=H20GtDgyffY&t=0s' },
        { id: 'w4-thu', day: '목', title: '백 년 전쟁 이야기 · 잔 다르크 이야기 | 시간을 달리는 세계사',
          ch: 'EBS 키즈', len: '26:49', url: 'https://www.youtube.com/watch?v=NiIMOokuBcU' }
      ]
    },
    {
      key: 'w5', no: '5주차', era: '르네상스 (14~16세기)', date: '2/2 · 2/4',
      items: [
        { id: 'w5-tue', day: '화', title: '설민석의 세계사 리뷰 2편 · 르네상스 · 다 빈치 · 미켈란젤로',
          ch: '설쌤TV', seg: '32:14~48:38', len: '약 16분 24초', full: '1:05:46',
          url: 'https://www.youtube.com/watch?v=H20GtDgyffY&t=1934s' },
        { id: 'w5-thu', day: '목', title: '설민석의 세계사 리뷰 2편 · 메디치 가문 · 다비드상 · 마키아벨리',
          ch: '설쌤TV', seg: '48:38~끝', len: '약 17분 08초', full: '1:05:46',
          url: 'https://www.youtube.com/watch?v=H20GtDgyffY&t=2918s' }
      ]
    },
    {
      key: 'w6', no: '6주차', era: '절대왕정 · 미국독립 · 프랑스혁명', date: '2/9 · 2/11', tag: '설 연휴 주간',
      items: [
        { id: 'w6-tue1', day: '화', title: '설민석의 세계사 리뷰 1편 · 루이 14세 · 베르사유 궁전',
          ch: '설쌤TV', seg: '00:00~09:15', len: '약 9분 15초', full: '1:04:52',
          url: 'https://www.youtube.com/watch?v=YBX3-6vEEO8&t=0s' },
        { id: 'w6-tue2', day: '화', title: '[1분 만화 세계사] 보스턴 차 사건 1',
          ch: '지니스쿨 역사', tag: '55초 · 세로 Shorts',
          url: 'https://www.youtube.com/shorts/74Ygvvn6S4E',
          note: 'TV에서 Shorts가 번거로우면 검색어 “보스턴 차 사건 1 지니스쿨”로 찾아도 돼요' },
        { id: 'w6-thu', day: '목', title: '설민석의 세계사 리뷰 1편 · 1789 프랑스 대혁명 · 영정조 비교',
          ch: '설쌤TV', seg: '09:15~24:11', len: '약 14분 56초', full: '1:04:52',
          url: 'https://www.youtube.com/watch?v=YBX3-6vEEO8&t=555s' }
      ]
    },
    {
      key: 'w7', no: '7주차', era: '근현대 · 세계 대전', date: '2/16 · 2/18',
      items: [
        { id: 'w7-tue', day: '화', title: '설민석의 세계사 리뷰 1편 · 나폴레옹 · 1889 에펠탑',
          ch: '설쌤TV', seg: '24:11~35:22', len: '약 11분 11초', full: '1:04:52',
          url: 'https://www.youtube.com/watch?v=YBX3-6vEEO8&t=1451s' },
        { id: 'w7-thu', day: '목', title: '설민석의 세계사 리뷰 1편 · 히틀러 · 2차 대전 · 안네',
          ch: '설쌤TV', seg: '35:22~끝', len: '약 29분 30초', full: '1:04:52',
          url: 'https://www.youtube.com/watch?v=YBX3-6vEEO8&t=2122s',
          sub: { label: '안네의 일기부터 바로 보기 · 50:54~끝 (약 14분)',
                 url: 'https://www.youtube.com/watch?v=YBX3-6vEEO8&t=3054s' } }
      ]
    },
    {
      key: 'w8', no: '8주차', era: '전체 흐름 총정리', date: '2/23 · 2/25',
      items: [
        { id: 'w8-tue', day: '화', title: '한 눈에 보는 세계사 (B.C 4000 ~ 현재)',
          ch: '써에이스쇼 sirace show', len: '24:58', url: 'https://www.youtube.com/watch?v=8a6l0fpTY4g' },
        { id: 'w8-thu', day: '목', title: '앵콜 시청 — 재밌었던 편 다시 보기',
          ch: '직접 고르기', note: '지정 영상 없이 자유 선택 · 채널 재생목록에서 고르기',
          links: [
            { label: 'EBS 키즈 채널', url: 'https://www.youtube.com/@EBSKids' },
            { label: '지니스쿨 역사 채널', url: 'https://www.youtube.com/@Geni_History' }
          ] }
      ]
    }
  ];

  /* ---------- 자투리 · 주말 몰아보기 ---------- */
  var EXTRA_GROUPS = [
    {
      key: 'xg1', label: '교양만두', note: '6~8분',
      items: [
        { id: 'xg1-1', title: '우리가 몰랐던 보석에 숨겨진 비밀들 | 세계사를 바꾼 보석들',
          ch: '교양만두', len: '7:55', url: 'https://www.youtube.com/watch?v=X-4N-hhJ2rg' },
        { id: 'xg1-2', title: '이성을 유혹하기 위한 최초의 뷰티템 | 인류 최초의 화장품, 향수의 역사',
          ch: '교양만두', len: '6:19', url: 'https://www.youtube.com/watch?v=qZqkHvfsVRA' },
        { id: 'xg1-3', title: '조지 워싱턴의 틀니에 숨겨진 소름끼치는 비밀 | 몸으로 읽는 세계사',
          ch: '교양만두', len: '7:35', url: 'https://www.youtube.com/watch?v=z-IBFbMY_e8' },
        { id: 'xg1-4', title: '뉴욕이 빌런들의 거점지였던 이유 | 미국 도시의 역사',
          ch: '교양만두', len: '8:15', url: 'https://www.youtube.com/watch?v=18pMDxaDhM8' }
      ]
    },
    {
      key: 'xg2', label: '지식해적단', note: '약 15분',
      items: [
        { id: 'xg2-1', title: '소금의 세계사 압축정리 — 짠맛을 지배하는 자가 세상을 지배한다?',
          ch: '지식해적단', len: '15:06', url: 'https://www.youtube.com/watch?v=yaTtSesnlqA' },
        { id: 'xg2-2', title: '역사 속 어이 없는 전쟁들 모음 — 아니 이런 이유로 전쟁을 한다고??',
          ch: '지식해적단', len: '14:40', url: 'https://www.youtube.com/watch?v=HitEZXqylA4' }
      ]
    },
    {
      key: 'xg3', label: '써에이스쇼 · 디글', note: '주말 몰아보기 · 나눠 보기',
      items: [
        { id: 'xg3-1', title: '타임라인으로 보는 세계사 몰아보기',
          ch: '써에이스쇼 sirace show', len: '2:03:51', url: 'https://www.youtube.com/watch?v=zeBtTp7QPaI' },
        { id: 'xg3-2', title: '[벌거벗은 세계사] 삼국지 완벽하게 이해하고 싶다면 | 소설과 역사 사이의 ‘진짜’ 삼국지',
          ch: '디글 :Diggle', len: '3:23:25', url: 'https://www.youtube.com/watch?v=g9nIIzjw_Ag' }
      ]
    }
  ];

  /* ---------- 작은 도구 ---------- */
  function escH(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function kidOf(k) { return k === 'k2' ? 'k2' : 'k1'; }
  function rootObj() { return (window.S && S.root) ? S.root : null; }
  function mapOf(kid) {
    var r = rootObj(), all = r && r[PATH], m = all && typeof all === 'object' ? all[kidOf(kid)] : null;
    return (m && typeof m === 'object') ? m : {};
  }
  function allWeeks() { return WEEKS.concat([{ key: 'x', extras: true }]); }
  function weekItems(w) {
    if (w.extras) {
      var out = [], i, j;
      for (i = 0; i < EXTRA_GROUPS.length; i++) for (j = 0; j < EXTRA_GROUPS[i].items.length; j++) out.push(EXTRA_GROUPS[i].items[j]);
      return out;
    }
    return w.items || [];
  }
  function allItems() {
    var out = [], ws = allWeeks(), i, j, its;
    for (i = 0; i < ws.length; i++) { its = weekItems(ws[i]); for (j = 0; j < its.length; j++) out.push(its[j]); }
    return out;
  }
  function doneCount(kid, w) {
    var m = mapOf(kid), its = weekItems(w), n = 0, i;
    for (i = 0; i < its.length; i++) if (m[its[i].id]) n++;
    return n;
  }
  function totalDone(kid) { return doneCount(kid, { extras: true }) + WEEKS.reduce(function (a, w) { return a + doneCount(kid, w); }, 0); }
  function totalCount() { return allItems().length; }

  /* 펼침 상태 — 다시 그려도 유지된다 (기본: 1주차만 펼침) */
  var OPEN = { w1: true };
  function isOpen(key) { return !!OPEN[key]; }

  /* ---------- 링크 복사 ---------- */
  function legacyCopy(t) {
    try {
      var ta = document.createElement('textarea');
      ta.value = t; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, t.length);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return !!ok;
    } catch (e) { return false; }
  }
  function copyLink(url) {
    var done = function () { if (window.toast) toast('링크 복사했어요!'); };
    var fail = function () { if (window.toast) toast('복사가 안 됐어요 · 링크를 길게 눌러 복사해 주세요'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done, function () { if (legacyCopy(url)) done(); else fail(); });
    } else { if (legacyCopy(url)) done(); else fail(); }
  }

  /* ---------- 체크 토글 (새 잎 경로만 · 해제는 null) ---------- */
  function toggle(kid, id) {
    var hit = null, its = allItems(), i;
    for (i = 0; i < its.length; i++) if (its[i].id === id) { hit = its[i]; break; }
    if (!hit) return;
    var was = !!mapOf(kid)[id];
    var m = {};
    m[PATH + '/' + kidOf(kid) + '/' + id] = was ? null : true;
    if (window.writeMany) writeMany(m);
    if (window.toast) toast(was ? ('↩ ‘' + shortT(hit.title) + '’ 시청 체크를 풀었어요') : ('✓ 시청 완료! ' + shortT(hit.title)));
  }
  function shortT(t) { t = String(t || ''); return t.length > 16 ? t.slice(0, 16) + '…' : t; }

  /* ---------- 그리기 ---------- */
  function metaLine(it) {
    var p = [];
    if (it.ch) p.push(it.ch);
    if (it.seg) p.push(it.seg + ' 구간');
    if (it.tag) p.push(it.tag);
    if (it.len) p.push(it.len);
    if (it.full) p.push('전체 ' + it.full);
    return p.join(' · ');
  }

  function actionHtml(it, kid) {
    var h = '<div class="wh-act">';
    if (it.url) {
      h += '<a class="wh-open" href="' + escH(it.url) + '" target="_blank" rel="noopener noreferrer">▶ 유튜브 열기 ↗</a>' +
           '<button class="wh-copy" type="button" data-wh="copy" data-url="' + escH(it.url) + '" aria-label="' + escH(it.title) + ' 링크 복사">🔗 링크 복사</button>';
    }
    if (it.links && it.links.length) {
      for (var i = 0; i < it.links.length; i++) {
        var L = it.links[i];
        h += '<a class="wh-open alt" href="' + escH(L.url) + '" target="_blank" rel="noopener noreferrer">▶ ' + escH(L.label) + ' ↗</a>' +
             '<button class="wh-copy" type="button" data-wh="copy" data-url="' + escH(L.url) + '" aria-label="' + escH(L.label) + ' 링크 복사">🔗 링크 복사</button>';
      }
    }
    if (it.sub) {
      h += '</div><div class="wh-subrow">' +
           '<a class="wh-sublink" href="' + escH(it.sub.url) + '" target="_blank" rel="noopener noreferrer">↪ ' + escH(it.sub.label) + ' ↗</a>' +
           '<button class="wh-copy sm" type="button" data-wh="copy" data-url="' + escH(it.sub.url) + '" aria-label="' + escH(it.sub.label) + ' 링크 복사">🔗 복사</button>';
    }
    h += '</div>';
    return h;
  }

  function itemHtml(it, kid, m) {
    var ok = !!m[it.id];
    var h = '<article class="wh-item' + (ok ? ' done' : '') + '" data-id="' + escH(it.id) + '">';
    h += '<div class="wh-itop">' +
      '<button class="wh-cb" type="button" role="checkbox" aria-checked="' + ok + '" aria-label="' + escH(shortT(it.title)) + ' 시청 완료" data-wh="toggle" data-id="' + escH(it.id) + '">' + (ok ? '✓' : '') + '</button>';
    if (it.day) h += '<span class="wh-day ' + (it.day === '화' ? 'tue' : 'thu') + '">' + escH(it.day) + '</span>';
    h += '<h4 class="wh-ttl">' + escH(it.title) + '</h4></div>';
    var ml = metaLine(it);
    if (ml) h += '<p class="wh-meta">' + escH(ml) + '</p>';
    if (it.note) h += '<p class="wh-note">' + escH(it.note) + '</p>';
    h += actionHtml(it, kid);
    h += '</article>';
    return h;
  }

  function weekHtml(w, kid, m) {
    var its = weekItems(w), done = doneCount(kid, w), open = isOpen(w.key);
    var h = '<section class="wh-week' + (open ? ' open' : '') + (!w.extras ? '' : ' extras') + '" data-week="' + escH(w.key) + '">';
    h += '<button class="wh-whead" type="button" data-wh="week" data-week="' + escH(w.key) + '" aria-expanded="' + open + '">';
    if (w.extras) {
      h += '<span class="wh-wno ex">자투리</span>' +
           '<span class="wh-wmid"><b class="wh-wera">주말 몰아보기</b>' +
           '<span class="wh-wdate">틈틈이 · 주말에 나눠 보기 · 8편</span></span>';
    } else {
      h += '<span class="wh-wno">' + escH(w.no) + '</span>' +
           '<span class="wh-wmid"><b class="wh-wera">' + escH(w.era) + '</b>' +
           '<span class="wh-wdate">' + escH(w.date) + (w.tag ? ' · ' + escH(w.tag) : '') + '</span></span>';
    }
    h += '<span class="wh-wcnt' + (done >= its.length ? ' full' : '') + '">' + done + '/' + its.length + '</span>' +
         '<span class="wh-chev" aria-hidden="true">⌄</span></button>';
    h += '<div class="wh-items"' + (open ? '' : ' hidden') + '>';
    if (w.extras) {
      for (var g = 0; g < EXTRA_GROUPS.length; g++) {
        var G = EXTRA_GROUPS[g];
        h += '<div class="wh-glabel"><b>' + escH(G.label) + '</b><span>' + escH(G.note) + ' · ' + G.items.length + '편</span></div>';
        for (var j = 0; j < G.items.length; j++) h += itemHtml(G.items[j], kid, m);
      }
    } else {
      for (var i = 0; i < its.length; i++) h += itemHtml(its[i], kid, m);
    }
    h += '</div></section>';
    return h;
  }

  function render(kid) {
    var box = document.getElementById('whYt');
    if (!box) return;
    kid = kidOf(kid || (window.S && S.who) || 'k1');
    var m = mapOf(kid);
    var total = totalCount(), done = totalDone(kid), pct = total ? Math.round(done / total * 100) : 0;
    var ws = allWeeks(), allOpen = true, i;
    for (i = 0; i < ws.length; i++) if (!isOpen(ws[i].key)) { allOpen = false; break; }

    var h = '<div class="wh-wrap">';
    h += '<div class="wh-head">';
    h += '<div class="wh-titrow"><h2 class="wh-title">📺 겨울방학 세계사 유튜브</h2><span class="wh-badge">8주</span></div>';
    h += '<p class="wh-sub">2027.1.5 ~ 2.25 · 화·목 본편 시대순 8주 + 자투리·주말 몰아보기</p>';

    /* TV로 크게 보는 법 */
    h += '<div class="wh-tip" role="note">' +
      '<b class="wh-tip-t">📺 TV로 크게 보는 법</b>' +
      '<span class="wh-tip-b">폰 Chrome에서 영상을 연 뒤 <em>⋮</em> → <em>앱에서 열기</em> → <em>TV 전송 아이콘</em>을 누르면 TV 화면에 크게 나와요. <em>🔗 링크 복사</em>를 눌러 TV 유튜브 앱에 붙여 넣어도 돼요.</span></div>';

    /* 진행률 — 고른 아이(윤/봄) 기준 */
    h += '<div class="wh-prog">' +
      '<span class="wh-ptxt">🎬 <b>' + done + '</b> / <b>' + total + '</b> 시청 완료</span>' +
      '<span class="wh-bar"><i style="width:' + pct + '%"></i></span>' +
      '<span class="wh-ppct">' + pct + '%</span></div>';

    h += '<div class="wh-tools"><span class="wh-tools-who">' + escH((window.KIDS && KIDS[kid] && KIDS[kid].name) || '') + ' 기준</span>' +
      '<button class="wh-allbtn" type="button" data-wh="all">' + (allOpen ? '모두 접기' : '모두 펼치기') + '</button></div>';
    h += '</div>';   /* /wh-head */

    for (i = 0; i < ws.length; i++) h += weekHtml(ws[i], kid, m);

    h += '<p class="wh-foot">영상 링크는 2027-01-02 유튜브에서 하나씩 확인했어요 · 설쌤TV 구간 링크는 그 장면부터 바로 재생돼요<br>본 영상을 다 보면 왼쪽 네모를 눌러 시청 완료 체크해요</p>';
    h += '</div>';   /* /wh-wrap */

    box.innerHTML = h;
  }

  /* ---------- 클릭 ---------- */
  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('[data-wh]') : null;
    if (!el) return;
    var a = el.getAttribute('data-wh');
    var kid = kidOf((window.S && S.who) || 'k1');
    if (a === 'toggle') { toggle(kid, el.getAttribute('data-id')); }
    else if (a === 'copy') { ev.preventDefault(); copyLink(el.getAttribute('data-url')); }
    else if (a === 'week') {
      var k = el.getAttribute('data-week');
      OPEN[k] = !OPEN[k];
      render(kid);
    }
    else if (a === 'all') {
      var ws = allWeeks(), openAll = false, i;
      for (i = 0; i < ws.length; i++) if (!OPEN[ws[i].key]) { openAll = true; break; }
      for (i = 0; i < ws.length; i++) OPEN[ws[i].key] = openAll;
      render(kid);
    }
  });

  window.WHYT = {
    render: render,
    total: totalCount,
    done: totalDone,
    /* 테스트용 */
    state: function (kid) { return { kid: kidOf(kid), done: totalDone(kid), total: totalCount(), open: Object.keys(OPEN).filter(function (k) { return OPEN[k]; }) }; }
  };
})();
