// The fall of Constantinople, 1453. Every scene is 400 x 400 on pale sky.
import { P, C, E, R, G, rep, dome, halfDome, minaret, windows, roundArch, crenels, cypress, house, waves, crescent, star, figure, head, alem, cross, placeArt, ground, part, flame, basilica } from '../kit.js';

// ---------- Local props ----------
// Limestone wall with the brick bands of the Theodosian walls, base at y
const wall = (x, y, w, h, n = 0, c = 'w') => R(x, y - h, w, h, `${c} o`) + rep(Math.floor((h - 8) / 20), (i) => R(x, y - 18 - i * 20, w, 5, 'm')) + (n ? crenels(x - 2, y - h, w + 4, 5, n, `${c} o`) : '') + P(`M${x} ${y}V${y - h}H${x + w}V${y}`, 'ln');
// The same wall cut through: rubble and mortar core
const cut = (x, y, w, h, n) => crenels(x - 2, y - h + 5, w + 4, 8, n, 'w o') + R(x, y - h, w, h, 't o') + rep(Math.floor((h - 6) / 11), (i) => P(`M${x + 4 + ((i * 7) % 5)} ${y - 6 - i * 11}h${w * 0.3}m${w * 0.16}-4h${w * 0.24}`, 'ln wl s1'));
const ox = (x, y, s = 1, c = 'w', flip = false) => G(
  P('M34-34C44-30 42-16 40-8', 'ln') + R(-22, -18, 7, 18, `${c} o`) + R(-10, -18, 7, 18, `${c} o`) + R(16, -18, 7, 18, `${c} o`) + R(27, -18, 7, 18, `${c} o`) +
  P('M-26-20C-32-40-22-50-8-48 6-44 20-44 34-38 40-32 38-18 34-14H-20Z', `${c} o`) +
  P('M-24-44C-34-48-46-44-50-34-52-26-46-22-40-24-34-22-28-26-24-32Z', `${c} o`) + P('M-34-45C-44-50-44-60-36-64M-28-45C-28-54-22-58-16-56', 'ln s3') + C(-39, -36, 1.7, 'k') + P('M-49-27h5', 'ln s1') + R(-22, -52, 7, 14, 't o'), x, y, s, 0, flip);
const wheel = (x, y, r, c = 't') => C(x, y, r, `${c} o`) + rep(4, (i) => G(P(`M0 ${-r}V${r}`, 'ln wl'), x, y, 1, i * 45)) + C(x, y, r * 0.24, 'w o');
// Stone or log roller seen from its end
const roller = (x, y, r = 7) => C(x, y, r, 'l o') + C(x, y, r * 0.42, 'w');
const flag = (x, y, h, c, dir = 1) => P(`M${x} ${y}V${y - h}`, 'ln') + P(`M${x} ${y - h}l${22 * dir} 6 ${-22 * dir} 7Z`, `${c} o`);
// Ottoman galley with a lateen sail; keel at 0,0
export const ship = (x, y, s = 1, { sail = 'w', mark = 'r', oars = true, rot = 0, flip = false, bare = false } = {}) => G(
  P('M-6-20V-112', 'ln s3') + (bare ? P('M-48-58L40-104', 'ln') + P('M-44-60C-20-78 14-94 36-102 20-84-18-62-44-60Z', `${sail} o`) : P('M-48-34C-20-42 24-48 52-40 36-70 20-96 2-116-10-84-28-56-48-34Z', `${sail} o`) + crescent(6, -66, 0.62, mark)) +
  P('M-6-112l22 6-22 6Z', 'k o') + P('M-82-24C-52-14 44-12 78-30L92-32C88-8 66 2 44 4H-46C-66 2-78-8-82-24Z', 'k o') + P('M-76-17C-44-7 46-6 80-22', 'ln wl') +
  (oars ? rep(8, (i) => P(`M${-46 + i * 13}-4L${-58 + i * 13} 18`, 'ln')) : ''), x, y, s, rot, flip);
