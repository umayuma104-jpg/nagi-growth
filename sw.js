// オフラインでも遊べるように ファイルを キャッシュする
const CACHE = 'sodateru-v10';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'chara_neko.png', 'chara_buta.png', 'motion_neko.png', 'motion_buta.png',
  ...['neko', 'buta'].flatMap((c) => ['soak', 'happy', 'bubbly', 'dislike', 'run', 'after'].map((k) => `bath/${c}_${k}.jpg`)), 'bath/memory.jpg',
  'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// まず ネットから とってきて、つながらないときは キャッシュを つかう
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match('index.html')))
  );
});
// おしらせを タップしたら アプリを ひらく
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then((cs) => {
    if (cs.length) return cs[0].focus();
    return self.clients.openWindow('./index.html');
  }));
});
