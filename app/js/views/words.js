// Turkish for the trip: tiles with a Serbian word that turn to the Turkish one and say it.
import { db, esc } from '../store.js';
import { icon } from '../icons.js';
import { svg, rosette } from '../art/svg.js';
import { say, hush, canSay } from '../sound.js';

export const ready = true;

const corners = (a, b) => svg([[0, 0], [200, 0], [0, 200], [200, 200]].map(([x, y]) => rosette(x, y, 30, 8, a, b, 'r')).join(''), 200, 200, 'wt-art');
const words = () => db.phrases;
const groups = () => [...new Set(words().map((w) => w.group))];
let root, group = null;

const face = (w, turned) => (turned
  ? `${corners('w', 'm')}<span class="wt-word" lang="tr">${esc(w.tr)}</span><span class="rw-say">${esc(w.say)}</span><span class="wt-mean">${esc(w.sr)}</span>`
  : `${corners('k', 't')}<span class="wt-word">${esc(w.sr)}</span>`);
const tileHtml = (w) => `<div class="rw" data-id="${w.id}"><button type="button" class="wt" aria-pressed="false">${face(w)}</button>${canSay(w) ? `<button type="button" class="ib rw-play" aria-label="Poslušaj: ${esc(w.sr)}" title="Poslušaj">${icon('sound')}</button>` : ''}</div>`;

function fill(g) {
  hush();
  group = g;
  root.querySelector('.rw-grid').innerHTML = words().filter((w) => w.group === g).map(tileHtml).join('');
  root.querySelector('.rw-note').textContent = '';
  for (const t of root.querySelectorAll('[data-group]')) t.setAttribute('aria-pressed', t.dataset.group === g);
}
function turn(box, w, on) {
  const b = box.querySelector('.wt');
  b.classList.toggle('back', on); box.classList.toggle('turned', on);
  b.setAttribute('aria-pressed', on);
  b.innerHTML = face(w, on);
  root.querySelector('.rw-note').textContent = on && w.note ? w.note : '';
}
async function speak(box, w) {
  root.querySelectorAll('.speaking').forEach((x) => x.classList.remove('speaking'));
  if (!canSay(w)) return;
  box.classList.add('speaking');
  await say(w);
  box.classList.remove('speaking');
}

export function render(el) {
  root = el;
  root.innerHTML = `<div class="rw-page"><header><h1>Reči za put</h1><p>Okrenite pločicu, pa ponovite za glasom.</p></header>
    <div class="layer-tabs" role="group" aria-label="Vrste reči">${groups().map((g) => `<button type="button" data-group="${esc(g)}">${esc(g)}</button>`).join('')}</div>
    <div class="rw-grid"></div><p class="rw-note" aria-live="polite"></p>
    <section class="rw-letters"><h2>Slova kojih nemamo</h2><dl>${db.letters.map((l) => `<div><dt lang="tr">${esc(l.letter)}</dt><dd>${esc(l.text)}</dd></div>`).join('')}</dl></section></div>`;
  root.querySelector('.layer-tabs').addEventListener('click', (e) => { const t = e.target.closest('[data-group]'); if (t) fill(t.dataset.group); });
  root.querySelector('.rw-grid').addEventListener('click', (e) => {
    const b = e.target.closest('button'), box = b?.closest('.rw');
    if (!box) return;
    const w = words().find((x) => x.id === box.dataset.id), on = !b.classList.contains('back');
    if (b.classList.contains('rw-play')) { if (!box.classList.contains('turned')) turn(box, w, true); speak(box, w); return; }
    turn(box, w, on);
    if (on) speak(box, w); else { hush(); box.classList.remove('speaking'); }
  });
  fill(groups().includes(group) ? group : groups()[0]);
}
export function leave() { hush(); }