const pick = P('M14-34L34-62', 'ln s3 wl') + P('M18-68C30-72 44-60 46-46 40-55 30-62 18-68Z', 'l o');
const torch = P('M20-36L33-62', 'ln s3 wl') + flame(34, -58, 0.42);

const tower = (x, y, w, h, roof = 'k') => wall(x - w / 2, y, w, h) + P(`M${x - w / 2 - 4} ${y - h}L${x} ${y - h - w * 0.9}L${x + w / 2 + 4} ${y - h}Z`, `${roof} o`) + R(x - 3, y - h * 0.74, 6, 14, 'k');
// Curtain wall that climbs a slope, from one foot to the other
const skew = (x0, y0, x1, y1, h) => P(`M${x0} ${y0}V${y0 - h}${rep(5, (i) => { const u = (x1 - x0) / 9, v = (y1 - y0) / 9; return `${i ? `l${u} ${v}` : ''}v-6l${u} ${v}v6`; })}L${x1} ${y1}Z`, 'w o');

// ---------- City seen across the wall. after: 1453 or a generation later ----------
const city = (after) => {
  const field = (x, y, w) => P(`M${x} ${y}l16-26h${w - 16}l14 26Z`, 'p o') + rep(3, (r) => rep(5 + r, (i) => P(`M${x + 20 - r * 6 + i * ((w - 20) / (5 + r)) + 4} ${y - 18 + r * 7}l3 4 3-4`, 'ln s1 tl')));
  const row = (y, xs, s, alt) => xs.map((x, i) => G(house(0, 0, 26, 20 + ((i * 7) % 3) * 4, 'w', (i + alt) % 3 === 1 ? 'k' : 't'), x, y, s)).join('');
  const sofia = (after ? minaret(150, 176, 86, { w: 6 }) : '') + G(placeArtHagia(after), 196, 176, 1);
  return P('M-300 200C-160 150-40 176 60 168 120 130 260 124 330 164 440 190 560 150 700 190V700H-300Z', 'l o') + sofia +
    (after
      ? G(placeArt('fatih'), 316, 190, 0.86) + row(196, [-120, -84, -48, -12, 24, 60, 96], 1, 0) + row(236, [-150, -114, -78, -42, -6, 30, 66, 102, 138, 174, 210, 246, 282, 318, 354, 390, 426, 462], 1.1, 1) + G(placeArt('carsija'), 214, 282, 0.82) + row(280, [-140, -100, -60, -20, 20, 60, 100, 282, 322, 362, 402, 442, 482], 1.2, 2)
      : G(basilica(0, 0, 0.36), 318, 190) + row(200, [30, 56], 0.8, 0) + cypress(20, 204, 34) + field(82, 224, 90) + field(196, 232, 110) + row(238, [330, 354, 380], 0.9, 1) + field(-20, 262, 120) + row(272, [118, 146], 0.95, 0) + field(196, 280, 130) + cypress(180, 270, 38) + cypress(346, 276, 34) + field(-180, 232, 110) + field(420, 260, 120) + G(basilica(0, 0, 0.3), 70, 292)) +
    wall(-300, 356, 1000, 56, 60) + rep(7, (i) => wall(-214 + i * 116, 362, 44, 104, 4) + roundArch(-198 + i * 116, 296, 12, 18, 'k')) + R(-300, 356, 1000, 400, 'p') + P('M-300 356H700', 'ln') + (after ? flag(156, 250, 46, 'r') : flag(156, 250, 46, 'w'));
};
const placeArtHagia = (after) => halfDome(-17, -34, 19, -1, 'm') + halfDome(17, -34, 19, 1, 'm') + dome(0, -40, 25, { drum: 8, flat: 0.68, ribs: 5, top: after ? 'alem' : 'cross', ts: 1 }) + P('M-38 0V-30L-26-42H26L38-30V0Z', 'w o') + P('M-18-14A18 18 0 0 1 18-14Z', 'p o') + windows(-28, -4, 7, 4, 8, 4.6);

