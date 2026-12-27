// Drawing primitives. Everything returns an SVG string and is coloured only through classes
// (see "Art" in app.css), so the same drawing can be a bare outline or a glazed tile.
// Fills: k cobalt, t turquoise, r tomato, p pale, w white, m mid blue, l light turquoise, n none.
// "o" adds the outline, "ln" is a line without fill, thickness: s1 thin, s3 thick.
const f = (n) => Math.round(n * 100) / 100;
export const P = (d, c = 'ln', extra = '') => `<path class="${c}" d="${d}"${extra}/>`;
export const C = (x, y, r, c = 'w o') => `<circle class="${c}" cx="${f(x)}" cy="${f(y)}" r="${f(r)}"/>`;
export const E = (x, y, rx, ry, c = 'w o', rot = 0) => `<ellipse class="${c}" cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}"${rot ? ` transform="rotate(${rot} ${f(x)} ${f(y)})"` : ''}/>`;
export const R = (x, y, w, h, c = 'w o', rx = 0) => `<rect class="${c}" x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"${rx ? ` rx="${rx}"` : ''}/>`;
export const G = (inner, x = 0, y = 0, s = 1, rot = 0, flip = false) => `<g transform="translate(${f(x)} ${f(y)})${rot ? ` rotate(${f(rot)})` : ''}${s !== 1 || flip ? ` scale(${f(flip ? -s : s)} ${f(s)})` : ''}">${inner}</g>`;
export const T = (x, y, text, size, c = 'k', anchor = 'middle', font = 'yes') => `<text class="${c} ${font}" x="${f(x)}" y="${f(y)}" font-size="${size}" text-anchor="${anchor}">${text}</text>`;
export const rep = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
export const svg = (inner, w = 400, h = 400, cls = '', label = '') =>
  `<svg class="art ${cls}" viewBox="0 0 ${w} ${h}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${inner}</svg>`;

// Pointed (ogee) arch, bottom left at x,y
export const archPath = (x, y, w, h) => {
  const m = x + w / 2, sh = y - h * 0.62, top = y - h;
  return `M${f(x)} ${f(y)}V${f(sh)}C${f(x)} ${f(y - h * 0.84)} ${f(x + w * 0.3)} ${f(y - h * 0.88)} ${f(m)} ${f(top)}C${f(x + w * 0.7)} ${f(y - h * 0.88)} ${f(x + w)} ${f(y - h * 0.84)} ${f(x + w)} ${f(sh)}V${f(y)}Z`;
};
export const arch = (x, y, w, h, c = 'w o') => P(archPath(x, y, w, h), c);
export const roundArch = (x, y, w, h, c = 'w o') => P(`M${f(x)} ${f(y)}V${f(y - h + w / 2)}A${f(w / 2)} ${f(w / 2)} 0 0 1 ${f(x + w)} ${f(y - h + w / 2)}V${f(y)}Z`, c);

// ---------- Flora ----------
// Slim Istanbul tulip with dagger petals. Base at 0,0, about 60 high.
export const tulip = (x, y, s = 1, rot = 0, c = 'r') => G(
  P('M0 0C-20-4-25-24-17-40-14-47-13-54-15-62-4-54 0-44 0-32Z', `${c} o`) +
  P('M0 0C20-4 25-24 17-40 14-47 13-54 15-62 4-54 0-44 0-32Z', `${c} o`) +
  P('M0-2C-10-14-9-38 0-60 9-38 10-14 0-2Z', 'w o') + P('M0-10C-4-20-3-34 0-46 3-34 4-20 0-10Z', `${c}`), x, y, s, rot);
export const carnation = (x, y, s = 1, rot = 0, c = 'r') => G(
  P('M0-10L-27-33-22-37-23-44-15-44-13-51-6-47 0-54 6-47 13-51 15-44 23-44 22-37 27-33Z', `${c} o`) +
  P('M-15-36C-8-40 8-40 15-36M-9-27C-4-30 4-30 9-27', 'ln wl') + P('M-8-12C-6 2 6 2 8-12L4-16 0-12-4-16Z', 't o'), x, y, s, rot);
