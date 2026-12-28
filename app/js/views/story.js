// Full screen story player: swipe, arrows, tap on the picture.
import { db, byId, progress, esc, rich } from '../store.js';
import { scene } from '../art/scenes.js';
import { coverArt, tile } from '../art/tiles.js';
import { canShow } from '../sections.js';
import { icon } from '../icons.js';
import { flipHtml, turn } from '../flip.js';
import { origin, leaveBy, rewrite, swap } from '../trail.js';
import { figureHtml, creditHtml, chip, tagHtml, talesHtml, iconButton, reducedMotion } from '../ui.js';

let story, at = 0, root, onKey;
const count = () => story.slides.length + 1; // one closing screen

const pic = (o, cls = '') => (o.image ? `<img class="${cls} ${o.fit || ''}" src="img/${o.image}.webp" alt="${esc(db.images[o.image]?.alt || '')}">` : scene(o.art));
const media = (s) => {
  if (s.kind === 'cover') return `<div class="media cover">${coverArt(story.emblem)}</div>`;
  if (s.kind === 'compare') return `<div class="media compare" data-still>
      <div class="cmp-a">${pic(s.before)}</div><div class="cmp-b">${pic(s.after)}</div>
      <span class="cmp-l">${esc(s.before.label)}</span><span class="cmp-r">${esc(s.after.label)}</span>
      <i class="cmp-line">${icon('swap')}</i>
      <input type="range" min="0" max="100" value="50" aria-label="Pomeri: ${esc(s.before.label)} ili ${esc(s.after.label)}">
      ${[s.before, s.after].some((x) => x.image) ? `<p class="cap">${[s.before, s.after].filter((x) => x.image).map((x) => creditHtml(x.image)).join('<br>')}</p>` : ''}</div>`;
  if (s.kind === 'layers') return `<div class="media layers" data-still>${scene(s.art)}</div>`;
  if (s.image && s.art) return `<div class="media ${s.fit || ''}">${flipHtml(scene(s.art), s.image)}</div>`;
  if (s.image) return figureHtml(s.image, { cls: `media ${s.fit || ''}`, eager: true });
  return `<div class="media">${scene(s.art)}</div>`;
};
const links = (s) => {
  const a = [...((canShow.person() && s.people) || []).map((id) => byId.people.get(id)).filter(Boolean).map((p) => chip(`#/osoba/${p.id}`, 'person', p.name)),
    ...((canShow.place() && s.places) || []).map((id) => byId.places.get(id)).filter(Boolean).map((p) => chip(`#/mesto/${p.id}`, 'pin', p.name))];
  return a.length ? `<div class="chips">${a.join('')}</div>` : '';
};
const body = (s) => {
  const h = `<h2 tabindex="-1">${rich(s.title)}</h2>`;
  if (s.kind === 'guess') return `${tagHtml(s.tag)}${h}<div class="options">${s.options.map((o, i) => `<button type="button" data-opt="${i}">${esc(o)}</button>`).join('')}</div><p class="reveal" hidden>${rich(s.reveal)}</p>${links(s)}`;
  if (s.kind === 'layers') return `${tagHtml(s.tag)}${h}<div class="layer-tabs">${s.layers.map((l, i) => `<button type="button" data-layer="${i}" aria-pressed="${i === 0}">${esc(l.label)}</button>`).join('')}</div><p class="layer-text" aria-live="polite">${rich(s.layers[0].text)}</p>${links(s)}`;
  return `${tagHtml(s.tag)}${h}<p>${rich(s.text)}</p>${links(s)}`;
};
const closing = () => {
  const from = origin();
  const i = db.presentations.indexOf(story), next = db.presentations[(i + 1) % db.presentations.length];
  return `<section class="slide end"><div class="media"><div class="cell glazed fresh">${tile(story.emblem, esc(story.short))}</div></div>
    <div class="words"><h2 tabindex="-1">Pločica je na zidu.</h2><p>${esc(story.end || 'Ova priča je sada deo vašeg zida.')}</p>${talesHtml(story.tales)}
    <div class="actions">${next && next !== story ? `<a class="btn" href="#/prica/${next.id}">${icon('next')}<span>${esc(next.title)}</span></a>` : ''}${from ? `<a class="btn quiet from" href="#/">${icon('prev')}<span>${esc(from.label)}</span></a>` : ''}<a class="btn quiet" href="#/">${icon('home')}<span>Zid pločica</span></a></div></div></section>`;
};

