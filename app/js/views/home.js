import { db, progress, esc, plural } from '../store.js';
import { tile, filler } from '../art/tiles.js';
import { SECTIONS } from '../sections.js';
import { onOffline, offlineHtml, download } from '../offline.js';

let off;

export function render(root) {
  const n = progress.count(), all = db.presentations.length;
  const sections = SECTIONS.filter((s) => s.view.ready), cells = all + sections.length;
  const narrow = (3 - (cells % 3)) % 3, wide = (6 - (cells % 6)) % 6;
  root.innerHTML = `<div class="home">
    <header class="home-head">
      <h1>Istanbul</h1>
      <p>${n === 0 ? 'Zid je tek ocrtan. Svaka priča koju otvorite oboji svoju pločicu.' : n < all ? `${n} ${plural(n, 'pločica je obojena', 'pločice su obojene', 'pločica je obojeno')}, još ${all - n} ${plural(all - n, 'čeka', 'čekaju', 'čeka')} svoju priču.` : 'Zid je ceo. Svaka pločica ima svoju priču.'}</p>
    </header>
    <div class="wall">
      ${db.presentations.map((p) => `<a class="cell ${progress.has(p.id) ? 'glazed' : 'sketch'}" href="#/prica/${p.id}" aria-label="${esc(p.title)}">${tile(p.emblem, esc(p.short))}</a>`).join('')}
      ${sections.map((s) => `<a class="cell glazed" href="${s.href}" aria-label="${esc(s.title)}">${tile(s.emblem, s.short, 'section')}</a>`).join('')}
      ${Array.from({ length: Math.max(narrow, wide) }, (_, i) => `<span class="cell ${i < narrow ? '' : 'wide-only'} ${i < wide ? '' : 'narrow-only'}">${filler(i)}</span>`).join('')}
    </div>
    <p class="offline-line" role="status"></p>
  </div>`;
  const line = root.querySelector('.offline-line');
  off?.();
  off = onOffline((s) => { line.innerHTML = offlineHtml(s); line.querySelector('[data-retry]')?.addEventListener('click', download); });
}
export function leave() { off?.(); off = null; }
