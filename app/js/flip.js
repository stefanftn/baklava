// A card with our drawing in front and the real picture on the back, and the full screen view of a picture.
import { db, esc } from './store.js';
import { icon } from './icons.js';
import { figureHtml, creditHtml } from './ui.js';

export const flipHtml = (front, id, cls = '') => {
  const m = db.images[id];
  if (!m) return front;
  return `<div class="flip ${cls}" data-flip="${id}"><div class="flip-in">
      <div class="flip-side flip-front">${front}</div>
      <div class="flip-side flip-back" inert>${figureHtml(id, { eager: true })}</div></div>
    <button type="button" class="flip-btn" aria-label="Prava slika"><span class="flip-peek"><img src="img/${id}.webp" alt="" draggable="false">${icon('sketch')}</span><span class="flip-word">Prava slika</span>${icon('again')}</button></div>`;
};
export function turn(box) {
  const on = box.classList.toggle('turned');
  box.classList.add('used'); // the hint has done its job
  box.querySelector('.flip-front').inert = on;
  box.querySelector('.flip-back').inert = !on;
  const b = box.querySelector('.flip-btn');
  const word = on ? 'Crtež' : 'Prava slika';
  b.setAttribute('aria-label', word);
  b.querySelector('.flip-word').textContent = word;
}

let dialog;
export function enlarge(id) {
  const m = db.images[id];
  if (!m) return;
  if (!dialog) {
    dialog = document.createElement('dialog');
    dialog.className = 'big';
    document.body.append(dialog);
    addEventListener('hashchange', () => dialog.close());
    dialog.addEventListener('keydown', (e) => e.stopPropagation()); // arrows and Escape belong to the picture here
    dialog.addEventListener('click', (e) => {
      if (e.target.closest('.big-close') || !e.target.closest('img, .cap')) { dialog.close(); return; }
      const img = e.target.closest('img');
      if (!img) return;
      const pane = dialog.querySelector('.big-pane'), r = img.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      const near = pane.classList.toggle('near');
      if (near) { const n = img.getBoundingClientRect(); pane.scrollTo(x * n.width - pane.clientWidth / 2, y * n.height - pane.clientHeight / 2); }
    });
  }
  dialog.setAttribute('aria-label', m.alt || 'Slika');
  dialog.innerHTML = `<div class="big-pane"><img src="img/${id}.webp" width="${m.w}" height="${m.h}" alt="${esc(m.alt || '')}" draggable="false"></div>
    <p class="cap">${creditHtml(id)}</p><button type="button" class="ib big-close" aria-label="Zatvori sliku" title="Zatvori sliku">${icon('close')}</button>`;
  dialog.querySelector('img').style.setProperty('--ratio', m.w / m.h);
  dialog.showModal();
}

// One listener for every screen
document.addEventListener('click', (e) => {
  const z = e.target.closest('[data-big]');
  if (z) { enlarge(z.dataset.big); return; }
  const b = e.target.closest('.flip-btn');
  const card = b ? b.closest('.flip') : e.target.closest('.player') ? null : e.target.closest('.flip'); // the player tells a tap from a swipe itself
  if (card) turn(card);
});
