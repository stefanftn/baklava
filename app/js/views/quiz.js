// Quiz for one team or for two teams that take turns on the same device. A point is a tile on the team's panel.
import { db, byId, esc, rich, plural } from '../store.js';
import { icon } from '../icons.js';
import { SECTIONS } from '../sections.js';
import { R, P, C, G, rep, rosette, carnation } from '../art/svg.js';

export const ready = true;

const TEAMS = [{ id: 'k', name: 'Kobalt' }, { id: 't', name: 'Tirkiz' }];
const LETTERS = 'ABCDEF';
const SIZES = [5, 10, 15, 20];
const stop = (s) => (/[.!?]$/.test(s) ? s : `${s}.`);
const tiles = (n) => `${n} ${plural(n, 'pločica', 'pločice', 'pločica')}`;

// ---------- Memory: a game survives a visit to a story and a reload; asked questions come back last ----------
const read = (store, key, fallback) => { try { return JSON.parse(store.getItem(key)) ?? fallback; } catch { return fallback; } };
const write = (store, key, v) => { try { store.setItem(key, JSON.stringify(v)); } catch { /* private mode */ } };
const GAME = 'baklava:quiz', SETUP = 'baklava:quiz-setup', SEEN = 'baklava:quiz-seen';
let setup = { teams: 1, topic: 'sve', n: 10, ...read(sessionStorage, SETUP, {}) };
let game = null; // { teams, n, list: [{ key, order }], picks: [option index] , at }
const save = () => (game ? write(sessionStorage, GAME, game) : sessionStorage.removeItem(GAME));

const keyOf = (q) => `${q.story}|${q.q}`;
let questions; // key -> question
function restore() {
  questions ||= new Map(db.quiz.map((q) => [keyOf(q), q]));
  game ||= read(sessionStorage, GAME, null);
  // the content may have changed since the game was saved
  if (game && !game.list?.every((x) => questions.get(x.key)?.options.length === x.order.length)) { game = null; save(); }
}

// ---------- Topics and picking questions ----------
const topicName = (id) => byId.presentations.get(id)?.short || SECTIONS.find((s) => s.id === id)?.title || id;
function topics() {
  const count = new Map();
  for (const q of questions.values()) count.set(q.story, (count.get(q.story) || 0) + 1);
  const order = [...db.presentations.map((p) => p.id), ...SECTIONS.map((s) => s.id)];
  return [{ id: 'sve', name: 'Sve teme', count: questions.size }, ...order.filter((id) => count.has(id)).map((id) => ({ id, name: topicName(id), count: count.get(id) }))];
}
// How many questions each team can get
function sizes() {
  const max = Math.floor((topics().find((t) => t.id === setup.topic)?.count || 0) / setup.teams);
  const fit = SIZES.filter((n) => n <= max);
  return max && max < SIZES.at(-1) && !fit.includes(max) ? [...fit, max] : fit;
}
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function start() {
  const seen = new Set(read(localStorage, SEEN, []));
  const pool = shuffle([...questions.values()].filter((q) => setup.topic === 'sve' || q.story === setup.topic));
  const need = setup.n * setup.teams, fresh = pool.filter((q) => !seen.has(keyOf(q)));
  if (fresh.length < need) { for (const q of pool) seen.delete(keyOf(q)); write(localStorage, SEEN, [...seen]); }
  const list = [...fresh, ...pool.filter((q) => !fresh.includes(q))].slice(0, need);
  // easier ones first, so that two teams always answer questions of a similar weight
  list.sort((a, b) => (a.level || 1) - (b.level || 1));
  game = { teams: setup.teams, n: setup.n, at: 0, picks: [], list: list.map((q) => ({ key: keyOf(q), order: shuffle(q.options.map((_, i) => i)) })) };
  save();
}
const question = (i) => questions.get(game.list[i].key);
const isRight = (i) => game.picks[i] === question(i).answer;
const score = (team) => game.picks.filter((_, i) => i % game.teams === team && isRight(i)).length;

// ---------- Tiles ----------
const quarter = (c) => [[0, 0], [40, 0], [0, 40], [40, 40]].map(([x, y]) => C(x, y, 7, c)).join('');
const FACE = {
  k: () => R(0, 0, 40, 40, 'k') + quarter('m') + rosette(20, 20, 14, 8, 'w', 'm', 'w'),
  t: () => R(0, 0, 40, 40, 't') + quarter('l') + carnation(20, 33, 0.52, 0, 'w'),
  empty: () => R(0, 0, 40, 40, 'w') + P('M0 0H40V40H0Z', 'ln s1') + quarter('n o') + G(P('M0-8L8 0 0 8-8 0Z', 'ln s1'), 20, 20),
};
const small = (kind, cls = '') => `<svg class="qz-tile ${cls}" viewBox="0 0 40 40" aria-hidden="true">${FACE[kind]()}</svg>`;
const columns = (n) => (n % 5 === 0 ? 5 : n % 4 === 0 ? 4 : n % 3 === 0 ? 3 : Math.min(n, 5));
const panel = (team, fresh = false) => {
  const s = score(team);
  return `<div class="qz-panel c${columns(game.n)}" role="img" aria-label="${tiles(s)} od ${game.n}">${rep(game.n, (i) => (i < s ? small(TEAMS[team].id, fresh && i === s - 1 ? 'fresh' : '') : small('empty')))}</div>`;
};

