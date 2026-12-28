// Service worker: keeps the whole site on the device.
// Every file is cached under its content hash, so an update downloads only what changed, and a file is
// stored only after its bytes match that hash. "Ready" therefore means that every file is really here.
// The cache name contains the scope, so a preview under /baklava/preview/<branch>/ never touches production.
const VERSION = '__VERSION__';
const FILES = /*__FILES__*/ []; // [path, hash, bytes]
const ROOT = self.registration.scope;
const SCOPE = new URL(ROOT).pathname;
const CACHE = `baklava:${SCOPE}`;
const HASHES = new Map(FILES.map(([p, h]) => [p, h]));
const keyFor = (p) => `${ROOT}${p}?h=${HASHES.get(p)}`;
const pathOf = (url) => url.slice(ROOT.length).split('?')[0];
// Files needed to open the app at all. Images and recordings follow in the background.
const isShell = (p) => !/^(img|audio)\//.test(p);
const outOfSpace = (e) => e?.name === 'QuotaExceededError';

// The hosting may answer with an older or cut-off file for a while after a new version is published.
async function verified(p, res) {
  const body = await res.arrayBuffer();
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', body));
  const hash = [...digest.slice(0, 6)].map((b) => b.toString(16).padStart(2, '0')).join('');
  if (hash !== HASHES.get(p)) throw new Error(`unexpected content of ${p}`);
  return new Response(body, { headers: { 'Content-Type': res.headers.get('Content-Type') || 'application/octet-stream' } });
}
async function fetchInto(cache, p) {
  const res = await fetch(`${ROOT}${p}`, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`${res.status} ${p}`);
  await cache.put(keyFor(p), await verified(p, res));
}
async function dropOld(cache, p) {
  for (const r of await cache.keys(`${ROOT}${p}`, { ignoreSearch: true })) if (r.url !== keyFor(p)) await cache.delete(r);
}
async function missing() {
  const cache = await caches.open(CACHE);
  const have = new Set((await cache.keys()).map((r) => r.url));
  return FILES.filter(([p]) => !have.has(keyFor(p)));
}

// The previous version is still in use while this runs, so nothing of it is removed here.
// Whatever was fetched before an interruption stays, so the next attempt continues from there.
self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all((await missing()).filter(([p]) => isShell(p)).map(([p]) => fetchInto(cache, p)));
    await self.skipWaiting();
  })());
});

// Files that left the site go away. An old picture stays until its new version is here, so that an update
// that starts just before the connection is lost does not leave a hole.
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const keys = await cache.keys();
    const have = new Set(keys.map((r) => r.url));
    for (const r of keys) {
      const p = pathOf(r.url);
      if (!HASHES.has(p) || (r.url !== keyFor(p) && have.has(keyFor(p)))) await cache.delete(r);
    }
    await self.clients.claim();
  })());
});

// Pages of branch previews live under the production scope but listen to their own worker.
const isOurs = (c) => c.url.startsWith(ROOT) && !c.url.slice(ROOT.length).startsWith('preview/');
async function broadcast(msg) {
  for (const c of await self.clients.matchAll({ includeUncontrolled: true })) if (isOurs(c)) c.postMessage(msg);
}
const total = FILES.reduce((s, f) => s + f[2], 0);
const report = (left, extra) => ({ type: 'offline-status', scope: ROOT, version: VERSION, total, done: total - left.reduce((s, f) => s + f[2], 0), ready: left.length === 0, running: false, failed: 0, full: false, ...extra });

let running = null;
async function downloadAll() {
  const cache = await caches.open(CACHE);
  const queue = await missing();
  const left = new Set(queue);
  let failed = 0, full = false;
  if (queue.length) await broadcast(report(queue, { running: true }));
  const worker = async () => {
    for (let f; !full && (f = queue.shift());) {
      try { await fetchInto(cache, f[0]); await dropOld(cache, f[0]); left.delete(f); } catch (e) { failed++; full ||= outOfSpace(e); }
      if (queue.length) await broadcast(report([...left], { running: true }));
    }
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
  // the final word comes from the cache itself, not from what we think we stored
  await broadcast(report(await missing(), { failed, full }));
}

self.addEventListener('message', (e) => {
  if (e.data === 'take-over') { e.waitUntil(self.skipWaiting()); return; }
  if (e.data !== 'download') return;
  running ??= downloadAll().finally(() => { running = null; });
  e.waitUntil(running);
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
    try {
      const res = await fetch(e.request);
      // keeping a copy must never stand in the way of showing the file
      if (res.ok) e.waitUntil(verified(rel, res.clone()).then((r) => cache.put(keyFor(rel), r)).catch(() => {}));
      return res;
    } catch (err) {
      const old = await cache.match(`${ROOT}${rel}`, { ignoreSearch: true });
      if (old) return old;
      throw err;
    }
  })());
});
