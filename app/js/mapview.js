// The illustrated map: drawing, pan, pinch, landmarks that make room for each other, years and route lines.
// Used by the map screen and by the walks.
import { db, esc } from './store.js';
import { P, C, R, G, T, rep, waves, cypress, tulip, carnation, saz, rosette, galley, ferry, gull } from './art/svg.js';
import { placeArt } from './art/places.js';
import { icon } from './icons.js';
import { reducedMotion } from './ui.js';

export const NOW = new Date().getFullYear();
export const lookAt = (p, year) => ({ art: p.art, name: p.name, label: p.label || p.name, ...(p.looks || []).find((l) => year < l.until) });
export const exists = (p, year) => p.built <= year && !(p.ended && year > p.ended);

// Ornament on empty land and water: [drawing, x, y, scale]
const FLORA = [
  ['c', -40, 1010, 1], ['c', -62, 1024, .8], ['t', -58, 900, 1], ['c', 30, 660, 1], ['c', 48, 672, .8], ['k', -20, 560, 1.1], ['t', 330, 700, 1], ['c', 440, 700, 1], ['c', 458, 712, .75], ['k', 520, 600, 1.1], ['t', 640, 700, .9],
  ['c', 300, 560, 1.1], ['c', 322, 572, .8], ['t', 180, 480, 1.1], ['k', 420, 430, 1.2], ['c', 590, 440, 1.1], ['c', 610, 452, .8], ['t', 60, 340, 1.1], ['k', 640, 120, 1.1],
  ['c', 230, 300, 1.2], ['c', 256, 312, 1], ['c', 350, 306, 1.1], ['c', 374, 296, .9], ['c', 206, 250, 1], ['c', 400, 250, 1.1], ['c', 424, 262, .8], ['c', 176, 200, 1.1], ['c', 440, 190, 1], ['c', 330, 120, 1.1], ['c', 306, 132, .8], ['c', 236, 138, 1],
  ['c', 860, 720, 1], ['c', 880, 732, .8], ['t', 960, 640, 1.1], ['k', 900, 880, 1.1], ['t', 790, 960, 1], ['c', 930, 1010, 1.1], ['c', 950, 1022, .8], ['k', 1010, 1180, 1.2], ['t', 860, 1220, 1], ['c', 1000, 420, 1.1], ['k', 950, 260, 1.1], ['t', 1080, 160, 1.2],
];
const WAVES = [[560, 1110, 3], [470, 1370, 5], [120, 1385, 4], [600, 1270, 3], [820, 440, 1], [700, 330, 2], [860, 170, 2], [250, 1440, 5], [620, 1420, 4], [-60, 1400, 3], [430, 895, 2], [655, 1090, 1]];
const flora = ([k, x, y, s]) => G(k === 'c' ? cypress(0, 0, 34) : k === 't' ? tulip(0, 0, 0.5) : carnation(0, 0, 0.62, 0), x, y, s);

function base() {
  const m = db.map;
  const land = m.land.map((d) => P(d, '')).join('');
  return `<g class="shore">${land}</g><g class="land">${land}</g>` +
    `<g class="flora">${FLORA.map(flora).join('')}</g>` +
    WAVES.map(([x, y, n]) => G(waves(0, n * 26, 2, 11), x, y)).join('') +
    `<g class="walls" data-from="413">${P(m.walls, 'wall-a')}${P(m.walls, 'wall-b')}</g>` +
    m.bridges.map((b) => `<g data-from="${b.from}">${P(b.d, 'bridge-a')}${P(b.d, 'bridge-b')}</g>`).join('') +
    G(rosette(0, 0, 34, 8, 'k', 't', 'r'), 150, 1345) +
    `<g class="ships" data-until="1850">${G(galley(0, 0, 0.42), 600, 1200)}</g><g class="ships" data-from="1850">${G(ferry(0, 0, 0.42), 606, 1190)}</g>` +
    m.labels.map((l) => `<text class="water" transform="translate(${l.p.join(' ')}) rotate(${l.rot})" text-anchor="middle">${esc(l.t)}</text>`).join('');
}
// a soft line through all points
const curve = (pts) => pts.slice(1).reduce((d, p, i) => {
  const a = pts[i - 1] || pts[i], b = pts[i], c = pts[i + 2] || p, k = 0.16;
  return `${d}C${b[0] + (p[0] - a[0]) * k} ${b[1] + (p[1] - a[1]) * k} ${p[0] - (c[0] - b[0]) * k} ${p[1] - (c[1] - b[1]) * k} ${p[0]} ${p[1]}`;
}, `M${pts[0]}`);