// ---------- Screens ----------
let root;
const radio = (name, value, label, on, extra = '') => `<label class="qz-pick"><input type="radio" name="${name}" value="${esc(value)}"${on ? ' checked' : ''}><span>${label}${extra}</span></label>`;
const sizeFields = () => `<legend>${setup.teams === 2 ? 'Koliko pitanja po timu?' : 'Koliko pitanja?'}</legend><div class="qz-row">${sizes().map((n) => radio('n', n, n, n === setup.n)).join('')}</div>`;

function drawSetup() {
  const all = topics();
  if (!all.some((t) => t.id === setup.topic)) setup.topic = 'sve';
  const fit = () => { const s = sizes(); if (!s.includes(setup.n)) setup.n = s.filter((n) => n <= setup.n).at(-1) || s[0]; };
  fit();
  root.innerHTML = `<form class="qz qz-setup">
    <header><h1>Kviz</h1><p>Svaki tačan odgovor je jedna pločica. Ko složi veći panel?</p></header>
    <div class="qz-who">
      <fieldset><legend>Ko igra?</legend><div class="qz-row">${radio('teams', 1, 'Svi zajedno', setup.teams === 1)}${radio('teams', 2, 'Dva tima', setup.teams === 2)}</div></fieldset>
      <fieldset class="qz-n">${sizeFields()}</fieldset>
    </div>
    <fieldset class="qz-topics"><legend>O čemu?</legend><div class="qz-row">${all.map((t) => radio('topic', t.id, esc(t.name), t.id === setup.topic, ` <small aria-label="${t.count} ${plural(t.count, 'pitanje', 'pitanja', 'pitanja')}">${t.count}</small>`)).join('')}</div></fieldset>
    <div class="qz-go"><button type="submit" class="btn">${icon('play')}<span>Počni kviz</span></button></div>
  </form>`;
  const form = root.querySelector('form');
  form.addEventListener('change', (e) => {
    const { name, value } = e.target;
    setup[name] = name === 'topic' ? value : Number(value);
    if (name !== 'n') { fit(); root.querySelector('.qz-n').innerHTML = sizeFields(); }
    write(sessionStorage, SETUP, setup);
  });
  form.addEventListener('submit', (e) => { e.preventDefault(); start(); draw('h2'); });
}

// Where the answer comes from. Stories lead to the exact slide, the rest to the section, if it is there.
function sourceLink(q, cls = 'btn quiet') {
  const story = byId.presentations.get(q.story), section = SECTIONS.find((s) => s.id === q.story && s.view.ready);
  const href = story ? `#/prica/${story.id}/${q.slide || 1}` : section?.href;
  return href ? `<a class="${cls}" href="${href}">${icon('book')}<span>${esc(story ? `Priča: ${story.short}` : section.title)}</span></a>` : '';
}

function drawQuestion() {
  const i = game.at, q = question(i), done = game.picks.length > i, team = i % game.teams, two = game.teams === 2, last = i === game.list.length - 1;
  const right = done && isRight(i);
  const option = (o, k) => {
    const state = !done ? '' : o === q.answer ? 'right' : o === game.picks[i] ? 'miss' : 'rest';
    const mark = state === 'right' ? icon('check') : state === 'miss' ? icon('wrong') : `<b aria-hidden="true">${LETTERS[k]}</b>`;
    return `<button type="button" class="${state}" data-opt="${o}"${done ? ' disabled' : ''}>${mark}<span>${esc(q.options[o])}</span></button>`;
  };
  const next = last ? 'Pogledaj rezultat' : two ? `Dalje, na redu je ${TEAMS[1 - team].name}` : 'Sledeće pitanje';
  root.innerHTML = `<div class="qz qz-play ${two ? 'two' : 'one'}">
    <h1 class="sr">Kviz</h1>
    <p class="qz-turn ${TEAMS[team].id}">${two ? `<b>Na redu je ${TEAMS[team].name}</b>` : ''}<span>Pitanje ${i + 1} od ${game.list.length}</span></p>
    <div class="qz-main">
      <h2 tabindex="-1">${rich(q.q)}</h2>
      <div class="qz-options">${game.list[i].order.map(option).join('')}</div>
      ${done ? `<div class="qz-after"><h3 tabindex="-1" class="qz-verdict">${right ? `Tačno! ${two ? `${TEAMS[team].name} dobija pločicu.` : 'Pločica je vaša.'}` : `Nije tačno. Odgovor je: ${esc(stop(q.options[q.answer]))}`}</h3>
        <p>${rich(q.why)}</p>
        <div class="qz-actions"><button type="button" class="btn" data-next>${icon('next')}<span>${next}</span></button>${sourceLink(q)}</div></div>` : ''}
    </div>
    <aside class="qz-side" aria-label="Paneli">${rep(game.teams, (t) => `<section class="qz-team ${TEAMS[t].id} ${two && t === team ? 'on' : ''}"><h3>${two ? TEAMS[t].name : 'Vaš panel'} <span>${score(t)}</span></h3>${panel(t, right && t === team)}</section>`)}
      <div class="qz-quit"><button type="button" class="link" data-quit>Prekini kviz</button><div class="qz-sure" hidden><p>Osvojene pločice se brišu.</p><button type="button" class="btn" data-end>Prekini</button><button type="button" class="btn quiet" data-stay>Igraj dalje</button></div></div></aside>
  </div>`;
  root.querySelectorAll('[data-opt]').forEach((b) => b.addEventListener('click', () => answer(Number(b.dataset.opt))));
  root.querySelector('[data-next]')?.addEventListener('click', forward);
  const sure = root.querySelector('.qz-sure'), quit = root.querySelector('[data-quit]');
  const ask = (on) => { sure.hidden = !on; quit.hidden = on; (on ? sure.querySelector('[data-stay]') : quit).focus(); if (on) sure.scrollIntoView({ block: 'nearest' }); };
  quit.addEventListener('click', () => ask(true));
  root.querySelector('[data-stay]').addEventListener('click', () => ask(false));
  root.querySelector('[data-end]').addEventListener('click', toSetup);
}
function answer(o) {
  if (game.picks.length > game.at) return;
  game.picks.push(o);
  write(localStorage, SEEN, [...new Set([...read(localStorage, SEEN, []), game.list[game.at].key])]);
  save();
  draw('.qz-verdict');
  root.querySelector('.qz-actions').scrollIntoView({ block: 'nearest' });
}
function forward() { game.at++; save(); draw('h2'); }
function toSetup() { game = null; save(); draw('h1'); }

