import { db, progress, esc, plural } from '../store.js';
import { tile } from '../art/tiles.js';
import { SECTIONS } from '../sections.js';
import { onOffline, offlineHtml, download } from '../offline.js';

let off;

export function render(root) {
  const n = progress.count(), all = db.presentations.length;
  root.innerHTML = `<div class="home">
    <header class="home-head">
      <h1>Istanbul</h1>
      <p>${n === 0 ? 'Zid je tek ocrtan. Svaka priča koju otvorite oboji svoju pločicu.' : n < all ? `${n} ${plural(n, 'pločica je obojena', 'pločice su obojene', 'pločica je obojeno')}, još ${all - n} ${plural(all - n, 'čeka', 'čekaju', 'čeka')} svoju priču.` : 'Zid je ceo. Svaka pločica ima svoju priču.'}</p>
    </header>
    <div class="wall">
      ${db.presentations.map((p) => `<a class="cell ${progress.has(p.id) ? 'glazed' : 'sketch'}" href="#/prica/${p.id}" aria-label="${esc(p.title)}">${tile(p.emblem, esc(p.short))}</a>`).join('')}
      ${SECTIONS.filter((s) => s.view.ready).map((s) => `<a class="cell glazed" href="${s.href}" aria-label="${esc(s.title)}">${tile(s.emblem, s.short, 'section')}</a>`).join('')}
    </div>
    <p class="offline-line" role="status"></p>
  </div>`;
  const line = root.querySelector('.offline-line');
  off?.();
  off = onOffline((s) => { line.innerHTML = offlineHtml(s); line.querySelector('[data-retry]')?.addEventListener('click', download); });
}
export function leave() { off?.(); off = null; }