function draw(dir = 0) {
  const s = story.slides[at];
  const stage = root.querySelector('.stage');
  stage.innerHTML = s ? `<section class="slide ${s.kind || 'plain'}">${media(s)}<div class="words"><div class="words-in">${body(s)}</div></div></section>` : closing();
  if (dir && !reducedMotion()) stage.firstElementChild.classList.add(dir > 0 ? 'from-right' : 'from-left');
  root.querySelectorAll('.dots i').forEach((d, i) => { d.className = i < at ? 'done' : i === at ? 'now' : ''; });
  root.querySelector('.pos').textContent = `Slajd ${Math.min(at + 1, story.slides.length)} od ${story.slides.length}`;
  root.querySelector('[data-go="-1"]').disabled = at === 0;
  root.querySelector('[data-go="1"]').disabled = at === count() - 1;
  if (s) wire(s, stage); else if (stage.querySelector('.from')) leaveBy(stage.querySelector('.from'));
  // the next picture should already be there when the finger moves
  const n = story.slides[at + 1];
  for (const id of [n?.image, n?.before?.image, n?.after?.image]) if (id) new Image().src = `img/${id}.webp`;
}
function wire(s, stage) {
  if (s.kind === 'compare') {
    const box = stage.querySelector('.media.compare'), r = box.querySelector('input'); // the slide itself is also called compare
    const set = () => box.style.setProperty('--cut', `${r.value}%`);
    r.addEventListener('input', set); set(); // the range is there for the keyboard and screen readers
    // fingers and the mouse may take the line anywhere on the picture: Safari would move the range only by its tiny thumb
    const move = (e) => { const b = box.getBoundingClientRect(); r.value = Math.min(100, Math.max(0, ((e.clientX - b.left) / b.width) * 100)); set(); };
    let held = false;
    box.addEventListener('pointerdown', (e) => { if (e.button || e.target.closest('.cap')) return; held = true; box.classList.add('used'); box.setPointerCapture(e.pointerId); move(e); });
    box.addEventListener('pointermove', (e) => { if (held) move(e); });
    for (const end of ['pointerup', 'pointercancel']) box.addEventListener(end, () => { held = false; });
  }
  if (s.kind === 'layers') {
    const art = stage.querySelector('.layers');
    const pick = (i) => {
      stage.querySelectorAll('[data-layer]').forEach((b, j) => b.setAttribute('aria-pressed', i === j));
      stage.querySelector('.layer-text').innerHTML = rich(s.layers[i].text);
      art.querySelectorAll('[data-part]').forEach((g) => g.classList.toggle('dim', g.dataset.part !== String(i)));
    };
    stage.querySelectorAll('[data-layer]').forEach((b) => b.addEventListener('click', () => pick(Number(b.dataset.layer))));
    art.querySelectorAll('[data-part]').forEach((g) => g.addEventListener('click', () => pick(Number(g.dataset.part))));
    pick(0);
  }
  if (s.kind === 'guess') {
    stage.querySelectorAll('[data-opt]').forEach((b) => b.addEventListener('click', () => {
      const i = Number(b.dataset.opt);
      stage.querySelectorAll('[data-opt]').forEach((x, j) => { x.disabled = true; if (j === s.answer) { x.classList.add('right'); x.innerHTML = `${icon('check')}<span>${esc(s.options[j])}</span>`; } else if (j === i) { x.classList.add('miss'); x.innerHTML = `${icon('wrong')}<span>${esc(s.options[j])}</span>`; } });
      stage.querySelector('.reveal').hidden = false;
      stage.querySelector('.slide').classList.add('revealed');
    }));
  }
}
function go(d) {
  const n = at + d;
  if (n < 0 || n >= count()) return;
  rewrite(`#/prica/${story.id}/${n + 1}`);
  at = n; draw(d);
}

export function render(el, [id, n]) {
  root = el;
  story = byId.presentations.get(id);
  if (!story) { swap('#/'); return; }
  progress.open(story.id);
  at = Math.min(Math.max(Number(n || 1) - 1, 0), count() - 1);
  root.innerHTML = `<article class="player" aria-label="${esc(story.title)}"><div class="stage"></div>
    <footer class="bar"><a class="ib shut" href="#/" aria-label="Zatvori priču" title="Zatvori priču">${icon('close')}</a>
    <div class="dots" aria-hidden="true">${story.slides.map(() => '<i></i>').join('')}<i></i></div><span class="pos sr"></span>
    ${iconButton('prev', 'Prethodni slajd', '', 'data-go="-1"')}${iconButton('next', 'Sledeći slajd', 'main', 'data-go="1"')}</footer></article>`;
  root.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => go(Number(b.dataset.go))));
  leaveBy(root.querySelector('.shut'));
  const stage = root.querySelector('.stage');
  let x0 = null, y0 = 0;
  stage.addEventListener('pointerdown', (e) => { x0 = e.target.closest('.media.compare') ? null : e.clientX; y0 = e.clientY; });
  stage.addEventListener('pointerup', (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) { go(dx < 0 ? 1 : -1); return; }
    const m = e.target.closest('.media');
    if (!m || e.target.closest('button') || Math.hypot(dx, dy) >= 8) return;
    const card = m.querySelector('.flip');
    if (card) { turn(card); return; } // these pictures turn over; the arrows and a swipe change the slide
    if (!m.closest('[data-still]')) { const r = m.getBoundingClientRect(); go(e.clientX - r.left < r.width / 3 ? -1 : 1); }
  });
  stage.addEventListener('dragstart', (e) => e.preventDefault()); // a mouse moves the line or the slide, never the picture file
  stage.addEventListener('pointercancel', () => { x0 = null; });
  onKey ||= (e) => {
    if (e.target.matches?.('input')) return;
    if (['ArrowRight', 'PageDown'].includes(e.key) || (e.key === ' ' && !e.target.closest?.('button, a'))) { e.preventDefault(); go(1); }
    if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); go(-1); }
    if (['ArrowUp', 'ArrowDown'].includes(e.key) || (e.key === 'Enter' && !e.target.closest?.('button, a'))) { const card = root.querySelector('.flip'); if (card) { e.preventDefault(); turn(card); } }
    if (e.key === 'Escape') root.querySelector('.shut').click();
  };
  removeEventListener('keydown', onKey);
  addEventListener('keydown', onKey);
  draw();
}
export function leave() { removeEventListener('keydown', onKey); }
