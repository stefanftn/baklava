// One day in Topkapi Palace. Every scene is 400 x 400 on pale sky.
import { P, C, E, R, G, rep, dome, windows, roundArch, arch, archPath, crenels, bricks, cypress, house, waves, sun, crescent, star, galley, gull, figure, head, tulip, bud, rosette, horse, alem, placeArt, ground, part } from '../kit.js';

// Person sitting cross-legged on a sofa, seat at x,y, about 100 high
export const seated = (x, y, s = 1, { hat = 'bigturban', beard = 1, robe = 'k', trim = 't', hold = '', c = 'k', flip = false } = {}) => G(
  P('M-14-54C-26-46-28-28-38-10-42 0-30 2 0 2 30 2 42 0 38-10 28-28 26-46 14-54Z', `${robe} o`) + P('M-5-54L-9-14H9L5-54Z', `${trim} o`) + P('M-34-6C-18-20 10-16 22-2M34-6C24-16 12-16 4-12', 'ln wl') +
  P('M-16-48C-28-36-28-24-14-18L6-20 4-28-10-32Z', `${robe} o`) + P('M16-48C28-36 28-24 14-18L-6-20-4-28 10-32Z', `${robe} o`) + G(head(hat, { beard, c }), 0, -68) + hold, x, y, s, 0, flip);
const ride = (x, y, s, robe = 'r') => horse(x, y, s, 'w') + G(P('M-10-44L-15-34 12-34 9-44Z', 't o') + P('M-7-43L2-13H11L9-43Z', `${robe} o`) + P('M1-13H14L10-8H1Z', 'k o') + P('M-8-70C-15-60-14-48-11-40H10C13-48 12-60 7-70Z', `${robe} o`) + P('M-2-70L-3-41H3L2-70Z', 'w o') + P('M20-50L36-50', 'ln') + P('M3-66C12-62 16-56 22-54L20-48C10-50 2-54-1-58Z', `${robe} o`) + G(head('bigturban', { beard: 2 }), 0, -79, 0.62), x, y, s);
const tiles = (x, y, nx, ny, u = 40) => rep(ny, (j) => rep(nx, (i) => R(x + i * u, y + j * u, u, u, 'w o') + rosette(x + i * u + u / 2, y + j * u + u / 2, u * 0.36, 6, (i + j) % 2 ? 'k' : 't', (i + j) % 2 ? 't' : 'm', 'w')));
const coneTower = (x, y, w, h) => P(`M${x - w / 2} ${y}V${y - h}H${x + w / 2}V${y}Z`, 'w o') + P(`M${x - w * 0.2} ${y}V${y - h}M${x + w * 0.2} ${y}V${y - h}`, 'ln s1') + bricks(x - w / 2, y, w, h) + R(x - w / 2 - 4, y - h - 7, w + 8, 8, 't o') + P(`M${x - w / 2 - 6} ${y - h - 7}L${x} ${y - h - w * 1.35}L${x + w / 2 + 6} ${y - h - 7}Z`, 'k o') + alem(x, y - h - w * 1.35, 1.2) + R(x - 4, y - h * 0.78, 8, 20, 'k') + R(x - 4, y - h * 0.42, 8, 20, 'k');

// ---------- Gate of Salutation: only the sultan rides through ----------
const kapija = () => sun(200, 92, 26) + ground(318) + R(-300, 226, 1000, 92, 'w o') + bricks(-300, 318, 1000, 88) + crenels(-302, 228, 1004, 11, 34) +
  R(134, 166, 132, 152, 'w o') + crenels(134, 168, 132, 12, 6) + R(152, 182, 96, 20, 't o') + P('M160 196c6-10 10 4 16-4s10 6 16-3 10 6 16-3 10 6 16-3 8 5 14-3', 'ln wl') + arch(160, 318, 80, 104, 'k') + arch(170, 318, 60, 88, 'm o') +
  coneTower(112, 318, 52, 164) + coneTower(288, 318, 52, 164) + P('M160 400L176 318H224L240 400 300 700H100Z', 'w o') +
  ride(200, 368, 1.72) + horse(30, 392, 1.1, 'm') + figure(88, 396, 1, { hat: 'turban', beard: 1, robe: 't', trim: 'w' }) + horse(370, 392, 1.1, 'm', true) + figure(312, 396, 1, { hat: 'fez', robe: 'k', trim: 'l' });

