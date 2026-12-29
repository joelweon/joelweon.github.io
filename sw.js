---
layout: null
---
// 도구 앱(PWA)의 서비스 워커. /tools/ 와 _data/tools.yml 의 도구만 다루고, 블로그 글은 건드리지 않는다.
// 인터넷이 되면 항상 새 내용을 받고, 끊겼거나 4초 넘게 느리면 저장해 둔 것을 보여 준다.
const CACHE = 'tools-{{ site.time | date: "%s" }}';
const FILES = [
  '/tools/',
  '/manifest.webmanifest',
  '/favicon.ico',
  '/assets/img/favicon.svg',
  '/assets/img/apple-touch-icon.png',
  '/assets/img/pwa-192.png',
  '/assets/css/poole.css',
  '/assets/css/syntax.css',
  '/assets/css/syntax2.css',
  '/assets/css/lanyon.css',
  '/assets/css/style.css',
{%- for tool in site.data.tools %}
  {{ tool.url | jsonify }},
  {{ tool.image | jsonify }},
{%- endfor %}
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('tools-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || !FILES.includes(url.pathname)) return;
  const saved = () => caches.open(CACHE).then((c) => c.match(url.pathname));
  const fresh = fetch(e.request).then(async (res) => {
    if (res.ok) {
      const copy = res.clone();
      await caches.open(CACHE).then((c) => c.put(url.pathname, copy)).catch(() => {}); // 저장 공간이 없어도 화면은 보여 준다
    }
    return res;
  });
  const slow = new Promise((done) => setTimeout(done, 4000)).then(saved);
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(Promise.race([fresh, slow])
    .then((res) => res || fresh)
    .catch(async (err) => { const res = await saved(); if (res) return res; throw err; }));
});