export function createMap(el, { onPick, label = 'Mapa Istanbula', pins = [] }) {
  const places = db.places;
  const at = new Map(places.map((p) => [p.id, p]));
  const [vx, vy, vw, vh] = db.map.view;
  const st = { x: 0, y: 0, k: 1, year: NOW, sel: null, only: null, route: null, step: 0, pad: { t: 0, r: 0, b: 0, l: 0 } };
  el.classList.add('map');
  el.innerHTML = `<svg class="map-svg" role="group" aria-label="${esc(label)}"><g class="world">${base()}<g class="way"></g></g><g class="marks">${places.map((p) => `<g class="mark" data-id="${p.id}" tabindex="0" role="button"><g class="pic"></g><path class="dot" d="M0-9L9 0 0 9-9 0Z"/><text text-anchor="middle"></text></g>`).join('')}</g><g class="nums"></g><g class="pins">${pins.map((p) => `<g class="pin"><circle r="7"/><text text-anchor="middle">${esc(p.label)}</text></g>`).join('')}</g></svg>
    <div class="zoom"><button type="button" class="ib" data-z="1.6" aria-label="Uveličaj" title="Uveličaj">${icon('plus')}</button><button type="button" class="ib" data-z=".625" aria-label="Umanji" title="Umanji">${icon('minus')}</button></div>`;
  const svg = el.querySelector('svg'), world = svg.querySelector('.world'), way = svg.querySelector('.way'), nums = svg.querySelector('.nums');
  const marks = new Map([...svg.querySelectorAll('.mark')].map((g) => [g.dataset.id, { g, pic: g.querySelector('.pic'), text: g.querySelector('text'), dot: g.querySelector('.dot'), art: '' }]));
  const pinMarks = [...svg.querySelectorAll('.pin')];
  let W = 1, H = 1, raf = 0, anim = 0, dead = false;

  const minK = () => Math.min((W - 0) / vw, H / vh) * 0.98;
  const clamp = () => {
    st.k = Math.min(Math.max(st.k, minK()), 7);
    const p = st.pad, x0 = p.l + 40, x1 = W - p.r - 40, y0 = p.t + 40, y1 = H - p.b - 40;
    st.x = Math.min(Math.max(st.x, x0 - (vx + vw) * st.k), x1 - vx * st.k);
    st.y = Math.min(Math.max(st.y, y0 - (vy + vh) * st.k), y1 - vy * st.k);
  };
  const iconScale = () => { const b = Math.min(W, H) < 520 ? 0.5 : W > 1700 ? 1 : 0.68; return b * Math.min(1.5, Math.max(1, (st.k / 1.1) ** 0.4)); };
  const paint = () => { raf = 0; if (!dead) draw(); };
  const redraw = () => { raf ||= requestAnimationFrame(paint); };

  function draw() {
    world.setAttribute('transform', `translate(${st.x} ${st.y}) scale(${st.k})`);
    const s = iconScale(), fs = W > 1700 ? 24 : 17, taken = [], icons = [];
    // pins are red dots of today: always visible, never tapped, and landmarks make room for them
    pins.forEach((p, i) => {
      const g = pinMarks[i], X = p.x * st.k + st.x, Y = p.y * st.k + st.y, w = p.label.length * fs * 0.36;
      g.classList.toggle('gone', st.year < NOW);
      if (st.year < NOW) return;
      g.setAttribute('transform', `translate(${X.toFixed(1)} ${Y.toFixed(1)})`);
      g.querySelector('text').setAttribute('y', fs + 6);
      taken.push([X - w, Y - 9, X + w, Y + fs + 10]);
    });
    const stops = st.route ? st.route.stops.map((x) => x.place) : [];
    const rank = (p) => (p.id === st.sel ? 0 : st.only?.has(p.id) ? 1 : stops.includes(p.id) ? 1 : 1 + p.tier);
    for (const p of [...places].sort((a, b) => rank(a) - rank(b) || a.y - b.y)) {
      const m = marks.get(p.id), on = p.id === st.sel, stop = stops.includes(p.id);
      const there = exists(p, st.year) || stop;
      m.g.classList.toggle('gone', !there);
      if (!there) { m.g.setAttribute('tabindex', '-1'); continue; }
      const look = lookAt(p, st.route ? NOW : st.year);
      if (m.art !== look.art + look.label) { m.art = look.art + look.label; m.pic.innerHTML = placeArt(look.art); m.text.textContent = look.label; m.g.setAttribute('aria-label', look.name); }
      const X = p.x * st.k + st.x, Y = p.y * st.k + st.y, sc = on ? s * 1.35 : s;
      const tw = Math.max(108 * sc, look.label.length * fs * 0.5 + 8), box = [X - tw / 2, Y - 92 * sc, X + tw / 2, Y + fs + 5];
      const dim = st.only ? !st.only.has(p.id) : st.route ? !stop : false;
      const free = !taken.some((b) => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1]);
      const full = on || (free && !dim);
      // a landmark hidden behind a bigger one comes back when the map is zoomed in
      if (!full && icons.some((b) => X > b[0] - 4 && X < b[2] + 4 && Y > b[1] - 4 && Y < b[3] + 4)) { m.g.classList.add('gone'); m.g.setAttribute('tabindex', '-1'); continue; }
      if (full) icons.push(box);
      if (full) taken.push(box); else if (!dim) taken.push([X - 6, Y - 6, X + 6, Y + 6]);
      m.box = full ? box : [X - 16, Y - 16, X + 16, Y + 16];
      m.xy = [X, Y];
      m.g.setAttribute('transform', `translate(${X.toFixed(1)} ${Y.toFixed(1)})`);
      m.g.setAttribute('tabindex', '0');
      m.g.classList.toggle('small', !full); m.g.classList.toggle('on', on); m.g.classList.toggle('dim', dim);
      m.pic.setAttribute('transform', `scale(${sc.toFixed(3)})`);
      m.text.setAttribute('y', fs + 1);
    }
    if (st.route) {
      nums.innerHTML = st.route.stops.map((x, i) => { const p = at.get(x.place), X = p.x * st.k + st.x, Y = p.y * st.k + st.y, on = i === st.step, q = (W > 1700 ? 26 : 17) * (on ? 1.2 : 1); return `<g class="num ${on ? 'on' : i < st.step ? 'done' : ''}" data-step="${i}" transform="translate(${X} ${Y + fs + 12 + q})">${P(`M0 ${-q}L${q} 0 0 ${q}${-q} 0Z`, '')}${T(0, q * 0.36, i + 1, q * 1.05, '', 'middle', 'yes')}</g>`; }).join('');
    }
  }
  // ---- view changes ----
  const stop = () => { cancelAnimationFrame(anim); anim = 0; };
  function glide(to, ms = 650) {
    stop();
    const from = { x: st.x, y: st.y, k: st.k };
    Object.assign(st, to); clamp();
    const end = { x: st.x, y: st.y, k: st.k };
    if (reducedMotion() || !ms) { redraw(); return; }
    // move the point in the middle, zoom logarithmically
    const cx = (W + st.pad.l - st.pad.r) / 2, cy = (H + st.pad.t - st.pad.b) / 2;
    const w0 = [(cx - from.x) / from.k, (cy - from.y) / from.k], w1 = [(cx - end.x) / end.k, (cy - end.y) / end.k], t0 = performance.now();
    Object.assign(st, from);
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / ms), e = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      st.k = from.k * (end.k / from.k) ** e;
      st.x = cx - (w0[0] + (w1[0] - w0[0]) * e) * st.k; st.y = cy - (w0[1] + (w1[1] - w0[1]) * e) * st.k;
      if (dead) return;
      draw(); if (t < 1) anim = requestAnimationFrame(tick);
    };
    anim = requestAnimationFrame(tick);
  }
  const viewFor = (box, maxK = 3) => {
    const p = st.pad, w = W - p.l - p.r, h = H - p.t - p.b;
    const k = Math.min(maxK, Math.max(minK(), Math.min(w / (box[2] - box[0]), h / (box[3] - box[1]))));
    return { k, x: p.l + w / 2 - ((box[0] + box[2]) / 2) * k, y: p.t + h / 2 - ((box[1] + box[3]) / 2) * k };
  };
  const fit = (ids, ms, margin = 90) => {
    const ps = ids.map((id) => at.get(id)).filter(Boolean); if (!ps.length) return;
    const xs = ps.map((p) => p.x), ys = ps.map((p) => p.y);
    glide(viewFor([Math.min(...xs) - margin, Math.min(...ys) - margin * 1.2, Math.max(...xs) + margin, Math.max(...ys) + margin * (st.route ? 1.1 : 0.7)]), ms);
  };
  const zoomAt = (f, X, Y, ms = 0) => { const k = Math.min(Math.max(st.k * f, minK()), 7), q = k / st.k; glide({ k, x: X - (X - st.x) * q, y: Y - (Y - st.y) * q }, ms); };
  const zoomMid = (f, ms = 260) => zoomAt(f, (W + st.pad.l - st.pad.r) / 2, (H + st.pad.t - st.pad.b) / 2, ms);

  // ---- hands ----
  const fingers = new Map(); let moved = 0, pinch = null, lastTap = 0;
  const pos = (e) => { const r = svg.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  svg.addEventListener('pointerdown', (e) => { stop(); if (!fingers.size) moved = 0; fingers.set(e.pointerId, pos(e)); try { svg.setPointerCapture(e.pointerId); } catch { /* synthetic event */ } pinch = null; });
  svg.addEventListener('pointermove', (e) => {
    const old = fingers.get(e.pointerId); if (!old) return;
    const now = pos(e); fingers.set(e.pointerId, now);
    if (fingers.size === 1) { const dx = now[0] - old[0], dy = now[1] - old[1]; moved += Math.abs(dx) + Math.abs(dy); st.x += dx; st.y += dy; clamp(); redraw(); return; }
    const [a, b] = [...fingers.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    moved = 99;
    if (pinch) { const k = Math.min(Math.max(st.k * (d / pinch.d), minK()), 7), q = k / st.k; st.x = mid[0] - (pinch.mid[0] - st.x) * q; st.y = mid[1] - (pinch.mid[1] - st.y) * q; st.k = k; clamp(); redraw(); }
    pinch = { d, mid };
  });
  const up = (e) => {
    const p = fingers.get(e.pointerId); fingers.delete(e.pointerId); pinch = null;
    if (!p || e.type === 'pointercancel' || moved > 10 || fingers.size) return;
    const n = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-step]');
    if (n) { onPick?.(null, Number(n.dataset.step)); return; }
    let best = null;
    for (const [id, m] of marks) {
      if (!m.box || m.g.classList.contains('gone') || m.g.classList.contains('dim')) continue;
      const small = m.g.classList.contains('small'), b = m.box, inn = p[0] >= b[0] && p[0] <= b[2] && p[1] >= b[1] && p[1] <= b[3];
      const cy = small ? m.xy[1] : (b[1] + b[3]) / 2, d = Math.hypot(p[0] - m.xy[0], p[1] - cy) - (inn ? (small ? 60 : 30) : 0);
      if ((inn || (small && d < 24)) && (!best || d < best.d)) best = { id, d };
    }
    if (best) { onPick?.(best.id); return; }
    const t = performance.now();
    if (t - lastTap < 320) zoomAt(1.8, p[0], p[1], 260); else onPick?.(null);
    lastTap = t;
  };
  svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
  svg.addEventListener('wheel', (e) => { e.preventDefault(); stop(); const [X, Y] = pos(e); zoomAt(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0016)), X, Y); }, { passive: false });
  svg.addEventListener('keydown', (e) => {
    const g = e.target.closest('.mark');
    if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); onPick?.(g.dataset.id); return; }
    const d = { ArrowLeft: [80, 0], ArrowRight: [-80, 0], ArrowUp: [0, 80], ArrowDown: [0, -80] }[e.key];
    if (d) { e.preventDefault(); glide({ x: st.x + d[0], y: st.y + d[1] }, 160); }
    if (e.key === '+' || e.key === '=') zoomMid(1.4); if (e.key === '-') zoomMid(1 / 1.4);
  });
  el.querySelectorAll('[data-z]').forEach((b) => b.addEventListener('click', () => zoomMid(Number(b.dataset.z))));
  const size = () => { const r = svg.getBoundingClientRect(); if (r.width) { W = r.width; H = r.height; } };
  const ro = new ResizeObserver(() => { const [w, h] = [W, H]; size(); st.x += (W - w) / 2; st.y += (H - h) / 2; clamp(); redraw(); });
  size(); ro.observe(svg);

  return {
    state: st, fit, zoomMid,
    home: (ms) => glide(viewFor(W < 640 ? [-105, 480, 740, 1290] : [-60, 690, 800, 1290], 3), ms),
    setPad(p) { Object.assign(st.pad, p); },
    setYear(y) {
      st.year = y;
      svg.querySelectorAll('[data-from]').forEach((g) => g.classList.toggle('gone', Number(g.dataset.from) > y));
      svg.querySelectorAll('[data-until]').forEach((g) => g.classList.toggle('gone', Number(g.dataset.until) <= y));
      redraw();
    },
    select(id, ms) {
      st.sel = id;
      const p = at.get(id);
      if (p) { const k = Math.max(st.k, Math.min(2.2, Math.max(1.5, minK() * 2.4))); glide({ k, x: st.pad.l + (W - st.pad.l - st.pad.r) / 2 - p.x * k, y: st.pad.t + (H - st.pad.t - st.pad.b) / 2 + 40 - p.y * k }, ms); } else redraw();
    },
    only(ids) { st.only = ids ? new Set(ids) : null; redraw(); },
    route(r, step = 0) {
      st.route = r; st.step = step;
      if (!r) { way.innerHTML = ''; nums.innerHTML = ''; redraw(); return; }
      const legs = r.stops.map((s, i) => { const p = at.get(s.place), q = [p.x, p.y]; return i ? [...(s.via || []), q] : [q]; });
      const all = legs.flat(), upto = legs.slice(0, step + 1).flat();
      way.innerHTML = P(curve(all), 'way-bed') + P(curve(all), 'way-all') + (upto.length > 1 ? P(curve(all), 'way-done') : '');
      const done = way.querySelector('.way-done');
      if (done) { // length up to the current stop, measured on the same curve
        const total = done.getTotalLength(), p = all[upto.length - 1]; let best = 0, bd = 1e9;
        for (let i = 0; i <= 240; i++) { const q = done.getPointAtLength((total * i) / 240), d = Math.hypot(q.x - p[0], q.y - p[1]); if (d < bd - 0.01) { bd = d; best = (total * i) / 240; } }
        done.setAttribute('stroke-dasharray', `${best} ${total + 10}`);
      }
      redraw();
    },
    focusMark(id) { marks.get(id)?.g.focus({ preventScroll: true }); },
    destroy() { dead = true; stop(); ro.disconnect(); },
  };
}