// ---------- The four courtyards from above, in the manner of an old miniature ----------
const wallTop = (x, y, w) => R(x, y - 10, w, 10, 'w o') + crenels(x, y - 9, w, 4, Math.round(w / 13));
const tree = (x, y, h, i = 0) => (i ? P(`M${x} ${y}V${y - h * 0.5}`, 'ln') + E(x, y - h * 0.68, h * 0.26, h * 0.34, 'w o') + P(`M${x} ${y - h * 0.5}V${y - h * 0.8}`, 'ln s1') : cypress(x, y, h, 'k'));
const gazelle = (x, y, s = 1, flip = false) => G(P('M-14-13V0M-9-13V0M7-13V0M12-13V0', 'ln') + E(-1, -16, 15, 6, 'w o') + P('M10-17L15-32 21-33 27-29 21-26 17-14Z', 'w o') + P('M17-32C14-40 16-46 13-50M20-33C19-40 22-46 20-50', 'ln') + P('M-15-18l-4-3', 'ln'), x, y, s, 0, flip);
const plan = () => R(-300, -300, 1000, 380, 'p') + G(waves(-10, 1000, 3, 22), -300, 0) + ground(66, 'l') + P('M-300 66C-100 60 40 22 200 22 360 22 460 62 700 66V720H-300Z', 'l o') + G(galley(0, 0, 0.42, { sail: 'w' }), 60, 14) + G(galley(0, 0, 0.34, { sail: 'w', flip: true }), 346, 8) +
  part(3, P('M124 122V48C166 34 254 34 296 48V122Z', 't o') + G(placeArt('cesma'), 262, 98, 0.5) + G(P('M-34-22L0-46 34-22Z', 'k o') + R(-26, -22, 52, 22, 'w o') + rep(4, (i) => arch(-23 + i * 12, 0, 10, 17, 'm o')), 162, 98, 0.86) + tulip(202, 100, 0.42) + tulip(214, 92, 0.42, 0, 'w') + tulip(226, 100, 0.42)) +
  part(2, R(112, 120, 206, 78, 'w o') + wallTop(112, 122, 206) + R(112, 134, 24, 64, 'p o') + R(294, 134, 24, 64, 'p o') + rep(4, (i) => arch(115, 148 + i * 15, 18, 12, 'k') + arch(297, 148 + i * 15, 18, 12, 'k')) + G(dome(0, -26, 15, { c: 't', ribs: 3, ts: 0.6 }) + R(-24, -26, 48, 26, 'w o') + arch(-6, 0, 12, 18, 'k') + windows(-21, -5, 2, 4, 10, 4, 'm') + windows(10, -5, 2, 4, 10, 4, 'm'), 215, 176)) +
  part(4, R(8, 116, 104, 126, 'k o') + rep(4, (j) => rep(4, (i) => R(14 + i * 24, 134 + j * 28, 20, 16, 'w o') + dome(24 + i * 24, 134 + j * 28, 9, { top: '', ribs: 1, c: (i + j) % 2 ? 't' : 'l' }) + roundArch(21 + i * 24, 149 + j * 28, 6, 10, 'm')))) +
  part(1, R(112, 198, 268, 92, 'w o') + wallTop(112, 200, 268) + G(R(-14, -26, 28, 26, 'w o') + arch(-8, 0, 16, 20, 'k') + dome(0, -26, 15, { c: 'r', ribs: 1, ts: 0.6 }), 215, 206) + R(332, 206, 48, 84, 'p o') + rep(5, (i) => R(338 + (i % 2) * 17, 206 + i * 15, 9, 19, 'w o') + P(`M${336 + (i % 2) * 17} ${206 + i * 15}l6.500-8 6.500 8Z`, 'k o')) +
    G(R(-9, -64, 18, 64, 'w o') + windows(-6, -44, 2, 4, 14, 3) + P('M-11-64L0-88 11-64Z', 'k o') + R(9, -26, 36, 26, 'w o') + dome(27, -26, 14, { c: 't', ribs: 1, ts: 0.5 }) + arch(21, 0, 12, 18, 'k'), 126, 282) + gazelle(238, 270, 0.72) + gazelle(296, 262, 0.72, true) + tree(208, 252, 34) + tree(312, 286, 34)) +
  part(0, R(20, 290, 360, 98, 'l o') + wallTop(20, 292, 360) + G(placeArt('topkapi'), 215, 304, 0.5) + G(placeArt('irina'), 82, 366, 0.82) + rep(5, (i) => tree(166 + i * 44, 372 - (i % 2) * 22, 40, i % 2)) + R(181, 372, 58, 32, 'w o') + arch(200, 404, 20, 26, 'k') + crenels(181, 374, 58, 6, 5) + R(20, 388, 160, 14, 'w o') + R(240, 388, 140, 14, 'w o'));

