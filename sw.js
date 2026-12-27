// Service worker: keeps the whole site on the device.
// Every file is cached under its content hash, so an update downloads only what changed.
// The cache name contains the scope, so a preview under /baklava/preview/<branch>/ never touches production.
const VERSION = '__VERSION__';
const FILES = /*__FILES__*/ []; // [path, hash, bytes]
const SCOPE = new URL(self.registration.scope).pathname;
const CACHE = `baklava:${SCOPE}`;
const HASHES = new Map(FILES.map(([p, h]) => [p, h]));
const keyFor = (p) => `${self.registration.scope}${p}?h=${HASHES.get(p)}`;
// Files needed to open the app at all. Images follow in the background.
const isShell = (p) => !p.startsWith('img/');

async function fetchInto(cache, p) {
  const res = await fetch(new Request(`${self.registration.scope}${p}`, { cache: 'no-cache' }));
  if (!res.ok) throw new Error(`${res.status} ${p}`);
  await cache.put(keyFor(p), res);
}
async function missing() {
  const cache = await caches.open(CACHE);
  const have = new Set((await cache.keys()).map((r) => r.url));
  return FILES.filter(([p]) => !have.has(keyFor(p)));
}

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all((await missing()).filter(([p]) => isShell(p)).map(([p]) => fetchInto(cache, p)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const wanted = new Set(FILES.map(([p]) => keyFor(p)));
    for (const r of await cache.keys()) if (!wanted.has(r.url)) await cache.delete(r);
    await self.clients.claim();
  })());
});

let running = null;
async function broadcast(msg) {
  for (const c of await self.clients.matchAll({ includeUncontrolled: true })) c.postMessage(msg);
}
async function status(extra = {}) {
  const left = await missing();
  const total = FILES.reduce((s, f) => s + f[2], 0);
  const todo = left.reduce((s, f) => s + f[2], 0);
  return { type: 'offline-status', version: VERSION, total, done: total - todo, ready: left.length === 0, ...extra };
}
async function downloadAll() {
  const cache = await caches.open(CACHE);
  const queue = await missing();
  let failed = 0;
  const worker = async () => {
    for (let f; (f = queue.shift());) {
      try { await fetchInto(cache, f[0]); } catch { failed++; }
      await broadcast(await status({ running: true }));
    }
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
  await broadcast(await status({ running: false, failed }));
}

self.addEventListener('message', (e) => {
  if (e.data === 'status') e.waitUntil(status({ running: !!running }).then((s) => e.source.postMessage(s)));
  if (e.data === 'download') {
    running ??= downloadAll().finally(() => { running = null; });
    e.waitUntil(running);
  }
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (!url.pathname.startsWith(SCOPE)) return;
  let rel = decodeURIComponent(url.pathname.slice(SCOPE.length));
  if (rel.startsWith('preview/')) return; // branch previews have their own worker
  if (rel === '') rel = 'index.html';
  if (!HASHES.has(rel)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(keyFor(rel));
    if (hit) return hit;
    const res = await fetch(e.request);
    if (res.ok) await cache.put(keyFor(rel), res.clone());
    return res;
  })());
});
