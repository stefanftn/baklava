// Downloads the whole site to the device and reports truthfully whether it is all there.
import { icon } from './icons.js';

const state = { supported: 'serviceWorker' in navigator, ready: false, running: false, done: 0, total: 0, failed: 0, full: false };
const listeners = new Set();
// The version that is already complete on this device, so that good news is told once and not at every visit
const KEY = `baklava:ready:${new URL('.', location.href).pathname}`;
const known = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
let heard = false; // the worker has reported something that is not finished
export const offlineState = () => state;
export const onOffline = (fn) => { listeners.add(fn); fn(state); return () => listeners.delete(fn); };

let note, shown = '';
const update = (change) => {
  Object.assign(state, change);
  const now = offlineHtml(state);
  if (now === shown) return; // screen readers hear only real changes
  shown = now;
  listeners.forEach((fn) => fn(state));
};
function celebrate(version) {
  document.documentElement.dataset.offline = 'ready';
  if (known() === version) return;
  try { localStorage.setItem(KEY, version); } catch { /* private window: the note simply comes again */ }
  note.innerHTML = `<div class="ready-note">${offlineHtml(state)}</div>`;
  setTimeout(() => note.firstElementChild?.classList.add('leaving'), 3400);
  setTimeout(() => { note.textContent = ''; }, 3800);
}

let reg = null, quiet, retry;
// The browser may stop a worker in the middle of a long download. If it goes silent, start it again: it continues where it stopped.
const listen = () => {
  clearTimeout(quiet);
  quiet = setTimeout(() => { if (!state.ready && state.running) ask(); }, 30000);
};
function ask() {
  clearTimeout(retry);
  if (!reg?.active) return;
  reg.active.postMessage('download');
  listen();
}
// The first installation has no active worker yet. When it fails (connection, space) nobody else would tell the reader.
// A new worker takes over by itself, but now and then the browser leaves it waiting when it was installed
// very quickly. Without a reminder the reader would stay on the old version until the next visit.
const takeOver = () => setTimeout(() => reg?.waiting?.postMessage('take-over'), 1000);
function watch(worker) {
  worker?.addEventListener('statechange', () => {
    if (worker.state === 'installed') takeOver();
    if (worker.state === 'activated') ask();
    if (worker.state === 'redundant' && !reg.active) failed();
  });
}
function failed() {
  update({ running: false, failed: 1 });
  clearTimeout(retry);
  retry = setTimeout(() => { if (navigator.onLine) connect(); }, 60000);
}
async function connect() {
  try {
    const found = await navigator.serviceWorker.register('sw.js');
    if (found !== reg) found.addEventListener('updatefound', () => watch(found.installing));
    reg = found;
    // registering again does not look for a new version by itself, and the browser's own check may come late
    if (reg.active) { ask(); reg.update().then(takeOver, () => {}); } else watch(reg.installing || reg.waiting);
  } catch (e) {
    if (e.name === 'SecurityError' || e.name === 'NotSupportedError') update({ supported: false }); else failed();
  }
}
export const download = () => { update({ running: true, failed: 0, full: false }); connect(); };

// Ask the browser not to clear the site when space runs low. Firefox would open a question about it, so there we do not ask.
const keep = () => { if (!/firefox/i.test(navigator.userAgent)) navigator.storage?.persist?.().catch(() => {}); };

export async function startOffline() {
  if (!state.supported) return;
  navigator.serviceWorker.addEventListener('message', (e) => {
    const m = e.data;
    if (m?.type !== 'offline-status' || (reg && m.scope !== reg.scope)) return;
    heard ||= !m.ready;
    if (!m.ready) delete document.documentElement.dataset.offline;
    update({ ready: m.ready, running: m.running, done: m.done, total: m.total, failed: m.failed, full: m.full });
    clearTimeout(quiet);
    if (m.running) listen();
    else if (!m.ready && !m.full) failed();
    if (m.ready) { keep(); celebrate(m.version); }
  });
  // a new version took over: check again, only changed files are missing
  navigator.serviceWorker.addEventListener('controllerchange', ask);
  addEventListener('online', () => { if (!state.ready) download(); });
  note = document.createElement('div');
  note.setAttribute('role', 'status');
  document.body.append(note);
  state.running = true;
  await connect();
}
// The home screen says something only while there is something to wait for or to do
export const offlineLine = (s) => (s.ready || (!heard && !s.failed && known()) ? '' : offlineHtml(s));
export function offlineHtml(s) {
  if (!s.supported) return '';
  if (s.ready) return `${icon('check')}<span>Spremno za rad bez interneta</span>`;
  if (s.full) return `${icon('offline')}<span>Na uređaju nema dovoljno mesta za ceo sajt</span><button type="button" class="link" data-retry>Pokušaj ponovo</button>`;
  if (s.failed && !s.running) return `${icon('offline')}<span>Nije sve preuzeto</span><button type="button" class="link" data-retry>Preuzmi ostatak</button>`;
  const pct = s.total ? Math.floor((s.done / s.total) * 20) * 5 : 0;
  return `${icon('offline')}<span>Preuzimanje za rad bez interneta: ${pct}%</span>`;
}
