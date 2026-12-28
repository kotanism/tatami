// 初回に全PDFを端末へ保存し、以後は通信なしで即表示・即印刷する
importScripts('./languages.js');
const CACHE = 'tatami-' + self.TATAMI_VERSION;
const FILES = ['./', './languages.js', './manifest.json', './other.html', './apple-touch-icon.png', './icon-192.png', './icon-512.png',
  ...self.TATAMI_LANGS.map((l) => `./pdfs/tatami_${l.code}.pdf`)];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith('tatami-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE)
    .then((c) => c.match(e.request, { ignoreSearch: true }))
    .then((hit) => hit || fetch(e.request)));
});