// ---------- The council under the dome; the lattice hides a listener ----------
const savet = (open) => R(-300, -300, 1000, 900, 'w') + rep(11, (i) => R(-290 + i * 80, -300, 40, 610, 'p')) + P('M-300 60V-300H700V60H372C360 0 290-34 200-44 110-34 40 0 28 60Z', 't o') + P('M28 60C40 0 110-34 200-44 290-34 360 0 372 60', 'ln wl s3') + rep(4, (i) => rosette([58, 106, 294, 342][i], [40, 14, 14, 40][i], 13, 6, 'w', 'l', 'k')) +
  P(archPath(126, 178, 148, 184), 'k o') + (open ? P(archPath(138, 170, 124, 162), 'm o') + G(P('M-48 50C-46 16-20 6-12 2H12C20 6 46 16 48 50Z', 'r o') + P('M-10 2L0 26 10 2 16 50H-16Z', 'w o') + G(head('bigturban', { beard: 2 }), 0, -26, 1.36), 200, 120) : P(archPath(138, 170, 124, 162), 't o') + P('M200 20V170M184 34V170M216 34V170M168 50V170M232 50V170M152 68V170M248 68V170M184 38H216M168 54H232M152 70H248M140 86H260M138 102H262M138 118H262M138 134H262M138 150H262', 'ln wl s3') + P(archPath(138, 170, 124, 162), 'ln s3')) +
  R(116, 176, 168, 13, 'w o') + R(-300, 310, 1000, 22, 't o') + R(-300, 332, 1000, 370, 'k o') + rep(13, (i) => rosette(-88 + i * 48, 362, 15, 6, 'w', 'm', 'w')) +
  seated(64, 322, 1.1, { robe: 't', trim: 'w' }) + seated(336, 322, 1.1, { robe: 't', trim: 'w', beard: 2 }) + seated(200, 324, 1.14, { robe: 'k', trim: 'l', beard: 2 }) + R(-300, 318, 1000, 14, 'l o');

// ---------- Silence ----------
const hand = (x, y, s, rot, flip, up = [1, 1, 0, 0]) => G(up.map((u, i) => R(-11 + i * 6, u ? -30 + Math.abs(i - 1) * 3 : -13, 5.4, 26, 'w o', 2.7)).join('') + P('M12-2C18-8 20-12 23-14 26-12 22-2 14 8Z', 'w o') + R(-12, -8, 25, 20, 'w o', 7), x, y, s, rot, flip);
// Page of the inner court, arms free. a = [sleeve path, robe]
const page = (x, robe, trim, arms) => G(P('M-24-132C-48-120-52-60-56 0H56C52-60 48-120 24-132Z', `${robe} o`) + P('M-9-132L-15 0H15L9-132Z', `${trim} o`) + G(head('fez'), 0, -162, 2.05) + arms, x, 412);
const tisina = () => R(-300, 90, 1000, 230, 'w o') + R(-300, 78, 1000, 16, 'k o') + P('M-300 78L-280 40H680L700 78Z', 't o') + rep(13, (i) => arch(-196 + i * 66, 320, 52, 168, 'p o') + R(-208 + i * 66, 212, 10, 108, 'w o')) + ground(318) +
  gazelle(184, 374, 1.2) +
  page(80, 'k', 'l', P('M-44-60C-54-92-44-126-22-130L-8-116C-22-104-26-84-26-60Z', 'k o') + P('M-46-62C-26-52-6-86 6-114L-12-122C-20-104-28-90-34-80Z', 'k o') + G(R(-3, -34, 7, 24, 'w o', 3.5) + R(-9, -14, 20, 18, 'w o', 7) + P('M-7-6h9M-7-1h8', 'ln s1'), 0, -124, 1.25) + P('M22-130C48-118 54-88 56-70 66-88 78-104 86-118L102-106C92-78 78-50 58-42 40-46 30-80 24-104Z', 'k o') + hand(92, -124, 1.25, 10, false, [1, 1, 0, 0])) +
  page(320, 't', 'w', P('M-22-130C-48-118-54-88-56-70-66-88-78-100-86-112L-104-100C-92-74-78-48-58-42-40-46-30-80-24-104Z', 't o') + hand(-94, -120, 1.25, -8, true, [1, 1, 1, 1]) + P('M22-130C48-118 56-78 48-52 34-44 14-52-2-58L2-76C14-72 22-70 28-72 26-90 24-104 20-112Z', 't o') + hand(-10, -68, 1.15, -72, false, [0, 0, 1, 1]));

