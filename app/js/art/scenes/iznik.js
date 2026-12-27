// Iznik tiles and tulips. Every scene is 400 x 400 on pale sky.
import { P, C, E, R, G, T, rep, tulip, carnation, saz, rosette, bud, stem, figure, dome, arch, archPath, cypress, alem, bricks, star, placeArt, ground, part, label, flame, head } from '../kit.js';

// The painter's outline of any drawing: every fill becomes white clay, every line thin
const sketch = (s) => s.replace(/class="[ktrpml] o"/g, 'class="w o"').replace(/class="[ktrml]"/g, 'class="w o"').replace(/class="ln[^"]*"/g, 'class="ln s1"');
// The colour of a drawing without its lines
const flat = (s) => s.replace(/class="([ktrpwml]) o"/g, 'class="$1"').replace(/<path class="ln(?! stem)[^>]*>/g, '');
const clipped = (id, shape, inner) => `<clipPath id="${id}">${shape}</clipPath><g clip-path="url(#${id})">${inner}</g>`;

// ---------- Flowers that the kit does not have ----------
const rose = (x, y, s = 1, c = 'm') => G(
  rep(5, (i) => G(P('M0 0C-20-6-20-30 0-32 20-30 20-6 0 0Z', `${c} o`), 0, 0, 1, i * 72 + 36)) +
  rep(5, (i) => G(P('M0 0C-14-4-14-20 0-22 14-20 14-4 0 0Z', 'w o'), 0, 0, 1, i * 72)) + C(0, 0, 7, 'k o') + rep(5, (i) => G(C(0, -4, 1.3, 'w'), 0, 0, 1, i * 72)), x, y, s);
const bell = (x, y, rot, c = 'k', s = 1) => G(P('M0 0C-6-3-7-10-6-14L-11-20-4-18 0-23 4-18 11-20 6-14C7-10 6-3 0 0Z', `${c} o`), x, y, s, rot);
const hyacinth = (x, y, s = 1, c = 'k') => G(stem('M0 60V-34') + rep(5, (i) => bell(-1, 24 - i * 14, -72 + i * 5, c, 1.05 - i * 0.08) + bell(1, 24 - i * 14, 72 - i * 5, c, 1.05 - i * 0.08)) + rep(4, (i) => bell(0, 20 - i * 14, i % 2 ? 16 : -16, i % 2 ? 'm' : c, 0.9 - i * 0.06)) + bell(0, -32, 0, c, 0.85), x, y, s);

// ---------- One tile, 300 x 300 around 0,0 ----------
const MEDALLION = 'M0-128C22-98 92-84 92 0 92 84 22 98 0 128-22 98-92 84-92 0-92-84-22-98 0-128Z';
const tileFace = () => R(-150, -150, 300, 300, 'w') + clipped('iz-face', '<rect x="-150" y="-150" width="300" height="300"/>',
  [[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([a, b]) => `<g transform="scale(${a} ${b})">${stem('M150 30C126 46 118 66 88 92M88 92C76 104 54 116 30 140')}${saz(150, -14, 1.02, -138, false)}${G(carnation(0, 0, 0.8, 0, 'm'), 74, 104, 1, 146)}${bud(34, 138, 0.8, -60, 'k')}</g>`).join('') +
  [[-150, -150], [150, -150], [-150, 150], [150, 150]].map(([x, y]) => rosette(x, y, 62, 12, 'k', 't', 'w')).join('')) +
  P(MEDALLION, 'k o') + `<g transform="scale(.9)">${P(MEDALLION, 'ln wl s1')}</g>` +
  P('M0 98C-2 60 0 30 0 14M0 94C-26 76-46 54-50 26M0 94C26 76 46 54 50 26', 'ln wl') +
  saz(-5, 96, 0.72, -52, true, 't') + saz(5, 96, 0.72, 52, false, 't') + carnation(-46, 38, 0.95, -16, 'l') + carnation(46, 38, 0.95, 16, 'l') +
  G(tulip(0, 0, 1.75), 0, 22) + P('M0 94L-9 105 0 115 9 105Z', 'w o');
const pot = (x, c) => P(`M${x - 22} 372C${x - 26} 392 ${x - 14} 398 ${x} 398 ${x + 14} 398 ${x + 26} 392 ${x + 22} 372Z`, 'w o') + E(x, 372, 22, 6, `${c} o`);
const workbench = (face) => ground(384, 'm o') + R(47, 23, 306, 306, 'w o') + G(face, 200, 176, 1) + R(50, 26, 300, 300, 'n o') + P('M40 329H360V342H40Z', 't o') + pot(92, 'k') + pot(164, 't') + pot(236, 'r');

// ---------- Exploded tile ----------
const ISO = (inner, y, s = 1) => `<g transform="matrix(${0.44 * s} ${0.185 * s} ${-0.44 * s} ${0.185 * s} 200 ${y})">${inner}</g>`;
const slab = (y, h, c, top = 'w') => P(`M68 ${y}V${y + h}L200 ${y + 55.5 + h} 332 ${y + h}V${y}L200 ${y + 55.5}Z`, `${c} o`) + P(`M200 ${y + 55.5}V${y + 55.5 + h}`, 'ln') + P(`M200 ${y - 55.5}L332 ${y} 200 ${y + 55.5} 68 ${y}Z`, `${top} o`);
const slojevi = () => part(0, slab(312, 28, 'l', 'l') + rep(26, (i) => C(96 + ((i * 53) % 210), 312 + ((i * 17) % 21) - 10, i % 3 ? 1.6 : 2.6, i % 2 ? 'k' : 'w')) + rep(9, (i) => C(82 + i * 12, 327 + i * 5 + (i % 2) * 6, 1.8, 'k') + C(318 - i * 12, 327 + i * 5 + (i % 2) * 6, 1.8, 'w'))) +
  part(1, slab(250, 7, 'w')) + part(2, slab(188, 2, 'w') + ISO(sketch(tileFace()), 188)) + part(3, slab(126, 2, 'w') + ISO(flat(tileFace()), 126)) +
  part(4, slab(62, 9, 'l') + ISO(tileFace(), 62) + P('M112 60L168 36M126 66L150 56', 'ln wl s3'));

// ---------- Dishes ----------
const dish = (x, y, inner, rim = 'k') => G(P(`M${rep(18, (i) => { const a = (i / 18) * Math.PI * 2, b = ((i + 0.5) / 18) * Math.PI * 2, c = ((i + 1) / 18) * Math.PI * 2; const q = (t, r) => `${(Math.cos(t) * r).toFixed(1)} ${(Math.sin(t) * r).toFixed(1)}`; return `${i ? '' : q(a, 86)}Q${q(b, 96)} ${q(c, 86)}`; })}Z`, 'w o') +
  rep(18, (i) => G(P('M0-85C-8-82-8-74 0-70 8-74 8-82 0-85Z', `${rim} o`), 0, 0, 1, i * 20 + 10)) + C(0, 0, 66, 'n o') + inner, x, y);
const plavi = C(0, 0, 63, 'k o') + rep(8, (i) => G(P('M0-24C-12-34-10-48 0-58 10-48 12-34 0-24Z', 'w o') + P('M0-30V-50', 'ln s1') + C(16, -48, 3, 'w'), 0, 0, 1, i * 45)) + rosette(0, 0, 24, 8, 'w', 'm', 'k');
const tirkizni = rep(6, (i) => G(saz(4, -20, 0.52, -10, false, i % 2 ? 'k' : 't'), 0, 0, 1, i * 60)) + rosette(0, 0, 26, 10, 'k', 't', 'w');
const crveni = stem('M0 54V-4M0 54C-16 40-26 24-28 8M0 54C16 40 26 24 28 8M0 54C-24 50-38 40-46 28M0 54C24 50 38 40 46 28') + saz(-4, 56, 0.6, -66, true) + saz(4, 56, 0.6, 66) + bud(-46, 30, 0.8, -40, 'k') + bud(46, 30, 0.8, 40, 'k') + carnation(-28, 14, 0.66, -16, 'k') + carnation(28, 14, 0.66, 16, 'k') + tulip(0, 2, 0.98);

// ---------- Repeating wall tile, 60 x 60 ----------
const wallTile = `<g id="iz-wall">${R(0, 0, 60, 60, 'w')}${P('M30 2C38 14 56 16 56 30 56 44 38 46 30 58 22 46 4 44 4 30 4 16 22 14 30 2Z', 'k')}${rep(4, (i) => { const [x, y] = [[0, 0], [60, 0], [60, 60], [0, 60]][i]; return P(`M${x} ${y}m0 ${y ? -13 : 13}A13 13 0 0 ${(i % 2) ^ 0 ? 1 : 0} ${x ? x - 13 : 13} ${y}L${x} ${y}Z`, 't'); })}${tulip(30, 47, 0.52, 0, 'l').replace(/class="(\w) o"/g, 'class="$1"')}${P('M30 47C20 47 13 40 12 30M30 47C40 47 47 40 48 30', 'ln wl')}${R(0, 0, 60, 60, 'n o')}</g>`;
const wall = (y0, rows) => `<defs>${wallTile}</defs>` + rep(rows, (r) => rep(16, (i) => `<use href="#iz-wall" x="${-280 + i * 60}" y="${y0 + r * 60}"/>`));

// ---------- Workshop ----------
const vase = (x, y, s = 1) => G(P('M-15-128C-15-108-12-104-22-92-46-78-44-38-20 0H20C44-38 46-78 22-92 12-104 15-108 15-128 6-132-6-132-15-128Z', 'w o') + P('M-13-118H13M-14-110H14M-27-86H27M-26-14H26M-22-6H22', 'ln') + P('M-36-52C-28-76-10-72-10-56-10-44-24-44-22-54M36-52C28-76 10-72 10-56 10-44 24-44 22-54', 'ln s3') + rosette(0, -50, 14, 8, 'k', 'm', 'w') + rep(5, (i) => bud(-20 + i * 10, -14, 0.5, 0, 'k')), x, y, s);
const kiln = (x, y, s, on) => G(P('M-62 0C-62-74-34-112 0-112 34-112 62-74 62 0Z', 'w o') + P('M-61-16H61M-58-32H58M-54-48H54M-48-64H48M-38-80H38M-26-96H26M-30 0V-16M0-16V-32M-36-32V-48M34-32V-48M-20-48V-64M22-48V-64M0-64V-80', 'ln s1 fade') + R(-12, -126, 24, 16, 't o') + P('M-26 0V-24C-26-46-12-52 0-60 12-52 26-46 26-24V0Z', 'k o') + (on ? flame(0, -2, 0.62) : P('M-26-34L26 0M26-34L-26 0M0-58V0M-14-17A16 16 0 0 1 14-17M-20-26A24 24 0 0 1 20-26', 'ln wl s1')), x, y, s);

export default {
  'iznik-porcelan': () => R(-300, 344, 1000, 400, 'l o') + arch(24, 300, 176, 268, 'w o') + P('M112 96V62M66 116L46 92M158 116L178 92M46 160L36 152M178 160L188 152', 'ln') + vase(112, 286, 1.3) + R(56, 286, 112, 14, 'k o') + R(66, 300, 92, 44, 't o') + rep(4, (i) => bud(80 + i * 21, 338, 1, 0, 'w')) +
    figure(302, 366, 2.05, { hat: 'turban', beard: 1, robe: 'm', trim: 'w', flip: true, hold: G(C(0, 0, 20, 'w o') + C(0, 0, 14, 'n o') + P('M-7 5C-9-4-2-9 4-5 8 0 2 5-1 1', 'ln'), 10, -38) }),
  'iznik-slojevi': slojevi,
  'iznik-sirova': () => workbench(sketch(tileFace())) + G(P('M-3 0V-70H3V0Z', 'w o') + P('M-5 0H5L4 14C4 22 0 28 0 32 0 28-4 22-4 14Z', 'k o'), 318, 362, 1.1, 52),
  'iznik-pecena': () => workbench(tileFace()) + P('M126 142C132 122 146 106 164 92M140 146C145 132 153 122 164 113', 'ln wl s3'),
  'iznik-boje': () => part(0, dish(102, 104, plavi) + T(102, 224, '1480.', 27)) + part(1, dish(298, 104, tirkizni, 't') + T(298, 224, '1520.', 27)) + part(2, dish(200, 290, crveni) + T(318, 330, '1560.', 27)),
  'iznik-motivi': () => R(-300, -300, 1000, 1000, 'k') + P(archPath(22, 420, 356, 408), 'w o') + P(archPath(34, 420, 332, 390), 'ln s1') + R(22, 418, 356, 400, 'w') + P('M22 416V800M34 416V800M366 416V800M378 416V800', 'ln s1') +
    part(4, saz(188, 368, 1.8, -64, true) + saz(212, 368, 1.8, 64)) + part(3, stem('M194 366C176 340 160 310 146 262') + G(hyacinth(0, 0, 1.25), 126, 192, 1, -15)) + part(2, stem('M206 366C226 344 246 330 268 300') + rose(280, 278, 1.3)) +
    part(1, stem('M204 366C216 300 244 240 272 190') + carnation(274, 188, 1.5, 20, 'm')) + part(0, stem('M200 366C200 300 194 230 196 150') + tulip(196, 158, 1.75)) + P('M160 372C170 352 184 366 200 350 216 366 230 352 240 372 220 384 180 384 160 372Z', 't o'),
  'iznik-rustem': () => wall(-184, 9) + R(-300, 356, 1000, 400, 't o') + P('M-300 372H700', 'ln wl') + R(104, 74, 192, 282, 'w o') + R(114, 84, 172, 272, 'k o') + rep(9, (i) => rosette(123, 98 + i * 30, 8, 6, 'w', 'm') + rosette(277, 98 + i * 30, 8, 6, 'w', 'm')) + P(archPath(134, 356, 132, 262), 'w o') + clipped('iz-niche', P(archPath(142, 356, 116, 246), ''), R(130, 90, 140, 280, 'l') + stem('M200 350V210M200 350C176 320 168 290 166 262M200 350C224 320 232 290 234 262') + saz(196, 352, 1, -58, true, 'k') + saz(204, 352, 1, 58, false, 'k') + carnation(164, 268, 0.95, -14, 'w') + carnation(236, 268, 0.95, 14, 'w') + tulip(200, 214, 1.25)) + P(archPath(142, 356, 116, 246), 'n o') + figure(330, 388, 0.92, { robe: 'w', trim: 't', flip: true }),
  'iznik-narudzba': () => ground(330) + G(placeArt('plava'), 232, 332, 2.2) + P('M-300 330H700', 'ln') + figure(74, 392, 1.85, { hat: 'bigturban', robe: 'k', trim: 'w', hold: P('M14-46L46-58', 'ln s3') }) + rep(3, (c) => rep([3, 5, 2][c], (r) => { const x = 206 + c * 62, y = 372 - r * 18; return P(`M${x} ${y}l10-10h46l-10 10Z`, 'w o') + R(x, y, 46, 8, c === 1 ? 'm o' : 'l o') + P(`M${x + 46} ${y}l10-10v8l-10 10Z`, 'k o'); })),
  'iznik-pec': () => ground(318) + kiln(56, 322, 1.15, false) + kiln(344, 322, 1.15, false) + kiln(200, 334, 1.65, true) + P('M200 120C188 104 212 92 200 74 190 60 208 48 202 32', 'ln') + G(R(-26, -8, 52, 8, 'w o') + P('M-26-8L-16-18H36L26-8Z', 'w o'), 84, 372) + P('M286 384L292 352 312 360 304 370 318 380ZM326 384L322 368 330 356 352 362 358 384Z', 'w o') + P('M298 376C300 368 304 364 308 362M336 380C334 372 340 366 346 366', 'ln s3'),
  'lala-putuje': () => ground(338) + G(P('M-64-34C-64-58 64-58 64-34V8H12L0 30-6 8H-64Z', 'w o'), 116, 78, 1.1) + tulip(116, 90, 0.98) + G(P('M-64-34C-64-58 64-58 64-34V8H6L0 30-12 8H-64Z', 'w o'), 286, 78, 1.1) + G(P('M-30 14C-42-10-20-24 0-24 20-24 42-10 30 14 12 20-12 20-30 14Z', 'l o') + P('M-31 6C-12-12 14-18 26-14M-26 14C2 6 22-4 36-4', 'ln') + P('M-5-24C-4-32 4-32 5-24Z', 'k o'), 286, 72, 1.05) +
    figure(106, 376, 2.05, { hat: 'bigturban', beard: 1, robe: 't', trim: 'w', hold: G(stem('M0 0V-26') + tulip(0, -22, 0.5), 18, -34, 1, 12) }) + figure(296, 376, 2.05, { hat: 'bare', beard: 1, robe: 'k', trim: 'm', flip: true, hold: P('M-13-90L-9-112H9L13-90Z', 'k o') + E(0, -90, 20, 4.5, 'k o') + P('M-13-94H13', 'ln wl') + R(-15, -26, 30, 17, 'w o') + P('M-15-20H15', 'ln s1') + rep(3, (i) => bud(-9 + i * 9, -26, 0.62, 0, 'm')) + P('M-22-30C-18-22-14-20-10-20M22-30C18-22 14-20 10-20', 'ln s3') }),
  'lala-sadabad': () => ground(214) + rep(7, (i) => cypress(-250 + i * 60, 216, 70) + cypress(286 + i * 60, 216, 70)) + dome(200, 150, 46, { ribs: 5, ts: 1.2 }) + P('M138 150H262L276 166H124Z', 'k o') + R(134, 166, 132, 50, 'w o') + rep(5, (i) => arch(140 + i * 25, 216, 20, 42, i === 2 ? 'k' : 'p o')) + P('M178 216H222L300 700H100Z', 'w o') + P('M184 216H216L280 700H120Z', 'm o') + rep(5, (i) => P(`M${184 - i * 5} ${238 + i * 32}q${8 + i * 2}-5 ${16 + i * 5} 0t${16 + i * 5} 0`, 'ln wl')) +
    rep(4, (r) => rep(9, (i) => { const s = 0.42 + r * 0.24, y = 262 + r * 44 + r * r * 4, w = 36 + r * 17, x0 = 158 - r * 15 - i * w, x1 = 242 + r * 15 + i * w; return [x0, x1].map((x, k) => P(`M${x} ${y}V${y - 34 * s}`, 'ln stem') + P(`M${x} ${y}q${-12 * s} ${-10 * s} ${-14 * s} ${-28 * s}q${12 * s} ${8 * s} ${14 * s} ${28 * s}q${12 * s} ${-10 * s} ${14 * s} ${-28 * s}q${-12 * s} ${8 * s} ${-14 * s} ${28 * s}Z`, 't o') + tulip(x, y - 30 * s, s * 0.72, 0, r === 3 && i === 1 && k ? 'r' : (i + r) % 2 ? 'k' : 'm')).join(''); })),
};
