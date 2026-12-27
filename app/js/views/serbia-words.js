// Turkish words in Serbian: find the Turkish one among three, and a wall of tiles that turn over.
import { db, esc } from '../store.js';
import { icon } from '../icons.js';
import { svg, rosette } from '../art/svg.js';

const corners = (a, b) => svg([[0, 0], [200, 0], [0, 200], [200, 200]].map(([x, y]) => rosette(x, y, 30, 8, a, b, 'r')).join(''), 200, 200, 'wt-art');
const front = (w) => `${corners('k', 't')}<span class="wt-word">${esc(w)}</span>`;
const back = (x) => `${corners('w', 'm')}<span class="wt-word" lang="tr">${esc(x.from)}</span><span class="wt-mean">${esc(x.meaning)}</span>`;
const groups = () => [...new Set(db.serbia.words.map((w) => w.group))];
const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

export const wordsHtml = () => `<section class="srb-words" aria-labelledby="srb-w"><h2 id="srb-w">Turski koji govorimo svaki dan</h2>
  <div class="word-game"><h3 id="srb-q">Koja reč je stigla iz turskog?</h3><div class="game-row" role="group" aria-labelledby="srb-q"></div><p class="game-say" aria-live="polite"></p><button type="button" class="btn game-next" hidden>${icon('next')}<span>Nove tri</span></button></div>
  <div class="word-wall"><h3>Okrenite pločicu</h3><div class="layer-tabs">${groups().map((g, i) => `<button type="button" data-group="${esc(g)}" aria-pressed="${i === 0}">${esc(g)}</button>`).join('')}</div><div class="wt-grid"></div><p class="wall-say" aria-live="polite"></p></div></section>`;

export function startWords(el) {
  const { words, native } = db.serbia;
  const row = el.querySelector('.game-row'), say = el.querySelector('.game-say'), nextBtn = el.querySelector('.game-next');
  let queue = [], right = 0, total = 0, now;
  const deal = () => {
    if (!queue.length) queue = shuffle(words);
    now = queue.pop();
    row.innerHTML = shuffle([now.word, ...shuffle(native).slice(0, 2)]).map((w) => `<button type="button" class="wt" data-word="${esc(w)}">${front(w)}</button>`).join('');
    say.textContent = total ? `Pogođeno ${right} od ${total}.` : '';
    nextBtn.hidden = true;
  };
  row.addEventListener('click', (ev) => {
    const b = ev.target.closest('button');
    if (!b || b.disabled) return;
    const ok = b.dataset.word === now.word;
    total++; if (ok) right++;
    for (const x of row.children) {
      x.disabled = true;
      if (x.dataset.word === now.word) { x.classList.add('back'); x.innerHTML = back(now); } else if (x === b) x.classList.add('miss');
    }
    say.textContent = `${ok ? `Tačno! Na turskom se kaže ${now.from}.` : `Ta je slovenska. Turska je ${now.word}.`} ${now.note ? `${now.note} ` : ''}Pogođeno ${right} od ${total}.`;
    nextBtn.hidden = false;
    nextBtn.focus({ preventScroll: true });
  });
  nextBtn.addEventListener('click', () => { deal(); row.firstElementChild.focus({ preventScroll: true }); });

  const grid = el.querySelector('.wt-grid'), wallSay = el.querySelector('.wall-say');
  const fill = (g) => {
    grid.innerHTML = words.map((w, i) => (w.group === g ? `<button type="button" class="wt" data-i="${i}" aria-pressed="false">${front(w.word)}</button>` : '')).join('');
    wallSay.textContent = '';
    for (const t of el.querySelectorAll('[data-group]')) t.setAttribute('aria-pressed', t.dataset.group === g);
  };
  grid.addEventListener('click', (ev) => {
    const b = ev.target.closest('button');
    if (!b) return;
    const w = words[b.dataset.i], turned = b.classList.toggle('back');
    b.setAttribute('aria-pressed', turned);
    b.innerHTML = turned ? back(w) : front(w.word);
    wallSay.textContent = turned && w.note ? `${w.word}: ${w.note}` : '';
  });
  el.querySelector('.layer-tabs').addEventListener('click', (ev) => { const t = ev.target.closest('[data-group]'); if (t) fill(t.dataset.group); });
  fill(groups()[0]);
  deal();
}
