// The tile wall. A tile is 200 x 200 and joins its neighbours without a gap: corners form whole rosettes.
import { P, C, R, G, E, T, rep, roundArch, rosette, tulip, carnation, saz, bud, arch, dome, crescent, star, cat, waves, galley, crenels, bricks, stem, portrait } from './svg.js';
import { placeArt } from './places.js';

const at = (inner, s = 1, y = 128) => G(inner, 100, y, s);
export const EMBLEMS = {
  imena: () => rep(3, (i) => { const x = 28 + i * 50; return arch(x, 128, 44, 84, ['p o', 't o', 'k o'][i]); }) + G(waves(0, 26, 3, 9).replace(/d="M(0|-13)/g, 'd="M0'), 37, 90) + G(P('M0-24V24M-15-7H15', 'ln wl s3'), 100, 98) + crescent(146, 98, 0.72, 'w o'),
  hagia: () => at(placeArt('hagia'), 1.05),
  hipodrom: () => at(placeArt('hipodrom'), 0.98),
  opsada: () => R(36, 60, 128, 30, 'w o') + crenels(36, 60, 128, 9, 8) + bricks(36, 90, 128, 30) + R(52, 34, 24, 56, 'w o') + crenels(50, 34, 28, 7, 4) + R(124, 34, 24, 56, 'w o') + crenels(122, 34, 28, 7, 4) + G(P('M-40-10L34-20V12L-40 8C-48 6-48-8-40-10Z', 'k o') + R(-24, -13, 7, 24, 't o') + R(8, -18, 7, 30, 't o') + C(-20, 16, 11, 'w o') + C(12, 16, 11, 'w o') + C(50, -4, 7, 'r o'), 92, 106),
  sinan: () => at(dome(0, -22, 40, { drum: 14, ribs: 5 }) + P('M-58 0H58V-22H-58Z', 'w o') + rep(7, (i) => arch(-52 + i * 15, 0, 11, 17, 'k')), 1) + P('M100 34L64 126M100 34L136 126', 'ln s3 rl') + C(100, 34, 6, 'r o'),
  topkapi: () => at(placeArt('topkapi'), 1.08),
  carsija: () => P('M58 78H134C134 104 122 122 96 122 70 122 58 104 58 78Z', 'w o') + P('M133 84C152 80 154 104 128 106', 'ln s3') + P('M62 92H130', 'ln') + tulip(96, 119, 0.4) + E(96, 126, 48, 6, 't o') + E(96, 78, 38, 6, 'k o') + P('M82 66C74 56 90 50 82 38M98 66C90 54 106 48 98 32M114 66C106 56 122 50 114 38', 'ln tl s3'),
  lale: () => stem('M100 130C100 110 100 96 100 84M98 130C84 118 70 108 64 92M102 130C116 118 130 108 136 92') + saz(94, 130, 0.62, -34, true) + saz(106, 130, 0.62, 34) + tulip(100, 90, 1) + tulip(64, 96, 0.72, -20, 'k') + tulip(136, 96, 0.72, 20, 'k'),
  bosfor: () => P('M20 40C48 44 44 70 60 84 70 96 58 116 62 134H20ZM180 34C150 40 158 62 144 78 130 94 146 112 138 134H180Z', 't o') + G(galley(0, 0, 0.62, { sail: 'r' }), 100, 104) + waves(122, 60, 2, 8).replace(/d="M(0|-13)/g, 'd="M68') + dome(38, 64, 9, { ribs: 1, c: 'w', ts: 0.6 }) + dome(162, 58, 9, { ribs: 1, c: 'w', ts: 0.6 }),
  legende: () => at(placeArt('devojacka'), 1.02, 120),
  republika: () => G(rep(16, (i) => G(P('M0-44L-5-60H5Z', i % 2 ? 'k' : 't'), 100, 82, 1, i * 22.5)) + C(100, 82, 41, 'r o') + crescent(90, 82, 1.2, 'w o') + star(116, 82, 11, 'w o'), 6, 2, 0.94),
  macke: () => cat(98, 130, 1.12, { c: 'm' }),
  mapa: () => rep(8, (i) => G(P('M0 0L-7-14 0-48 7-14Z', i % 2 ? 'm o' : i ? 'w o' : 'r o'), 100, 82, i % 2 ? 0.7 : 1.05, i * 45)) + C(100, 82, 8, 'w o'),
  loza: () => stem('M100 132V52M100 112C76 108 66 96 62 84M100 112C124 108 134 96 138 84M100 86C84 82 78 72 76 60M100 86C116 82 122 72 124 60') + C(100, 44, 13, 'r o') + C(60, 78, 11, 'w o') + C(140, 78, 11, 'w o') + C(75, 52, 9, 't o') + C(125, 52, 9, 't o') + saz(98, 132, 0.4, -50, true) + saz(102, 132, 0.4, 50),
  srbija: () => G(P('M-40 0L-48-46-24-22 0-56 24-22 48-46 40 0Z', 't o') + R(-40, 0, 80, 12, 'w o') + C(-48, -50, 5, 'r o') + C(48, -50, 5, 'r o') + C(0, -61, 6, 'r o') + rep(5, (i) => P(`M${-28 + i * 14} 1l5 5-5 5-5-5Z`, i % 2 ? 'k' : 'r')), 100, 100),
  rute: () => P('M50 122C90 128 60 88 100 90 142 92 108 52 150 46', 'ln s3 dash') + [[50, 122, 'w o'], [100, 90, 't o'], [150, 46, 'r o']].map(([x, y, c]) => P(`M${x} ${y - 13}l13 13-13 13-13-13Z`, c)).join('') + bud(66, 74, 0.8, -20) + bud(134, 118, 0.8, 30),
  reci: () => P('M34 44H112V96H80L58 118V96H34Z', 'w o') + P('M126 66H166V112H154V132L132 112H92L104 96H126Z', 't o') + rep(3, (i) => C(54 + i * 19, 70, 5.500, ['r o', 'k', 'k'][i])) + P('M112 98C118 92 124 104 130 98S142 92 150 98', 'ln wl s3'),
  hrana: () => E(100, 122, 68, 14, 't o') + E(100, 118, 54, 9, 'w o') + [[70, 100, 0], [130, 100, 0], [100, 66, 1]].map(([x, y, top]) => G(P('M-32-4V12L0 28 32 12V-4L0 12Z', 'm o') + P('M0 12V28M-32 4L0 20 32 4', 'ln') + P('M0-20L32-4 0 12-32-4Z', 'w o') + rep(3, (i) => C(-9 + i * 9, -4 + (i % 2) * 3 - 1, 3.4, top ? 'r' : 't')), x, y)).join(''),
  janicari: () => P('M66 118L68 66C78 34 124 36 142 72 152 92 156 112 152 130 138 122 128 112 122 98V118Z', 'w o') + P('M88 44C112 48 132 76 142 118', 'ln s1') + R(62, 102, 66, 22, 'k o') + rep(3, (i) => rosette(76 + i * 19, 113, 7, 6, 'w', 'm', 'r')) + P('M95 104V74', 'ln s3') + E(95, 62, 9, 14, 'm o') + E(95, 62, 4.5, 8.5, 'w'),
  zene: () => P('M52 118L44 64 70 88 100 44 130 88 156 64 148 118Z', 't o') + R(50, 114, 100, 14, 'k o') + rep(5, (i) => C(62 + i * 19, 121, 3.4, 'w')) + C(100, 44, 6, 'r o') + C(44, 63, 5, 'w o') + C(156, 63, 5, 'w o') + G(R(-22, -14, 44, 28, 'w o') + P('M-22-14L0 4 22-14', 'ln') + C(0, 4, 5, 'r o'), 100, 95),
  orijent: () => P('M40 116L28 132H58Z', 'r o') + R(48, 76, 62, 38, 'k o', 7) + P('M58 76L54 52H78L74 76Z', 'k o') + R(50, 46, 32, 8, 't o') + R(108, 58, 38, 56, 't o') + R(116, 66, 22, 20, 'w o') + R(103, 50, 50, 9, 'k o') + C(48, 92, 6, 'w o') + R(46, 112, 102, 8, 'm o') + [[66, 122], [94, 122], [130, 122]].map(([x, y]) => C(x, y, 11, 'w o') + C(x, y, 3, 'k')).join('') + P('M66 122H130', 'ln s3') + [[72, 36, 6], [88, 30, 8], [108, 32, 10]].map(([x, y, r]) => C(x, y, r, 'w o')).join(''),
  hamam: () => P('M44 124V96H156V124Z', 'w o') + P('M50 96C50 60 74 44 100 44 126 44 150 60 150 96Z', 'k o') + rep(3, (k) => rep(3 + k * 2, (i) => star(100 + (i - 1 - k) * 17, 58 + k * 14, 5.5, 'w', 6))) + arch(86, 124, 28, 26, 't o') + rep(2, (i) => P(`M${64 + i * 72} 118c-5-5 5-9 0-15`, 'ln tl')) + P('M92 44H108L105 34H95Z', 'r o'),
  voda: () => R(38, 74, 124, 54, 'w o') + rep(3, (i) => roundArch(46 + i * 38, 128, 30, 38, 'k o')) + R(32, 62, 136, 13, 't o') + P('M40 68q8-5 15 0t15 0 15 0 15 0 15 0 15 0 15 0 15 0', 'ln wl') + P('M100 22C90 36 86 42 86 48A14 14 0 0 0 114 48C114 42 110 36 100 22Z', 'm o') + rep(3, (i) => C(61 + i * 38, 84, 3.6, 'r')),
  kviz: () => P('M76 66C74 36 128 34 126 66 124 84 100 84 100 106', 'ln s3 q') + C(100, 124, 7, 'r o') + saz(74, 66, 0.4, -130, true) + bud(134, 106, 0.9, 40, 't') + bud(66, 106, 0.9, -40, 't'),
  sajt: () => P('M100 52C80 40 56 42 42 48V118C58 112 82 112 100 124 118 112 142 112 158 118V48C144 42 120 40 100 52Z', 'w o') + P('M100 52V124', 'ln') + rep(3, (i) => P(`M54 ${66 + i * 14}C66 ${63 + i * 14} 78 ${64 + i * 14} 88 ${70 + i * 14}M146 ${66 + i * 14}C134 ${63 + i * 14} 122 ${64 + i * 14} 112 ${70 + i * 14}`, 'ln s1')),
};
const corner = (x, y, inv) => rosette(x, y, 27, 8, inv ? 'w' : 'k', inv ? 'm' : 't', 'r');
// kind "story" is drawn on white, "section" on cobalt
export const tile = (emblem, label, kind = 'story') => {
  const inv = kind === 'section';
  const edge = [[100, 0, 0], [100, 200, 0], [0, 100, 90], [200, 100, 90]].map(([x, y, r]) => G(P('M0-9L22 0 0 9-22 0Z', inv ? 'm o' : 'l o') + C(0, 0, 3, inv ? 'w' : 'k'), x, y, 1, r)).join('');
  return `<svg class="tile ${kind}" viewBox="0 0 200 200" aria-hidden="true">${R(0, 0, 200, 200, inv ? 'k' : 'w')}${P('M34 8H70M130 8H166M34 192H70M130 192H166M8 34V70M8 130V166M192 34V70M192 130V166', inv ? 'ln wl s1' : 'ln s1')}${edge}${corner(0, 0, inv)}${corner(200, 0, inv)}${corner(0, 200, inv)}${corner(200, 200, inv)}<g class="emblem">${(EMBLEMS[emblem] || EMBLEMS.lale)()}</g>${P('M22 162L36 143H164L178 162 164 181H36Z', inv ? 'w o' : 'k o band')}${T(100, 171.5, label, 26, inv ? 'k' : 'w')}</svg>`;
};
// Pure ornament that completes the last row of the wall
export const filler = (i) => {
  const flower = [tulip(100, 104, 1.25), carnation(100, 104, 1.35), rosette(100, 100, 44, 8, 'k', 't', 'r')][i % 3];
  const leaves = i % 3 === 2 ? '' : stem('M100 156V96') + saz(94, 156, 0.85, -48, true) + saz(106, 156, 0.85, 48);
  return `<svg class="tile" viewBox="0 0 200 200" aria-hidden="true">${R(0, 0, 200, 200, 'p')}${leaves}${flower}${corner(0, 0)}${corner(200, 0)}${corner(0, 200)}${corner(200, 200)}</svg>`;
};
// Epoch motifs for the time slider and the story covers
export const EPOCH = {
  vizantion: () => G(waves(0, 52, 3, 11).replace(/d="M(0|-13)/g, 'd="M0'), -26, -8),
  vizantija: () => rosette(0, 0, 27),
  osmansko: () => carnation(0, 26, 1, 0),
  lala: () => tulip(0, 30, 1),
  republika: () => star(0, 0, 26, 'r o'),
};
export const epochMotif = (e) => `<svg class="art epoch" viewBox="-32 -32 64 64" aria-hidden="true">${(EPOCH[e] || EPOCH.osmansko)()}</svg>`;
export { bustArt as personArt } from './bust.js';
// Arch panel used on story covers: border, spandrels with saz leaves
export const coverArt = (emblem) => `<svg class="art cover-art" viewBox="0 0 400 400" aria-hidden="true">${R(0, 0, 400, 400, 'k')}` +
  `${P('M12 12H388V388H12ZM20 20H380V380H20Z', 'ln wl s1')}${G(saz(0, 0, 1.15, 128, false, 'm'), 52, 40)}${G(saz(0, 0, 1.15, -128, true, 'm'), 348, 40)}${rosette(46, 150, 15, 8, 'w', 'm')}${rosette(354, 150, 15, 8, 'w', 'm')}` +
  `${P('M78 372V214C78 130 130 96 200 40 270 96 322 130 322 214V372Z', 't o')}${P('M90 372V218C90 142 138 108 200 58 262 108 310 142 310 218V372Z', 'w o')}` +
  `${G((EMBLEMS[emblem] || EMBLEMS.lale)(), 36, 154, 1.64)}</svg>`;
