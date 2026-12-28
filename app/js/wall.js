// A wall of tiles that fills its last row with ornament. narrow: columns on a standing screen, cols: on a lying one.
import { filler } from './art/tiles.js';

// Plain ornament beside the wall on screens wider than the wall
const side = (k) => `<div class="wall-side" aria-hidden="true">${Array.from({ length: 9 }, (_, i) => `<span>${filler(i + k + Math.floor(i / 3))}</span>`).join('')}</div>`;
const plain = (n, cls) => Array.from({ length: n }, (_, i) => `<span class="cell ${cls}">${filler(i + n)}</span>`).join('');
const left = (n, cols) => (cols - (n % cols)) % cols;

export function drawWall(root, title, cells, narrow, cols) {
  const n = cells.length;
  root.innerHTML = `<div class="home">
    <header class="home-head"><h1>${title}</h1></header>
    <div class="wall-row">${side(0)}<div class="wall">${cells.join('')}${plain(left(n, narrow), 'narrow-only')}${plain(left(n, cols), 'wide-only')}${plain(cols, 'below')}</div>${side(1)}</div>
    <p class="offline-line" role="status"></p>
  </div>`;
  const row = root.querySelector('.wall-row');
  for (const [k, v] of [['--narrow', narrow], ['--cols', cols], ['--rows', Math.ceil(n / cols)]]) row.style.setProperty(k, v);
  return root.querySelector('.wall');
}