export const saz = (x, y, s = 1, rot = 0, flip = false, c = 't') => G(
  P('M0 0C-14-8-20-20-16-30L-22-32C-20-44-12-52-8-56L-12-60C-2-72 14-80 34-82 22-74 20-66 20-58L25-57C24-46 18-38 14-34L18-31C14-16 8-6 0 0Z', `${c} o`) +
  P('M0 0C-4-26 4-56 26-76', 'ln wl') + P('M-3-22C-6-24-9-28-10-32M0-36C-2-40-4-44-4-48M4-30C7-32 10-36 10-40M8-50C11-52 13-56 14-60', 'ln wl s1'), x, y, s, rot, flip);
export const rosette = (x, y, r, n = 8, a = 'k', b = 't', core = 'r') => {
  const petal = (len, wd, c, off) => rep(n, (i) => G(P(`M0 0C${f(-wd)} ${f(-len * 0.35)} ${f(-wd)} ${f(-len * 0.8)} 0 ${f(-len)}C${f(wd)} ${f(-len * 0.8)} ${f(wd)} ${f(-len * 0.35)} 0 0Z`, `${c} o`), 0, 0, 1, (360 / n) * (i + off)));
  return G(petal(r, r * 0.42, a, 0.5) + petal(r * 0.74, r * 0.32, b, 0) + C(0, 0, r * 0.24, `${core} o`), x, y);
};
export const bud = (x, y, s = 1, rot = 0, c = 'k') => G(P('M0 0C-9-6-8-18 0-28 8-18 9-6 0 0Z', `${c} o`), x, y, s, rot);
export const stem = (d) => P(d, 'ln stem');

