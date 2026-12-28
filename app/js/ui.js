// Pieces shared by several screens.
import { db, esc } from './store.js';
import { icon } from './icons.js';

export const figureHtml = (id, { cls = '', eager = false } = {}) => {
  const m = db.images[id];
  if (!m) return '';
  return `<figure class="photo ${cls}"><img src="img/${id}.webp" width="${m.w}" height="${m.h}" alt="${esc(m.alt || '')}"${eager ? '' : ' loading="lazy"'} decoding="async"><button type="button" class="ib big-open" data-big="${id}" aria-label="Uvećaj sliku" title="Uvećaj sliku">${icon('bigger')}</button><figcaption>${creditHtml(id)}</figcaption></figure>`;
};
// Commons author fields carry notes that are not part of the name
const author = (a) => {
  const n = a.replace(/^Painting: Unknown artist Photograph: /, '').replace(/^Workshop of Titian.*/, 'Ticijanova radionica').replace(/^User:\s*/, '').replace(/^Attribué à /, 'pripisuje se: ').replace(/^Photograph:\s*/, '').replace(/\s*\((photographer|commanditaire)\)/i, '').replace(/^(Agence Rol)\..*/, '$1').replace(/^Workshop of Paolo Veronese.*/, 'radionica Paola Veronezea').replace(/ \(engraver\), after (.*) \(painter\)/, ', prema slici: $1').replace(/ from [^,]+(, [^,]+)*$/, '').replace(/\s*FRCP\(Glasg\)$/, '').replace(/, photographer$/, '').replace(/ This panoramic image was .*/, '').replace(/^No machine-readable author provided\. (.+?) assumed.*/, '$1').replace(/^Attributed to ([^,]+).*/, 'pripisuje se: $1');
  return /^(unknown|anonymous|unidentified|\d)/i.test(n) ? 'nepoznat autor' : n;
};
const licence = (l) => ({ 'Public domain': 'javno vlasništvo', 'No restrictions': 'bez ograničenja' }[l] || l);
export const creditHtml = (id) => { const m = db.images[id]; return m ? `${m.caption ? `${esc(m.caption)} ` : ''}<span class="credit">Slika: ${esc(author(m.author))}, ${esc(licence(m.license))}</span>` : ''; };
export const chip = (href, ico, label, cls = '') => `<a class="chip ${cls}" href="${href}">${icon(ico)}<span>${esc(label)}</span></a>`;
// Stories told without proof: always in their own frame, never mixed with the checked text
export const TALE_KIND = { legenda: 'Legenda', nepotvrdjeno: 'Nepotvrđeno' };
export const talesHtml = (tales) => (tales || []).map((t) => `<aside class="hearsay"><p class="tag">${TALE_KIND[t.kind]}</p><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></aside>`).join('');
export const tagHtml = (t) => (t ? `<p class="tag">${esc(t)}</p>` : '');
export const iconButton = (name, label, cls = '', attrs = '') => `<button type="button" class="ib ${cls}" aria-label="${esc(label)}" title="${esc(label)}" ${attrs}>${icon(name)}</button>`;
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
