import { db, progress, esc } from '../store.js';
import { tile, filler } from '../art/tiles.js';
import { SECTIONS } from '../sections.js';
import { onOffline, offlineLine, download } from '../offline.js';

let off;

// Plain ornament beside the wall on screens wider than the wall
const side = (k) => `<div class="wall-side" aria-hidden="true">${Array.from({ length: 9 }, (_, i) => `<span>${filler(i + k + Math.floor(i / 3))}</span>`).join('')}</div>`;

// A short tap opens a story. Holding its tile (finger, mouse or Enter) paints it, or takes the paint off.
const HOLD = 550;
function holdToPaint(wall) {
  let cell = null, timer, x = 0, y = 0, painted = false, key = false;
  const stop = () => { clearTimeout(timer); cell?.classList.remove('holding'); cell = null; };
  const start = (a) => {
    stop();
    painted = false; cell = a;
    a.classList.add('holding');
    timer = setTimeout(() => {
      painted = true;
      const on = progress.toggle(a.dataset.story);
      a.classList.toggle('glazed', on); a.classList.toggle('sketch', !on);
      navigator.vibrate?.(20);
      stop();
    }, HOLD);
  };
  const story = (e) => e.target.closest('[data-story]');
  wall.addEventListener('pointerdown', (e) => { const a = story(e); painted = false; if (a && !e.button && e.isPrimary) { x = e.clientX; y = e.clientY; start(a); } else stop(); });
  wall.addEventListener('pointermove', (e) => { if (cell && Math.hypot(e.clientX - x, e.clientY - y) > 10) stop(); });
  for (const end of ['pointerup', 'pointercancel', 'pointerleave']) wall.addEventListener(end, stop);
  wall.addEventListener('click', (e) => { if (painted) { e.preventDefault(); painted = false; } }); // the end of a hold is not a tap
  wall.addEventListener('contextmenu', (e) => { if (cell || painted) e.preventDefault(); }); // Android would offer the link's menu
  // a remote control or a keyboard: a link opens as soon as Enter goes down, so wait to see how long it is held
  wall.addEventListener('keydown', (e) => { const a = story(e); if (e.key !== 'Enter' || !a) return; e.preventDefault(); if (!e.repeat) { key = true; start(a); } });
  wall.addEventListener('keyup', (e) => { const a = story(e); if (e.key !== 'Enter' || !key) return; key = false; stop(); if (a && !painted) a.click(); painted = false; });
  wall.addEventListener('focusout', () => { key = false; stop(); });
}

export function render(root) {
  const all = db.presentations.length;
  const sections = SECTIONS.filter((s) => s.view.ready);
  // Ornament fills up the rows of stories, so that the dark tiles always start a new row. Lying screens have COLS columns.
  const COLS = 7, narrow = (3 - (all % 3)) % 3, wide = (COLS - (all % COLS)) % COLS, rest = (3 - (sections.length % 3)) % 3;
  const plain = (n, cls) => Array.from({ length: n }, (_, i) => `<span class="cell ${cls}">${filler(i + n)}</span>`).join('');
  root.innerHTML = `<div class="home">
    <header class="home-head">
      <h1>Istanbul</h1>
    </header>
    <div class="wall-row">${side(0)}<div class="wall">
      ${db.presentations.map((p) => `<a class="cell ${progress.has(p.id) ? 'glazed' : 'sketch'}" href="#/prica/${p.id}" data-story="${p.id}" draggable="false" aria-label="${esc(p.title)}">${tile(p.emblem, esc(p.short))}</a>`).join('')}
      ${plain(narrow, 'narrow-only')}${plain(wide, 'wide-only')}
      ${sections.map((s) => `<a class="cell glazed" href="${s.href}" aria-label="${esc(s.title)}">${tile(s.emblem, s.short, 'section')}</a>`).join('')}
      ${plain(rest, 'narrow-only')}${plain(COLS, 'below')}
    </div>${side(1)}</div>
    <p class="offline-line" role="status"></p>
  </div>`;
  root.querySelector('.wall-row').style.setProperty('--rows', Math.ceil(all / COLS) + Math.ceil(sections.length / COLS));
  holdToPaint(root.querySelector('.wall'));
  const line = root.querySelector('.offline-line');
  off?.();
  off = onOffline((s) => { line.innerHTML = offlineLine(s); line.querySelector('[data-retry]')?.addEventListener('click', download); });
}
export function leave() { off?.(); off = null; }
