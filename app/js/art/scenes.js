// Illustrations for slides. Every scene is 400 x 400 on pale sky.
import { svg, P, C, E, R, G, T, rep, dome, halfDome, minaret, windows, roundArch, arch, crenels, bricks, cypress, house, waves, sea, sun, crescent, star, galley, ferry, gull, figure, head, portrait, cat, tulip, carnation, saz, rosette, bud, stem, alem, cross } from './svg.js';
import { placeArt } from './places.js';

const ground = (y = 330, c = 'l o') => R(-300, y, 1000, 500, c);
const part = (i, inner) => `<g data-part="${i}">${inner}</g>`;

// Hagia Sophia from the south-west. mode: church | mosque
const hagia = (mode) => {
  const top = mode === 'church' ? 'cross' : 'alem';
  const wall = mode === 'church' ? 'w' : 'p';
  return ground(320) + (mode === 'mosque' ? minaret(52, 322, 190, { w: 15 }) + minaret(348, 322, 190, { w: 15 }) + minaret(92, 318, 158, { w: 11 }) + minaret(308, 318, 158, { w: 11 }) : cypress(50, 322, 90) + cypress(350, 322, 90)) +
    halfDome(150, 216, 58, -1, mode === 'church' ? 'm' : 'l') + halfDome(250, 216, 58, 1, mode === 'church' ? 'm' : 'l') +
    dome(200, 194, 74, { drum: 20, flat: 0.62, ribs: 7, top, ts: 1.7, c: 't' }) +
    P('M112 320V212L132 192H268L288 212V320Z', `${wall} o`) + P('M144 268A56 56 0 0 1 256 268Z', 'w o') + windows(160, 256, 5, 10, 20, 7) + P('M112 270H288', 'ln') +
    P('M112 320H70L82 236 112 216ZM288 320H330L318 236 288 216Z', `${mode === 'church' ? 'w' : 'r'} o`) + windows(125, 312, 2, 12, 24, 8, 'm') + windows(245, 312, 2, 12, 24, 8, 'm') + arch(186, 320, 28, 40, 'k') + P('M20 322H380', 'ln s3');
};
// Cutaway of Hagia Sophia; every group can be tapped
const presek = () => ground(338) +
  part(3, P('M22 338V214C22 186 58 172 92 170V338ZM378 338V214C378 186 342 172 308 170V338Z', 'l o') + windows(36, 236, 3, 10, 20, 8) + windows(320, 236, 3, 10, 20, 8) + P('M30 338V270H92M370 338V270H308', 'ln')) +
  part(4, rep(4, (i) => R(98 + i * 58 + (i > 1 ? 14 : 0), 250, 12, 84, 't o') + R(94 + i * 58 + (i > 1 ? 14 : 0), 242, 20, 9, 'w o') + R(94 + i * 58 + (i > 1 ? 14 : 0), 330, 20, 8, 'w o')) + rep(3, (i) => P(`M${104 + i * 63 + (i ? 3 : 0)} 242A${29} 26 0 0 1 ${163 + i * 63 + (i ? 3 : 0)} 242`, 'ln s3'))) +
  part(2, P('M122 134H278C262 150 236 186 200 186 164 186 138 150 122 134Z', 'r o') + P('M122 134C104 150 94 178 92 214H106C110 184 122 162 140 152ZM278 134C296 150 306 178 308 214H294C290 184 278 162 260 152Z', 'r o') + P('M106 214C110 180 128 160 144 156 164 172 180 186 200 186 220 186 236 172 256 156 272 160 290 180 294 214', 'ln')) +
  part(1, R(122, 112, 156, 22, 'w o') + rep(13, (i) => roundArch(127 + i * 11.4, 131, 7, 15, 'k'))) +
  part(0, P('M122 112C122 58 164 34 200 34 236 34 278 58 278 112Z', 't o') + rep(7, (i) => P(`M${142 + i * 19.3} 112Q${150 + i * 16.6} 64 200 34`, 'ln wl')) + cross(200, 34, 1.4)) +
  figure(200, 338, 0.34, { robe: 'k', hat: 'bare' }) + P('M10 339H390', 'ln s3');

export const SCENES = {
  'aja-sofija-presek': presek,
  'aja-sofija-crkva': () => sun(330, 76, 24) + hagia('church'),
  'aja-sofija-dzamija': () => crescent(336, 74, 1.1) + star(352, 74, 8) + hagia('mosque'),
};
export const scene = (id) => svg((SCENES[id] || (() => T(200, 200, '?', 90)))(), 400, 400, 'scene');