// ---------- Water against eavesdroppers ----------
const drops = (x, y, h) => P(`M${x - 7} ${y}C${x - 9} ${y + h * 0.4} ${x - 5} ${y + h * 0.7} ${x - 8} ${y + h}M${x} ${y}V${y + h}M${x + 7} ${y}C${x + 9} ${y + h * 0.4} ${x + 5} ${y + h * 0.7} ${x + 8} ${y + h}`, 'ln tl s3');
const fontana = () => R(-300, -300, 1000, 1000, 'w') + tiles(-300, -100, 14, 9, 40) + tiles(-300, 260, 14, 2, 40) + R(-300, 326, 556, 380, 't o') + P('M-300 354H256M-300 384H256', 'ln wl s1') +
  P(archPath(138, 326, 110, 226), 'k o') + P(archPath(148, 326, 90, 208), 'p o') + rosette(193, 158, 15, 8, 'k', 't', 'w') + drops(193, 186, 34) + P('M164 218H222C220 236 208 242 193 242 178 242 166 236 164 218Z', 'w o') + drops(174, 236, 48) + drops(212, 236, 48) + drops(193, 244, 40) + P('M150 284H236C234 310 220 320 193 320 166 320 152 310 150 284Z', 'w o') + P('M156 292C170 286 182 296 194 290 206 286 218 296 230 290', 'ln tl') +
  C(193, 180, 6, 'k o') + seated(66, 356, 1.32, { robe: 'k', trim: 'l', beard: 2 }) + seated(178, 416, 1.12, { hat: 'turban', robe: 'w', trim: 't', beard: 1, flip: true }) +
  R(256, -300, 30, 1000, 'w o') + bricks(256, 700, 30, 1000) + R(286, -300, 414, 1000, 'k') + G(P('M-14-66C-24-60-26-30-28 60H34C30-30 26-60 14-66Z', 'm o') + P('M-4-66L-7 60H9L4-66Z', 'w o') + G(head('bare', { beard: 1 }), 0, -82, 1.1, -12) + P('M20-60C36-44 34-8 24 0L12-6C18-20 16-34 8-44Z', 'm o') + P('M-16-62C-34-50-34-34-22-28L-6-40-8-52Z', 'm o') + P('M-24-32C-34-44-30-66-24-76L-15-74C-18-62-18-50-12-40Z', 'm o') + E(-14, -81, 4, 6.5, 'r o', -12) + P('M-26-74C-28-84-26-94-20-97-15-98-15-92-18-88L-15-76Z', 'w o'), 336, 350, 1.7);

// ---------- The queen mother ----------
const valide = () => R(-300, -300, 1000, 1000, 'w') + tiles(-300, -100, 25, 8, 40) + R(-300, 214, 1000, 14, 'k o') + P(archPath(92, 330, 216, 292), 'k o') + P(archPath(106, 330, 188, 268), 'l o') + rosette(200, 106, 22, 8, 'k', 't', 'w') +
  R(-300, 326, 1000, 380, 't o') + rep(9, (i) => rosette(-120 + i * 80, 384, 20, 8, 'w', 'l', 'k')) + R(112, 296, 176, 40, 'k o') + rep(5, (i) => rosette(136 + i * 32, 316, 12, 6, 'w', 'm', 'w')) + E(134, 282, 22, 18, 'm o') + E(266, 282, 22, 18, 'm o') +
  seated(200, 300, 1.75, { hat: 'veil', beard: 0, robe: 'r', trim: 'w', c: 'w' }) +
  rep(2, (i) => figure(i ? 372 : 28, 356, 1.18, { hat: 'veil', robe: 'm', trim: 'w', c: 'l', flip: !!i })) + rep(2, (i) => figure(i ? 316 : 84, 382, 1.18, { hat: 'veil', robe: 'k', trim: 'l', c: 't', flip: !!i }));