function drawEnd() {
  const two = game.teams === 2, a = score(0), b = two ? score(1) : 0, n = game.n;
  const lead = Math.abs(a - b);
  const title = !two ? (a === n ? 'Panel je ceo!' : `${tiles(a)} od ${n}`) : a === b ? 'Nerešeno!' : `${TEAMS[a > b ? 0 : 1].name} je složio veći panel!`;
  const text = !two ? (a === n ? 'Nijedna pločica ne nedostaje.' : a === 0 ? 'Panel je još prazan. Priče na zidu znaju sve odgovore.' : `Do celog panela ${plural(n - a, 'nedostaje', 'nedostaju', 'nedostaje')} još ${n - a}.`)
    : a === b ? (a === n ? 'Oba panela su cela.' : a === 0 ? 'Nijedan tim još nema pločicu.' : `Oba tima imaju po ${a} ${plural(a, 'pločicu', 'pločice', 'pločica')}. Jedna partija više rešava stvar.`) : `Razlika je ${tiles(lead)}.`;
  const missed = game.list.map((_, i) => i).filter((i) => !isRight(i));
  root.innerHTML = `<div class="qz qz-end ${two ? 'two' : 'one'}">
    <header><h1 tabindex="-1">${title}</h1><p>${text}</p></header>
    <div class="qz-panels">${rep(game.teams, (t) => `<section class="qz-team ${TEAMS[t].id} ${two && score(t) > score(1 - t) ? 'on' : ''}"><h2>${two ? TEAMS[t].name : 'Vaš panel'} <span>${score(t)}</span></h2>${panel(t)}</section>`)}</div>
    <div class="qz-actions"><button type="button" class="btn" data-again>${icon('again')}<span>Još jedna partija</span></button><button type="button" class="btn quiet" data-setup>${icon('quiz')}<span>Druga tema</span></button></div>
    ${missed.length ? `<section class="qz-missed"><h2>Pitanja koja su umakla</h2><ul>${missed.map((i) => { const q = question(i); return `<li><p>${rich(q.q)} <b>${esc(q.options[q.answer])}</b></p>${sourceLink(q, 'chip')}</li>`; }).join('')}</ul></section>` : ''}
  </div>`;
  root.querySelector('[data-again]').addEventListener('click', () => { start(); draw('h2'); });
  root.querySelector('[data-setup]').addEventListener('click', toSetup);
}

function draw(focus) {
  if (!game) drawSetup(); else if (game.at >= game.list.length) drawEnd(); else drawQuestion();
  if (!focus) return;
  scrollTo(0, 0);
  const el = root.querySelector(focus) || root.querySelector('h1');
  el.tabIndex = -1;
  el.focus({ preventScroll: true });
}
// A, B, C or 1, 2, 3 answers, right arrow goes on: enough for a keyboard or a TV remote
function onKey(e) {
  if (!game || game.at >= game.list.length || e.ctrlKey || e.metaKey || e.altKey) return;
  if (game.picks.length > game.at) { if (e.key === 'ArrowRight') forward(); return; }
  const k = LETTERS.includes(e.key.toUpperCase()) ? LETTERS.indexOf(e.key.toUpperCase()) : Number(e.key) - 1;
  root.querySelectorAll('[data-opt]')[k]?.click();
}

export function render(el) {
  root = el;
  restore();
  removeEventListener('keydown', onKey);
  addEventListener('keydown', onKey);
  draw();
}
export function leave() { removeEventListener('keydown', onKey); }