// The tower still carried a cross while it was Genoese
const galata = () => placeArt('galata').replace(alem(0, -112, 0.6), cross(0, -112, 1.2));

export default {
  // Rumeli Hisar and Anadolu Hisar close the Bosphorus from both sides
  'pad-rumeli': () => P('M-300 150C-160 90-60 70 30 96 110 120 150 170 164 236L120 330 20 372-300 392Z', 'l o') + P('M700 150C600 110 480 100 380 130 320 150 290 190 276 240L300 316 380 352 700 372Z', 'l o') +
    P('M164 236H276L300 316 380 352 700 372V800H-300V392L20 372 120 330Z', 'p') + P('M-300 392L20 372 120 330 164 236M276 240L300 316 380 352 700 372', 'ln') + G(waves(262, 78, 1), 176, 0) + G(waves(286, 130, 1), 152, 0) + G(waves(310, 156, 1), 138, 0) + G(waves(336, 208, 1), 126, 0) + G(waves(362, 312, 1), 78, 0) + G(waves(386, 700, 3), -120, 0) +
    cypress(-60, 190, 60) + cypress(-90, 206, 50) + cypress(410, 200, 56) + cypress(438, 214, 46) +
    tower(20, 190, 42, 100) + skew(38, 176, 92, 262, 34) + tower(104, 300, 40, 104, 't') + skew(44, 336, 96, 318, 32) + tower(34, 350, 44, 112) +
    wall(330, 262, 74, 34, 6) + tower(352, 244, 30, 70, 't') + tower(398, 268, 24, 46) +
    P('M126 286C176 262 232 262 282 286', 'ln dash') + P('M282 286C232 270 176 270 126 290', 'ln dash') + C(196, 268, 5, 'r o') + C(238, 270, 5, 'r o') + ship(212, 372, 0.8, { mark: 'w' }),
  // The breach, filled with rubble and earth; Giustiniani in front
  'pad-djustinijani': () => ground(322, 'p o') + wall(-300, 300, 420, 150, 26) + wall(286, 300, 420, 150, 26) + wall(-6, 306, 74, 220, 5) + wall(330, 306, 74, 220, 5) + rep(2, (i) => roundArch(8 + i * 336, 152, 18, 32, 'k') + roundArch(36 + i * 336, 152, 18, 32, 'k')) +
    P('M112 156l14 12-8 14 16 12-10 18 18 14-8 20 16 20 100-4-6-20 16-14-10-20 14-16-10-16 14-20-6-16V120H112Z', 'p') + P('M112 150l14 18-8 14 16 12-10 18 18 14-8 20 16 20M292 150l-12 16 10 16-14 20 10 16-14 16 10 20-16 14 6 20', 'ln s3') +
    P('M96 326C120 270 150 246 200 240 252 244 286 272 310 326Z', 'm o') + rep(17, (i) => { const [x, y, a] = [[120, 314, 8], [150, 318, -6], [182, 316, 4], [216, 318, -8], [250, 316, 6], [282, 316, -4], [136, 294, -14], [168, 296, 10], [202, 294, -4], [236, 296, 12], [268, 294, -8], [158, 274, 6], [190, 272, -12], [222, 274, 8], [250, 276, 14], [184, 254, 10], [214, 254, -6]][i]; return G(R(-14, -8, 28, 16, `${i % 4 === 1 ? 'l' : 'w'} o`), x, y, 1, a); }) + C(266, 262, 14, 'w o') + P('M259 254q7-5 13-1', 'ln s1') +
    G(R(-15, -34, 30, 34, 't o') + P('M-15-24H15M-15-10H15', 'ln wl'), 164, 246) + G(R(-15, -34, 30, 34, 't o') + P('M-15-24H15M-15-10H15', 'ln wl'), 222, 240) +
    figure(76, 376, 1, { hat: 'helmet', robe: 't', trim: 'w'}) + figure(324, 376, 1, { hat: 'bare', beard: 1, robe: 'm', trim: 'w', flip: true, hold: P('M24-2V-110', 'ln s3') + P('M16-110h16v-20H16Z', 'k o') }) + figure(200, 392, 1.5, { hat: 'helmet', beard: 1, robe: 'k', trim: 'w', hold: P('M-25 0C-40-8-45-24-44-46H-6C-5-24-10-8-25 0Z', 'w o') + P('M-31-46h12V-2.5L-25 0L-31-2.5ZM-43.4-34H-6.6L-6.8-24H-43Z', 'r') + P('M-25 0C-40-8-45-24-44-46H-6C-5-24-10-8-25 0Z', 'n o') + P('M33-34V-84L37-94 41-84V-34Z', 'w o') + P('M27-34H47M37-34V-22', 'ln s3') }),
  // Section through the land walls: enemy field on the left, city on the right
  'pad-bedemi': () => G(house(0, 0, 34, 32, 'w', 't'), 352, 262) + G(house(0, 0, 40, 42, 'w', 'k'), 396, 262) + G(house(0, 0, 34, 34, 'w', 't'), 446, 262) + G(house(0, 0, 40, 38, 'w', 'k'), 492, 262) + G(basilica(0, 0, 0.7), 610, 262) + cypress(344, 262, 56) +
    part(3, wall(256, 262, 82, 208, 5) + roundArch(276, 112, 16, 28, 'k') + roundArch(304, 112, 16, 28, 'k') + flag(297, 46, 42, 'r') + wall(172, 286, 52, 138, 4) + roundArch(190, 190, 15, 24, 'k')) +
    part(2, cut(240, 262, 30, 134, 3) + G(figure(0, 0, 0.36, { hat: 'helmet', robe: 't', trim: 'w' }), 255, 124)) +
    part(1, cut(160, 286, 20, 90, 2) + G(figure(0, 0, 0.36, { hat: 'helmet', robe: 'k', trim: 'w' }), 170, 192)) +
    P('M-300 286H36V376H132V286H204V262H700V800H-300Z', 'm o') +
    part(0, P('M36 286V376H132V286Z', 'p o') + rep(5, (i) => P(`M36 ${302 + i * 15}h${i % 2 ? 7 : 11}M132 ${302 + i * 15}h-${i % 2 ? 11 : 7}`, 'ln s1')) + crenels(124, 286, 16, 12, 2, 'w o')) +
    rep(6, (i) => G(figure(0, 0, 0.44, { hat: i % 2 ? 'turban' : 'janissary', robe: ['k', 't', 'm'][i % 3], trim: 'w', hold: P('M24-2V-112', 'ln') + P('M24-112l-5 14h10Z', 'm o') }), 14 - i * 36, 286)),
  // Orban's bombard on the road from Edirne
  'pad-orban': () => P('M-300 210C-120 150 60 210 200 176 340 150 520 200 700 170V700H-300Z', 'l o') + cypress(60, 196, 50) + cypress(84, 194, 38) + cypress(330, 176, 46) + ground(312, 'p o') +
    P('M168 284H-400', 'ln s3') + rep(6, (i) => ox(104 - i * 88, 306, 0.9, i % 2 ? 'l' : 'w')) +
    G(figure(0, 0, 0.86, { hat: 'hood', beard: 1, robe: 't', trim: 'w' }), 196, 250) + G(figure(0, 0, 0.86, { hat: 'turban', robe: 'm', trim: 'w' }), 350, 250) +
    R(160, 268, 250, 14, 't o') +
    P('M178 210H262V204H400V270H262V264H178C166 262 166 212 178 210Z', 'k o') + R(256, 200, 16, 74, 'm o') + R(326, 200, 10, 74, 'm o') + R(386, 196, 18, 82, 'm o') + R(172, 208, 12, 58, 'm o') + P('M190 226H250M282 220H320M344 220H380', 'ln wl') +
    wheel(196, 300, 26) + wheel(276, 300, 26) + wheel(366, 300, 26) +
    P('M190 304L130 350H-400', 'ln s3') + rep(6, (i) => ox(72 - i * 100, 378, 1.06, i % 2 ? 'w' : 'l')) + G(figure(0, 0, 0.84, { hat: 'turban', robe: 'k', trim: 'w', hold: P('M20-34L-30-96', 'ln s3') }), 168, 388) +
    C(250, 366, 24, 'w o') + P('M238 352q10-8 22-2M236 372q12 8 28 0', 'ln s1') + C(304, 368, 22, 'w o') + P('M294 356q8-6 18-2', 'ln s1'),
  // Looking into the Golden Horn: city on the left, Galata on the right, chain in between
  'pad-lanac': () => P('M-300 196C-160 140-60 130 20 150 80 168 120 190 150 214H-300Z', 'l o') + P('M700 150C560 120 400 110 330 138 290 160 262 188 246 214H700Z', 'l o') +
    G(placeArtHagia(false), 34, 160, 0.95) + G(house(0, 0, 22, 18, 'w', 't'), 92, 190) + G(house(0, 0, 22, 20, 'w', 'k'), -28, 160) + G(galata(), 340, 148, 0.8) + G(house(0, 0, 22, 18, 'w', 'k'), 300, 176) +
    R(-300, 212, 1000, 600, 'p') + G(waves(228, 1000, 8, 24), -300, 0) + ship(152, 236, 0.4, { sail: 'l', mark: 'l' }) + ship(238, 240, 0.4, { sail: 'l', mark: 'l', flip: true }) +
    wall(-300, 262, 350, 46, 22) + wall(26, 270, 40, 84, 4) + roundArch(40, 214, 12, 18, 'k') + wall(350, 262, 350, 46, 22) + wall(334, 270, 40, 84, 4) + roundArch(348, 214, 12, 18, 'k') +
    rep(7, (i) => { const x = 84 + i * 38.6, y = 256 + 32 * Math.sin((Math.PI * (x - 62)) / 276); return R(x - 14, y - 2, 28, 14, 't o', 7) + C(x + 9, y + 5, 3.4, 'w'); }) +
    rep(19, (i) => { const q = i / 18, x = 62 + q * 276, y = 250 + 32 * Math.sin(Math.PI * q); return E(x, y, 9.4, i % 2 ? 2.6 : 5.6, 'n o', Math.cos(Math.PI * q) * 16); }) +
    ship(82, 388, 0.72) + ship(204, 398, 0.78) + ship(330, 388, 0.72, { flip: true }) + ship(-60, 394, 0.78) + ship(470, 394, 0.78, { flip: true }) + ship(-200, 384, 0.72) + ship(610, 384, 0.72, { flip: true }),
  // Ships dragged over the hill behind Galata
  'pad-brodovi': () => R(-300, 250, 1000, 500, 'p') + G(waves(262, 1000, 7, 22), -300, 0) + P('M-300 250C-120 246-60 240-10 220 60 190 120 120 200 96 290 110 330 190 420 236 520 262 620 262 700 262V260H-300Z', 'l o') +
    P('M-300 700V404C-160 380-60 356 0 326 70 290 130 226 200 196 280 176 330 260 400 304 500 352 620 376 700 380V700Z', 'l o') + G(galata(), 204, 124, 1) + wall(118, 158, 58, 26, 5) + wall(234, 152, 58, 26, 5) +
    P('M-300 420C-160 398 20 366 122 282 176 226 236 224 280 256 330 296 356 330 420 352 520 372 620 380 700 384V800H-300Z', 'w o') +
    rep(16, (i) => { const [x, y] = [[-150, 398], [-112, 391], [-74, 382], [-36, 370], [2, 355], [36, 339], [68, 321], [98, 301], [126, 278], [152, 257], [182, 241], [214, 233], [246, 236], [276, 252], [304, 277], [332, 303]][i]; return G(R(-12, -5, 24, 10, 't o', 5), x, y + 8, 1, i < 9 ? -30 : i < 11 ? -16 : i < 13 ? 6 : 42); }) +
    P('M130 266L176 226', 'ln s3') + ship(62, 312, 0.74, { oars: false, rot: -33, bare: true }) + ship(300, 264, 0.6, { oars: false, rot: 41, bare: true }) + ship(-92, 380, 0.7, { oars: false, rot: -15, bare: true }) +
    rep(4, (i) => G(figure(0, 0, 0.5, { hat: i % 2 ? 'janissary' : 'turban', robe: ['k', 'm', 't', 'k'][i], trim: 'w', hold: P('M10-36L-30-18', 'ln s3') }), 168 + i * 25, [236, 230, 230, 234][i])) +
    P('M150 500C210 420 280 366 420 360 520 372 620 380 700 384V800H150Z', 'p o') + G(waves(388, 520, 5, 20), 230, 0) + ship(338, 392, 0.66, { flip: true }) + ship(520, 404, 0.7, { flip: true }) +
    rep(4, (i) => G(figure(0, 0, 0.66, { hat: ['turban', 'bare', 'turban', 'janissary'][i], beard: i % 2, robe: ['t', 'k', 'l', 'k'][i], trim: i === 3 ? 'r' : 'w', hold: i === 1 ? P('M20-34L44-86', 'ln s3') : '' }), 56 + i * 42, 398 + (i % 2) * 8)),
  // Mine and counter-mine under the wall
  'pad-tuneli': () => wall(-300, 132, 1000, 62, 60) + wall(176, 136, 76, 116, 5) + roundArch(196, 62, 14, 24, 'k') + roundArch(220, 62, 14, 24, 'k') + wall(-60, 136, 60, 100, 4) + wall(410, 136, 60, 100, 4) +
    P('M-300 132H700V800H-300Z', 'm o') + rep(26, (i) => { const x = -280 + ((i * 137) % 960), y = 156 + ((i * 53) % 230); return y > 190 && y < 340 ? '' : P(`M${x} ${y}q8-8 16 0`, 'ln s1'); }) +
    P('M-300 336V214H166C196 214 214 236 214 262V336Z', 'k o') + P('M700 336V226H262C236 226 226 244 226 268V336Z', 'k o') + P('M208 250l12 8-10 12 12 10-10 12 10 12-10 12 8 20h12V250Z', 'm o') +
    P('M-300 330H214M226 330H700', 'ln wl') +
    rep(3, (i) => R(-6 + i * 74, 222, 8, 110, 'w o') + R(-24 + i * 74, 214, 44, 9, 'w o')) + rep(2, (i) => R(296 + i * 80, 234, 8, 98, 'w o') + R(278 + i * 80, 226, 44, 9, 'w o')) +
    figure(36, 330, 0.86, { hat: 'bare', robe: 'w', trim: 't', hold: P('M24-30h26v18c-8 6-18 6-26 0Z', 't o') + P('M24-30q13-14 26 0', 'ln') }) + figure(112, 330, 0.86, { hat: 'hood', beard: 1, robe: 'l', trim: 'w', hold: pick }) + figure(178, 330, 0.86, { hat: 'bare', beard: 1, robe: 'w', trim: 'k', hold: pick }) +
    figure(268, 330, 0.86, { hat: 'helmet', beard: 1, robe: 't', trim: 'w', hold: torch, flip: true }) + figure(342, 330, 0.86, { hat: 'helmet', robe: 'm', trim: 'w', hold: P('M24-2V-100', 'ln wl') + P('M24-100l-5 14h10Z', 'w o') }) + figure(408, 330, 0.86, { hat: 'helmet', beard: 1, robe: 't', trim: 'w' }),
  // Last service in Hagia Sophia, 28 May
  'pad-noc': () => R(-300, -300, 1000, 1000, 'k') + P('M-10 800V170C-10 60 90-6 200-6S410 60 410 170V800Z', 'm o') + P('M56 800V196C56 106 120 58 200 58S344 106 344 196V800Z', 'p o') + rep(3, (i) => roundArch(132 + i * 50, 196, 36, 80, 'k')) + rep(3, (i) => star(150 + i * 50, 150 + (i % 2) * -6, 5, 'w')) +
    R(56, 206, 288, 12, 't o') + rep(4, (i) => R(74 + i * 78, 218, 18, 130, 'w o') + R(68 + i * 78, 214, 30, 10, 't o')) + R(172, 252, 56, 66, 'w o') + cross(200, 252, 1.7) + R(164, 246, 72, 8, 't o') +
    rep(2, (j) => G(P('M0-240V0M-40 0L0-34 40 0', 'ln') + E(0, 4, 44, 9, 'n o') + rep(5, (i) => flame(-36 + i * 18, 2 + (i % 2) * 7, 0.2)), 96 + j * 208, 112)) +
    rep(9, (i) => figure(-150 + i * 88, 372 + (i % 2) * 8, 0.8, { hat: ['hood', 'bare', 'veil'][i % 3], beard: i % 4 === 1 ? 1 : 0, robe: ['t', 'm', 'l'][i % 3], trim: 'w', hold: P('M0-40V-56', 'ln s3 wl') + flame(0, -55, 0.17) })) +
    figure(200, 392, 1.16, { hat: 'crown', beard: 1, robe: 'k', trim: 'r' }) +
    rep(8, (i) => figure(-196 + i * 114 + (i > 3 ? 0 : 0), 446, 1, { hat: ['bare', 'veil', 'hood', 'helmet'][i % 4], robe: ['k', 't', 'm'][i % 3], trim: 'w' })),
  // The marble emperor asleep under the walled-up Golden Gate
  'pad-mermerni': () => crescent(358, 62, 0.9) + star(330, 26, 6) + star(40, 60, 6) + wall(-300, 178, 1000, 60, 60) +
    wall(84, 182, 62, 142, 4) + wall(254, 182, 62, 142, 4) + R(146, 72, 108, 110, 'w o') + R(142, 62, 116, 12, 't o') + roundArch(178, 182, 44, 88, 'm o') + rep(7, (i) => P(`M178 ${172 - i * 11}h44M${190 + (i % 2) * 8} ${172 - i * 11}v-10`, 'ln s1')) + roundArch(153, 182, 18, 52, 'm o') + roundArch(229, 182, 18, 52, 'm o') +
    P('M-300 182H700V800H-300Z', 'l o') + P('M20 372C-10 300 40 226 120 224 190 206 300 212 352 250 400 292 392 350 380 372Z', 'k o') + rep(6, (i) => P(`M${84 + i * 46} ${[232, 222, 217, 216, 222, 236][i]}l6 ${18 + (i % 2) * 8} 6-${18 + (i % 2) * 8}`, 'l o')) +
    R(66, 334, 268, 34, 'w o') + rep(5, (i) => roundArch(82 + i * 50, 366, 34, 26, 'p o')) + P('M66 334L88 312H312L334 334Z', 'p o') +
    G(P('M-6-13C40-24 110-22 176-16L186-22V22L176 16C110 22 40 24-6 13Z', 'w o') + P('M20-14C60-20 130-16 172-10M20 14C60 20 130 16 172 10M30 0H168', 'ln s1') + P('M8-15L56-4V4L8 15', 'ln') + P('M50-9H64V9H50Z', 'w o') + P('M58 0H168', 'ln s3 rl') + P('M66-10V10', 'ln s3 rl') +
      G(head('bare', { beard: 2 }).replace(/class="m o"/g, 'class="w o"') + P('M-12-9L-15-26-7-19 0-30 7-19 15-26 12-9Z', 'w o'), -18, 0, 1.05, -90), 124, 310) +
    G(P('M0 0C-30-34-34-70-14-92-8-66 2-44 0 0Z', 'w o') + P('M0-8C-18-40-20-62-14-82', 'ln s1'), 338, 332, 0.9, 20) + figure(356, 368, 0.8, { hat: 'bare', robe: 'w', trim: 'l', halo: true }),
  'pad-grad-pre': () => city(false),
  'pad-grad-posle': () => crescent(60, 60, 1) + city(true),
};
