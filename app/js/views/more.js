// Everything that is neither a story nor the map. A new section only needs a line in sections.js to get its tile here.
import { esc } from '../store.js';
import { tile } from '../art/tiles.js';
import { SECTIONS } from '../sections.js';
import { drawWall } from '../wall.js';

export function render(root) {
  const shown = SECTIONS.filter((s) => s.view.ready && !s.bar);
  drawWall(root, 'Ostalo', shown.map((s) => `<a class="cell glazed" href="${s.href}" aria-label="${esc(s.title)}">${tile(s.emblem, s.short, 'section')}</a>`), 2, shown.length > 6 ? 4 : 3);
}
