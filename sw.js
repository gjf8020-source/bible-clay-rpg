/* ============================================================
   성경 클레이 생존 RPG — PWA Service Worker
   · HTML/JS/CSS/JSON: 네트워크 우선 — 새 패치·더빙이 자동으로 도착
   · .mp4/.mp3 및 Range 요청: 가로채지 않고 네트워크로 그대로 전달 (HTTP 206 유지)
   · 작은 셸/아이콘 파일만 버전 캐시에 보관, activate에서 이전 캐시 정리
   ============================================================ */
const CACHE = 'bible-clay-v20261228-7bd04fc';
const SHELL = ['./', './index.html', './manifest.json', './icon.png', './icon-192.png'];
const SHELL_PATHS = ['/', '/index.html', '/manifest.json', '/icon.png', '/icon-192.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .catch(() => {})
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((key) => {
        if (key !== CACHE && key.indexOf('bible-clay-') === 0) return caches.delete(key);
      })))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  /* 미디어(.mp4/.mp3)와 Range 요청은 절대 가로채지 않는다 — 브라우저가 서버에서 206으로 받는다 */
  if (req.headers.has('range') || /\.(mp4|mp3|m4a|m4v|webm|wav|ogg)$/i.test(url.pathname)) return;
  const path = url.pathname;
  const isNav = req.mode === 'navigate' || path === '/' || path.endsWith('/index.html');
  const isText = /\.(html|js|css|json)$/i.test(path);
  if (!isNav && !isText) return;
  /* HTML·JS·CSS·JSON: 네트워크 우선 — 실패(오프라인) 시에만 캐시된 셸로 폴백 */
  event.respondWith(
    fetch(req).then((res) => {
      if (res && res.ok && res.type === 'basic' && SHELL_PATHS.indexOf(path) !== -1) {
        const copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(req).then((hit) => hit || (isNav ? caches.match('./index.html') : undefined)))
  );
});