// ---------- Architecture ----------
export const alem = (x, y, s = 1) => G(P('M0 0V-6', 'ln') + P('M-4-14A5 5 0 1 0 4-14 6 6 0 0 1-4-14Z', 'k'), x, y, s);
export const cross = (x, y, s = 1) => G(P('M0 0V-14M-5-9H5', 'ln'), x, y, s);
// Dome with base centre at x,y
export const dome = (x, y, r, { c = 't', ribs = 3, drum = 0, top = 'alem', flat = 0.86, ts = 1 } = {}) => {
  const h = r * flat;
  let o = '';
  if (drum) {
    o += R(x - r * 0.96, y - drum, r * 1.92, drum, 'w o');
    const n = Math.max(3, Math.round(r / 5));
    o += rep(n, (i) => { const w = (r * 1.92) / n; return roundArch(x - r * 0.96 + w * i + w * 0.28, y - drum * 0.12, w * 0.44, drum * 0.74, 'k'); });
  }
  const b = y - drum;
  o += P(`M${f(x - r)} ${f(b)}C${f(x - r)} ${f(b - h * 0.75)} ${f(x - r * 0.45)} ${f(b - h)} ${f(x)} ${f(b - h)}C${f(x + r * 0.45)} ${f(b - h)} ${f(x + r)} ${f(b - h * 0.75)} ${f(x + r)} ${f(b)}Z`, `${c} o`);
  for (let i = 1; i <= ribs; i++) { const q = (i / (ribs + 1)) * 2 - 1; o += P(`M${f(x + q * r)} ${f(b)}Q${f(x + q * r * 0.95)} ${f(b - h * 0.72)} ${f(x)} ${f(b - h)}`, 'ln wl s1'); }
  if (top === 'alem') o += alem(x, b - h, ts); else if (top === 'cross') o += cross(x, b - h, ts);
  return o;
};
export const halfDome = (x, y, r, side, c = 'l') => P(side < 0 ? `M${f(x)} ${f(y)}H${f(x - r)}C${f(x - r)} ${f(y - r * 0.6)} ${f(x - r * 0.5)} ${f(y - r * 0.8)} ${f(x)} ${f(y - r * 0.8)}Z` : `M${f(x)} ${f(y)}H${f(x + r)}C${f(x + r)} ${f(y - r * 0.6)} ${f(x + r * 0.5)} ${f(y - r * 0.8)} ${f(x)} ${f(y - r * 0.8)}Z`, `${c} o`);
export const minaret = (x, y, h, { balconies = 1, w = 6, c = 'w' } = {}) => {
  let o = R(x - w / 2, y - h, w, h, `${c} o`);
  for (let i = 1; i <= balconies; i++) o += P(`M${f(x - w * 0.5)} ${f(y - h * (0.98 - i * 0.2))}L${f(x - w)} ${f(y - h * (1.03 - i * 0.2))}H${f(x + w)}L${f(x + w * 0.5)} ${f(y - h * (0.98 - i * 0.2))}Z`, 't o');
  o += P(`M${f(x - w * 0.7)} ${f(y - h)}L${f(x)} ${f(y - h - w * 3)}L${f(x + w * 0.7)} ${f(y - h)}Z`, 'k o');
  return o + alem(x, y - h - w * 3, 0.6);
};
export const windows = (x, y, n, w, h, gap, c = 'k') => rep(n, (i) => roundArch(x + i * (w + gap), y, w, h, c));
export const crenels = (x, y, w, h, n, c = 'w o') => P(`M${f(x)} ${f(y)}V${f(y - h)}${rep(n, (i) => { const u = w / (n * 2 - 1); return `${i ? `h${f(u)}` : ''}v${f(-u)}h${f(u)}v${f(u)}`; })}V${f(y)}Z`, c);
export const bricks = (x, y, w, h) => { let d = ''; for (let i = 1; i < h / 9; i++) d += `M${f(x)} ${f(y - i * 9)}h${f(w)}`; return P(d, 'ln s1 fade'); };
export const cypress = (x, y, h = 40, c = 't') => P(`M${f(x)} ${f(y)}C${f(x - h * 0.2)} ${f(y - h * 0.1)} ${f(x - h * 0.18)} ${f(y - h * 0.5)} ${f(x)} ${f(y - h)}C${f(x + h * 0.18)} ${f(y - h * 0.5)} ${f(x + h * 0.2)} ${f(y - h * 0.1)} ${f(x)} ${f(y)}Z`, `${c} o`) + P(`M${f(x)} ${f(y + 3)}V${f(y - h * 0.6)}`, 'ln s1 wl');
export const house = (x, y, w, h, c = 'w', roof = 'r') => R(x, y - h, w, h, `${c} o`) + P(`M${f(x - 3)} ${f(y - h)}L${f(x + w / 2)} ${f(y - h - w * 0.4)}L${f(x + w + 3)} ${f(y - h)}Z`, `${roof} o`) + R(x + w * 0.2, y - h * 0.7, w * 0.2, h * 0.3, 'k') + R(x + w * 0.6, y - h * 0.7, w * 0.2, h * 0.3, 'k');

// ---------- Water, sky, ships ----------
export const waves = (y, w = 400, rows = 3, gap = 14, c = 'ln wave') => rep(rows, (r) => { const s = 26, o = r % 2 ? -13 : 0; let d = `M${o} ${f(y + r * gap)}`; for (let i = 0; i < Math.floor(w / s); i++) d += `q${s / 4}-6 ${s / 2} 0t${s / 2} 0`; return P(d, c); });
export const sea = (y, w = 400, h = 400) => R(-w, y, w * 3, h - y + 400, 'p') + G(waves(y + 14, w * 3, Math.floor((h - y) / 22), 22), -w, 0);
export const sun = (x, y, r = 22) => rep(12, (i) => G(P(`M0 ${-r - 4}L-4 ${-r - 14}H4Z`, 'k'), x, y, 1, i * 30)) + C(x, y, r, 'w o');
export const crescent = (x, y, s = 1, c = 'k') => G(P('M13.8-14.5A20 20 0 1 0 13.8 14.5 16 16 0 1 1 13.8-14.5Z', c), x, y, s);
export const star = (x, y, r, c = 'k', n = 5) => { let d = ''; for (let i = 0; i < n * 2; i++) { const q = (Math.PI * i) / n - Math.PI / 2, k = i % 2 ? r * 0.42 : r; d += `${i ? 'L' : 'M'}${f(x + Math.cos(q) * k)} ${f(y + Math.sin(q) * k)}`; } return P(`${d}Z`, c); };
export const galley = (x, y, s = 1, { sail = 'w', emblem = '', flip = false } = {}) => G(
  P('M0-14V-84', 'ln s3') + P('M4-80C40-72 44-40 34-24 24-30 12-32 4-30Z', `${sail} o`) + emblem +
  P('M-58-18C-40-10 40-10 62-26 58-4 44 6 30 8H-34C-48 6-56-6-58-18Z', 'k o') + rep(6, (i) => P(`M${-30 + i * 12}-4L${-40 + i * 12} 16`, 'ln')) + P('M-50-12C-30-4 34-4 54-16', 'ln wl'), x, y, s, 0, flip);
