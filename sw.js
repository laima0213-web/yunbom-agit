/* 윤·봄 비밀 아지트 — service worker */
var V = 'agit-v48';
var CORE = [
  './',
  'index.html',
  'css/app.css?v=38',
  'fonts/KyoboHandwriting2019.woff',
  'js/pets.js',
  'js/quiz.js',
  'js/idiom-data.js',
  'js/idiom.js?v=3',
  'js/hanja-data.js',
  'js/hanja.js?v=27',
  'js/voca-data.js',
  'js/voca.js?v=4',
  'js/wquiz-data.js',
  'js/wquiz.js?v=32',
  'js/listening.js?v=2',
  'js/ebs-data.js?v=2',
  'js/ebs.js?v=3',
  'js/study-data-g5a1.js?v=2',
  'js/study-data-g5a2.js?v=2',
  'js/study-data-g5b1.js?v=2',
  'js/study-data-g5b2.js?v=2',
  'js/study-data-g6a.js?v=2',
  'js/study-data-g6b.js?v=2',
  'js/study-data-g2a.js?v=2',
  'js/study-data-g2b.js?v=2',
  'js/study-data-g3a.js?v=2',
  'js/study-data-g3b.js?v=2',
  'js/study-data.js?v=1',
  'js/study.js?v=2',
  'js/app.js?v=40',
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
