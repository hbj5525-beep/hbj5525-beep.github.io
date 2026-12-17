/* 최소 서비스워커 - 설치형 웹앱(PWA)으로 인식되게 한다.
   캐시는 쓰지 않는다: 화면은 항상 네트워크에서 새로 받아 옛 화면이 뜨지 않게 한다. */
self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function (event) {
  if (event.request.method === 'GET') {
    event.respondWith(fetch(event.request));
  }
});