// ---------- The harem as a school ----------
const book = (x, y, s = 1) => G(P('M0 0C-10-7-22-8-32-5V17C-22 14-10 15 0 22 10 15 22 14 32 17V-5C22-8 10-7 0 0Z', 'w o') + P('M0 0V22M-27 1C-20-1-12 1-6 4M-27 7C-20 5-12 7-6 10M27 1C20-1 12 1 6 4M27 7C20 5 12 7 6 10', 'ln s1'), x, y, s);
const skola = () => R(-300, -300, 1000, 1000, 'w') + tiles(-300, -100, 25, 5, 40) + R(-300, 96, 1000, 14, 'k o') + rep(9, (i) => P(archPath(-206 + i * 92, 262, 76, 128), 'k o') + P(archPath(-198 + i * 92, 262, 60, 114), 'p o') + P(`M${-168 + i * 92} 150V262M${-198 + i * 92} 194h60M${-198 + i * 92} 228h60`, 'ln s1')) + R(-300, 262, 1000, 440, 't o') + rep(9, (i) => rosette(-120 + i * 80, 388, 18, 8, 'w', 'l', 'k')) +
  seated(200, 292, 1.34, { hat: 'veil', beard: 0, robe: 'k', trim: 'l', c: 'w', hold: book(0, -32, 0.92) }) + seated(64, 352, 1.16, { hat: 'veil', beard: 0, robe: 'm', trim: 'w', c: 'l', hold: book(0, -32, 0.92) }) + seated(336, 352, 1.16, { hat: 'veil', beard: 0, robe: 'm', trim: 'w', c: 'r', hold: book(0, -32, 0.92) }) + seated(200, 418, 1.16, { hat: 'veil', beard: 0, robe: 'w', trim: 'm', c: 'm', hold: book(0, -32, 0.92) });

// ---------- The cage: 51 years, one stroke for each ----------
const tally = (x, y) => rep(11, (g) => { const gx = x + (g % 6) * 46, gy = y + Math.floor(g / 6) * 42; return g === 10 ? P(`M${gx} ${gy}v26`, 'ln s3 rl') : P(`M${gx} ${gy}v26M${gx + 9} ${gy}v26M${gx + 18} ${gy}v26M${gx + 27} ${gy}v26`, 'ln s3') + P(`M${gx - 5} ${gy + 22}L${gx + 32} ${gy + 4}`, 'ln s3'); });
const kavez = () => R(-300, 74, 1000, 640, 'w o') + P('M-300 74L-260 30H660L700 74Z', 't o') + rep(24, (i) => P(`M${-280 + i * 42} 74l8-44`, 'ln wl s1')) + gull(70, 0, 1.2) + gull(116, -18, 0.9) + gull(330, 6, 1.1) +
  P(archPath(106, 286, 188, 200), 'k o') + P(archPath(118, 276, 164, 178), 'p o') + G(P('M-62 60C-60 20-26 6-16 0H16C26 6 60 20 62 60Z', 'm o') + P('M-13 0L0 30 13 0 22 60H-22Z', 'w o') + G(head('turban', { beard: 1 }), 0, -36, 1.75), 200, 216) + P('M151 126V276M184 106V276M216 106V276M249 126V276M150 128H250M119 162H281M118 200H282M118 238H282', 'ln s3') + R(98, 276, 204, 16, 't o') +
  rep(2, (i) => G(tiles(0, 0, 1, 4, 44), i ? 330 : 26, 104)) + tally(66, 304) + ground(386, 'l o');