export const ferry = (x, y, s = 1) => G(P('M-70-10H72L60 10H-58Z', 'k o') + R(-50, -26, 96, 16, 'w o') + windows(-45, -13, 8, 6, 9, 5.5, 'm') + R(-34, -40, 60, 14, 'w o') + windows(-29, -29, 5, 6, 8, 5, 'm') + P('M-6-40V-62H10V-40Z', 'r o') + P('M-6-54H10', 'ln wl') + P('M14-64C24-72 20-80 32-86 44-90 46-98 56-100', 'ln s1'), x, y, s);
export const gull = (x, y, s = 1) => G(P('M-12-4C-8-10-3-8 0 0 3-8 8-10 12-4', 'ln'), x, y, s);

// ---------- Figures, in the flat manner of a miniature ----------
// hat: turban, bigturban, crown, veil, fez, helmet, janissary, hood, bare, wreath
export const head = (hat = 'turban', { beard = 0, c = 'k' } = {}) => {
  let o = '';
  if (hat === 'veil') o += P('M-17 26C-22-2-18-26 0-28 18-26 22-2 17 26Z', `${c} o`);
  if (hat === 'hood') o += P('M-15 20C-20-4-14-24 0-26 14-24 20-4 15 20Z', `${c} o`);
  if (beard >= 2) o += P('M-10 2C-12 18-6 30 0 32 6 30 12 18 10 2Z', 'm o');
  o += E(0, 0, 10, 12.5, 'w o');
  if (beard === 1) o += P('M-10 2C-9 14-4 17 0 17 4 17 9 14 10 2 6 7-6 7-10 2Z', 'm o');
  if (beard) o += P('M-6 6C-3 3 3 3 6 6', 'ln');
  o += P('M-6-3h4M2-3h4', 'ln') + P('M0-1V3', 'ln s1') + (beard ? '' : P('M-3 7Q0 9 3 7', 'ln rl'));
  if (hat === 'turban') o += P('M-15-8C-18-20-8-27 0-27 8-27 18-20 15-8 6-4-6-4-15-8Z', 'w o') + P('M-13-11C-4-20 6-24 12-20M-9-7C2-12 10-16 15-14', 'ln s1') + P('M-4-27C-3-34 3-34 4-27Z', 'r o');
  if (hat === 'bigturban') o += P('M-20-10C-26-28-12-40 0-40 12-40 26-28 20-10 8-4-8-4-20-10Z', 'w o') + P('M-19-14C-6-28 8-36 16-32M-14-8C0-18 14-24 21-20', 'ln s1') + P('M-5-40C-4-48 4-48 5-40Z', 'r o') + P('M7-38C10-50 16-54 20-54 16-48 14-42 12-36', 'k');
  if (hat === 'crown') o += P('M-12-7L-14-24-6-17 0-28 6-17 14-24 12-7Z', 't o') + C(0, -13, 2.2, 'r') + P('M-12-4V10M12-4V10', 'ln') + C(-12, 12, 2, 'r') + C(12, 12, 2, 'r');
  if (hat === 'veil') o += P('M-11-7C-10-20 10-20 11-7 4-12-4-12-11-7Z', 't o') + C(0, -13, 2.4, 'r');
  if (hat === 'fez') o += P('M-10-7L-8-25H8L10-7C4-10-4-10-10-7Z', 'r o') + P('M0-25C8-26 12-20 13-10', 'ln');
  if (hat === 'helmet') o += P('M-12-5C-13-20-6-26 0-32 6-26 13-20 12-5 4-9-4-9-12-5Z', 'm o') + P('M0-32V-7', 'ln s1');
  if (hat === 'janissary') o += P('M-11-7L-9-34C-2-40 10-38 16-26 18-14 20-4 18 6 12 0 11-6 11-12Z', 'w o') + R(-11, -13, 22, 6, 'r o');
  if (hat === 'hood') o += P('M-11-4C-10-18 10-18 11-4 4-10-4-10-11-4Z', 'w o');
  if (hat === 'wreath') o += P('M-11-5C-12-16-6-18 0-18 6-18 12-16 11-5 4-11-4-11-11-5Z', 'm o') + rep(5, (i) => E(-9 + i * 4.5, -10 - (i % 2) * 3, 2, 3.6, 't o'));
  if (hat === 'bare') o += P('M-10-3C-12-16-4-19 2-17 10-16 11-8 10-3 6-9-4-10-10-3Z', 'm o');
  return o;
};
// Full figure, feet at x,y, about 100 high
export const figure = (x, y, s = 1, { hat = 'turban', beard = 0, robe = 'k', trim = 't', hold = '', c = 'k', flip = false, halo = false } = {}) => G(
  (halo ? C(0, -82, 21, 'l o') : '') +
  P('M-12-66C-24-60-26-30-28 0H28C26-30 24-60 12-66Z', `${robe} o`) + P('M-4-66L-7 0H7L4-66Z', `${trim} o`) +
  P('M-14-62C-26-50-26-38-16-32L2-36 0-42-12-44Z', `${robe} o`) + P('M14-62C26-50 26-38 16-32L-2-36 0-42 12-44Z', `${robe} o`) +
  G(head(hat, { beard, c }), 0, -80) + hold, x, y, s, 0, flip);
