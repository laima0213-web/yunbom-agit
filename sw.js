/* 윤·봄 비밀 아지트 — service worker */
var V = 'agit-v76';
var CORE = [
  './',
  'index.html',
  'css/app.css?v=37',
  'css/wquiz.css?v=1',
  'css/vacation.css?v=15',
  'css/banghakkok.css?v=1',
  'css/theme.css?v=2',
  'css/speaking.css?v=1',
  'css/study.css?v=2',
  'css/world-history.css?v=1',
  'img/study-glass-room.webp?v=2',
  'fonts/KyoboHandwriting2019.woff',
  'js/pets.js',
  'js/quiz.js?v=27',
  'js/idiom-data.js',
  'js/idiom.js?v=3',
  'js/hanja-data.js',
  'js/hanja.js?v=27',
  'js/voca-data.js?v=2',
  'js/voca.js?v=7',
  'js/vocab-game.js?v=1',
  'js/wquiz-data.js?v=30',
  'js/wquiz.js?v=34',
  'js/listening.js?v=2',
  'js/ebs-data.js?v=2',
  'js/ebs.js?v=4',
  'js/world-history.js?v=1',
  'js/vacation.js?v=16',
  'js/banghakkok.js?v=2',
  'js/speaking.js?v=1',
  'js/app.js?v=47',
  'font-pref.js',
  'manifest.json?v=yb20261221',
  'agit-map.jpg',
  'agit-pink-office.webp',
  'av-yun.jpg',
  'av-bom.jpg',
  'icon-192.png?v=yb20261221',
  'icon-512.png?v=yb20261221',
  'icon-180.png?v=yb20261221',
  'icon-maskable-512.png?v=yb20261221',
  'favicon-96.png?v=yb20261221',
  'pets/01-beagle.jpg',
  'pets/02-maltese.jpg',
  'pets/03-shih-tzu.jpg',
  'pets/04-poodle.jpg',
  'pets/05-cheese-tabby.jpg',
  'pets/06-grey-tabby.jpg',
  'pets/07-ragdoll.jpg',
  'pets/08-calico.jpg',
  'pets/09-white-rabbit.jpg',
  'pets/10-lop.jpg',
  'pets/11-grey-dwarf.jpg',
  'pets/12-lionhead.jpg'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(V).then(function (c) {
      return Promise.all(CORE.map(function (u) {
        return c.add(new Request(u, { cache: 'reload' })).catch(function () { });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);

  /* 화면 요청: 새로 받고, 실패하면 캐시 */
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(V).then(function (c) { c.put('index.html', copy); });
        return res;
      }).catch(function () {
        return caches.match('index.html').then(function (r) { return r || caches.match('./'); });
      })
    );
    return;
  }

  /* 같은 곳 파일: 캐시 먼저, 없으면 받아서 저장 */
  if (url.origin === location.origin) {
    e.respondWith(
      caches.match(req).then(function (hit) {
        if (hit) return hit;
        return fetch(req).then(function (res) {
          if (res && res.status === 200) {
            var copy = res.clone();
            caches.open(V).then(function (c) { c.put(req, copy); });
          }
          return res;
        }).catch(function () { return hit; });
      })
    );
    return;
  }

  /* 포켓몬 그림·폰트 등 바깥 그림: 한 번 받으면 캐시에서 */
  e.respondWith(
    caches.match(req).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && res.status === 200) {
          var copy = res.clone();
          caches.open(V + '-ext').then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    })
  );
});