// ---------- The Spoonmaker's diamond ----------
const pear = (t, a, b) => { const q = t * Math.PI * 2 - Math.PI / 2, k = 1 - 0.3 * Math.max(0, -Math.sin(q)) ** 1.5; return [Math.cos(q) * a * k, Math.sin(q) * b]; };
const spoon = (x, y, rot) => G(E(0, 0, 17, 23, 'w o') + E(0, 1, 11, 16, 'l o') + P('M-3.500 22L-3 92C-3 98 3 98 3 92L3.500 22Z', 'w o'), x, y, 1, rot);
const dijamant = () => R(-300, -300, 1000, 1000, 'k') + rep(7, (j) => rep(9, (i) => G(P('M0-9L6 0 0 9-6 0Z', 'm'), -40 + i * 60 + (j % 2) * 30, -10 + j * 74, 0.5))) +
  G(E(0, 0, 131, 139, 'w o') + rep(28, (i) => { const [x, y] = pear(i / 28, 120, 127); return C(x, y, 10.5, 'l o') + P(`M${(x - 5).toFixed(1)} ${y.toFixed(1)}h10M${x.toFixed(1)} ${(y - 5).toFixed(1)}v10`, 'ln s1'); }) + rep(21, (i) => { const [x, y] = pear((i + 0.5) / 21, 95, 101); return C(x, y, 9.5, 'w o') + P(`M${(x - 4).toFixed(1)} ${y.toFixed(1)}h8M${x.toFixed(1)} ${(y - 4).toFixed(1)}v8`, 'ln s1'); }) +
    P('M0-84C28-62 68-24 68 22 68 60 38 84 0 84-38 84-68 60-68 22-68-24-28-62 0-84Z', 'm o') + P('M0-84L-24-22 0-40 24-22Z', 'w o') + P('M-24-22L-68 22-34 30ZM24-22L68 22 34 30Z', 'l o') + P('M-24-22L0-40 24-22 34 30 0 54-34 30Z', 'w o') + P('M-34 30L-40 70 0 54ZM34 30L40 70 0 54Z', 'p o') + P('M-40 70L0 84 40 70 0 54Z', 'w o') + P('M0-40V54M-24-22L34 30M24-22L-34 30', 'ln s1'), 200, 152) +
  spoon(112, 316, 24) + spoon(200, 326, 0) + spoon(288, 316, -24);

// ---------- Night over the Bosphorus ----------
const noc = () => R(-300, -300, 1000, 1000, 'k') + rep(44, (i) => star(((i * 0.618034) % 1) * 780 - 190, ((i * 0.41421 + 0.3) % 1) * 380 - 210, i % 3 ? 3 : 5, 'w')) + crescent(312, 62, 1.7, 'w') +
  P('M-300 214C-200 196-120 206-40 196 30 186 90 204 150 198 220 190 280 204 340 194 420 184 520 200 700 196V240H-300Z', 't o') + rep(7, (i) => i === 3 ? '' : house(22 + i * 58, 206 - (i % 3) * 4, 15, 12, 'w', i % 2 ? 'k' : 'm')) + R(-300, 214, 1000, 140, 'm') + G(waves(228, 1000, 4, 20, 'ln wl'), -300, 0) + P('M292 218h42M298 230h30M288 242h48M302 254h20M294 266h38', 'ln wl s3') + G(galley(0, 0, 0.5, { sail: 'w' }), 60, 262) +
  R(-300, 326, 1000, 380, 'p o') + P('M-300 352H700M-300 390H700M40 326L10 400M130 326L116 400M270 326L284 400M360 326L390 400', 'ln s1') + rep(18, (i) => (i > 7 && i < 11 ? '' : R(-292 + i * 56, 292, 10, 36, 'w o'))) + R(-300, 286, 456, 8, 'w o') + R(250, 286, 450, 8, 'w o') +
  P('M122 154H134V346H122ZM266 154H278V346H266Z', 'w o') + P('M96 158C120 150 132 132 144 112 160 88 184 76 200 60 216 76 240 88 256 112 268 132 280 150 304 158Z', 'l o') + P('M200 60V158M172 82C164 108 156 134 148 158M228 82C236 108 244 134 252 158', 'ln s1') + rep(9, (i) => bud(108 + i * 23, 158, 0.55, 180, 'w')) + R(92, 154, 216, 9, 't o') + alem(200, 60, 1.7) +
  R(116, 330, 168, 18, 't o') + seated(200, 334, 1.22, { robe: 'r', trim: 'w', beard: 2 });

export default { 'topkapi-kapija': kapija, 'topkapi-plan': plan, 'topkapi-savet': () => savet(false), 'topkapi-slusa': () => savet(true), 'topkapi-tisina': tisina, 'topkapi-fontana': fontana, 'topkapi-skola': skola, 'topkapi-valide': valide, 'topkapi-kavez': kavez, 'topkapi-dijamant': dijamant, 'topkapi-noc': noc };
