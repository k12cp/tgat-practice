// มีเน็ต → โหลดของใหม่แล้วเก็บลงแคช · ไม่มีเน็ต (ใต้ดิน) → ใช้ของในแคช
const CACHE = 'tgat-practice';
const FILES = ['./', 'index.html', 'words.js', 'vocab-core.js', 'vsent.js', 'gen.js', 'series.js', 'vocab.js', 'streak.js', 'passages.js', 'textcomp.js', 'gbank.js', 'grammar.js', 'grammar-intro.js', 'logic-gen.js', 'logic.js', 'qrbank.js', 'qr.js', 'lcbank.js', 'lc.js', 'grade.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }) // ถามเซิร์ฟเวอร์ทุกครั้ง ไม่งั้น HTTP cache ส่งไฟล์เก่าหลังอัปโหลด
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