// Bust in a pointed arch, used for every person. Box 100 x 120, origin top left.
export const portrait = (p = {}) => {
  const { hat = 'turban', beard = 0, robe = 'k', trim = 't', bg = 'p', c = 'k', halo = false } = p;
  return P(archPath(4, 118, 92, 114), `${bg} o`) + (halo ? C(50, 58, 29, 'l o') : '') +
    P('M10 118C12 96 26 88 40 86H60C74 88 88 96 90 118Z', `${robe} o`) + P('M42 85L50 104 58 85 64 118H36Z', `${trim} o`) + C(50, 108, 2, 'w') +
    G(head(hat, { beard, c }), 50, 64, 1.45);
};

// ---------- Cats ----------
export const cat = (x, y, s = 1, { pose = 'sit', c = 'w', eye = 't', flip = false } = {}) => {
  const face = P('M-13-6L-14-22-5-15H5L14-22 13-6C14 6 6 11 0 11-6 11-14 6-13-6Z', `${c} o`) + E(-5.5, -3, 2.6, 3.4, `${eye} o`) + E(5.5, -3, 2.6, 3.4, `${eye} o`) + P('M-2 3H2L0 5.5Z', 'r') + P('M0 5.5Q-3 9-5 7M0 5.5Q3 9 5 7M-9 3L-20 1M-9 5L-19 7M9 3L20 1M9 5L19 7', 'ln s1');
  const stripes = c === 'w' ? '' : P('M-4-15L-3-10M0-15V-9M4-15L3-10', 'ln s1');
  let b;
  if (pose === 'sit') b = P('M20 0C44 2 46-26 34-32', 'ln tail') + P('M-18 0C-22-30-12-50 0-52 14-50 26-28 22 0Z', `${c} o`) + P('M-6 0V-18M6 0V-18', 'ln') + G(face + stripes, 0, -58);
  if (pose === 'lie') b = P('M44-6C62-4 66-20 56-26', 'ln tail') + P('M-38 0C-44-22-20-30 6-28 34-28 50-16 46 0Z', `${c} o`) + P('M-34 0H-10', 'ln') + G(face + stripes, -34, -24);
  if (pose === 'walk') b = P('M36-34C50-40 48-58 58-62', 'ln tail') + P('M-28 0V-20C-34-40-10-42 12-40 36-42 42-30 38 0H30L28-16H-12L-18 0Z', `${c} o`) + G(face + stripes, -34, -42);
  return G(b, x, y, s, 0, flip);
};
