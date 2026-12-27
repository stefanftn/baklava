// Pieces shared by several screens.
import { db, esc } from './store.js';
import { icon } from './icons.js';

export const figureHtml = (id, { cls = '', eager = false } = {}) => {
  const m = db.images[id];
  if (!m) return '';
  return `<figure class="photo ${cls}"><img src="img/${id}.webp" width="${m.w}" height="${m.h}" alt="${esc(m.alt || '')}"${eager ? '' : ' loading="lazy"'} decoding="async"><figcaption>${creditHtml(id)}</figcaption></figure>`;
};
export const creditHtml = (id) => { const m = db.images[id]; return m ? `${m.caption ? `${esc(m.caption)} ` : ''}<span class="credit">Slika: ${esc(m.author)}, ${esc(m.license)}</span>` : ''; };
export const chip = (href, ico, label, cls = '') => `<a class="chip ${cls}" href="${href}">${icon(ico)}<span>${esc(label)}</span></a>`;
export const tagHtml = (t) => (t ? `<p class="tag">${esc(t)}</p>` : '');
export const iconButton = (name, label, cls = '', attrs = '') => `<button type="button" class="ib ${cls}" aria-label="${esc(label)}" title="${esc(label)}" ${attrs}>${icon(name)}</button>`;
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
