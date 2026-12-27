// Downloads the whole site to the device and reports truthfully whether it is all there.
import { icon } from './icons.js';

const state = { supported: 'serviceWorker' in navigator, ready: false, running: false, done: 0, total: 0, failed: 0 };
const listeners = new Set();
export const offlineState = () => state;
export const onOffline = (fn) => { listeners.add(fn); fn(state); return () => listeners.delete(fn); };
const emit = () => listeners.forEach((fn) => fn(state));
const send = async (msg) => (await navigator.serviceWorker.ready).active?.postMessage(msg);
export const download = () => { state.failed = 0; send('download'); };

export async function startOffline() {
  if (!state.supported) return;
  navigator.serviceWorker.addEventListener('message', (e) => {
    if (e.data?.type !== 'offline-status') return;
    Object.assign(state, { failed: 0 }, e.data);
    emit();
  });
  // a new version took over: check again, only changed files are missing
  navigator.serviceWorker.addEventListener('controllerchange', () => send('download'));
  try { await navigator.serviceWorker.register('sw.js'); await send('download'); } catch { state.supported = false; emit(); }
  addEventListener('online', () => { if (!state.ready) send('download'); });
}
export function offlineHtml(s) {
  if (!s.supported) return '';
  if (s.ready) return `${icon('check')}<span>Spremno za rad bez interneta</span>`;
  if (s.failed && !s.running) return `${icon('offline')}<span>Nije sve preuzeto</span><button type="button" class="link" data-retry>Preuzmi ostatak</button>`;
  const pct = s.total ? Math.floor((s.done / s.total) * 100) : 0;
  return `${icon('offline')}<span>Preuzimanje za rad bez interneta: ${pct}%</span>`;
}
