// Portraits with the one thing each person is remembered by: Osman's tree, Sinan's dividers, Hezarfen's wings.
// Extends portrait() from svg.js through look.cap (own hats), look.with, look.hair, look.beardc, look.moustache; other screens ignore the extra keys.
import { P, C, E, R, G, rep, archPath, head, tulip, bud, saz, star } from '../art/svg.js';

const beardIn = (h, c) => (c ? h.replace(/class="m o"(?= d="M-10 2C)/, `class="${c} o"`) : h);
// Hats that svg.js does not have. Same origin as head(): centre of the face.
const HATS = {
  tall: () => P('M3-34C-1-52 4-62 13-63 9-56 9-46 9-34Z', 'k') + P('M10-32C10-46 16-53 23-53 18-47 16-40 15-31Z', 't o') + P('M-19-9C-27-24-17-45 0-45 17-45 27-24 19-9 8-4-8-4-19-9Z', 'w o') + P('M-21-15C-10-30 4-39 12-41M-18-9C-4-20 12-29 22-27', 'ln s1') + C(8, -30, 4.500, 'r o') + C(8, -20, 2.6, 't o'),
  cone: () => P('M-10-8L-5-44C-2-48 2-48 5-44L10-8C4-12-4-12-10-8Z', 'w o') + P('M-8-22H8M-9-16H9', 'ln s1') + C(0, -34, 2.6, 't o') + C(0, -13, 2.6, 'k'),
  diadem: () => P('M-13-6L-15-22-8-16-5-28 0-20 5-28 8-16 15-22 13-6C5-11-5-11-13-6Z', 't o') + C(0, -13, 2.8, 'r o') + C(-7, -11, 1.6, 'w') + C(7, -11, 1.6, 'w'),
  sidepart: () => P('M-10.500-2C-14-14-8-21 1-20 11-21 14-12 10.500-2 10-9 7-12 2-12-3-9-9-9-10.500-2Z', 'm o') + P('M-6-17C-1-19 5-18 9-13', 'ln s1'),
  plume: () => P('M7-30C6-46 14-56 22-56 18-50 17-40 12-30Z', 'k') + C(8, -29, 3, 'r o'),
  mitre: () => P('M-11-5V-26C-6-31 6-31 11-26V-5C4-9-4-9-11-5Z', 'w o') + P('M0-26V-12M-5-20H5', 'ln'),
};
const SCALE = { bigturban: 1.26, tall: 1.2, cone: 1.3, diadem: 1.35, mitre: 1.35, janissary: 1.3 }; // tall hats must stay inside the arch
const suit = (tie = '') => P('M10 118C12 97 26 89 40 86L50 106 60 86C74 89 88 97 90 118Z', 'k o') + P('M41 86L50 110 59 86 56 118H44Z', 'w o') + P('M40 86L31 98 40 103 48 118M60 86L69 98 60 103 52 118', 'ln wl') + tie;
const uniform = () => G(R(-9, -3, 18, 6, 'w o', 3), 24, 95, 1, -16) + G(R(-9, -3, 18, 6, 'w o', 3), 76, 95, 1, 16) + rep(3, (i) => C(50, 97 + i * 8, 1.8, 'w'));
const THING = {
  tree: () => P('M50 118V99M50 113C44 111 40 108 39 104M50 113C56 111 60 108 61 104', 'ln wl s3') + C(50, 96, 5.500, 'l o') + C(38, 101, 5, 'l o') + C(62, 101, 5, 'l o'),
  bolt: () => P('M54 90L42 105H49L45 118 59 101H51Z', 'w o'),
  rose: () => P('M28 118C27 108 26 102 25 96', 'ln tl s3') + C(25, 91, 7, 'r o') + P('M21 91C22 86 28 86 29 91 28 95 23 95 23 91', 'ln wl s1') + P('M27 108C34 106 36 102 36 99 30 100 27 103 27 108Z', 't o') + P('M22 118C20 110 30 108 36 113L38 118Z', 'w o'),
  cintamani: () => [[26, 106], [74, 106]].map(([x, y]) => C(x - 4, y + 3, 3, 'w') + C(x + 4, y + 3, 3, 'w') + C(x, y - 4, 3, 'w')).join('') + P('M18 116q4-3 8 0t8 0M66 116q4-3 8 0t8 0', 'ln wl s1'),
  bow: () => P('M76 118C92 106 92 92 78 82', 'ln s3') + P('M76 118L78 82', 'ln s1') + P('M58 101H94M94 101L88 97M94 101L88 105', 'ln'),
  book: () => P('M24 104L50 108 76 104V119L50 122 24 119Z', 'w o') + P('M50 108V120M30 109L45 111M55 111L70 109M30 113L45 115M55 115L70 113', 'ln s1'),
  dividers: () => P('M78 78L68 116M78 78L90 116', 'ln s3 rl') + C(78, 77, 4.500, 'r o') + P('M72 102Q79 97 86 102', 'ln rl') + P('M10 119C8 108 14 104 20 106L26 119Z', 'n'),
  wings: () => [1, -1].map((s) => G(P('M12 32C28 4 44 2 47-8 50 14 47 34 40 48 36 42 34 44 32 52 28 44 25 46 22 54 19 46 15 44 12 46Z', 'w o') + P('M18 34C28 20 38 14 44 8M22 42C32 28 40 22 46 18', 'ln s1'), 50, 66, 1, 0, s < 0)).join(''),
  ball: () => C(50, 105, 13, 'k o') + P('M42 101C44 96 48 95 52 95', 'ln wl') + E(36, 110, 6, 4.500, 'w o', 40) + E(64, 110, 6, 4.500, 'w o', -40),
  tulip: () => tulip(24, 118, 0.52, -6),
  flute: () => P('M36 117L86 79', 'ln s3') + rep(4, (i) => C(48 + i * 7, 108 - i * 5.4, 1.4, 'w')) + P('M60 112C58 104 66 98 72 101L74 110Z', 'w o'),
  mace: () => P('M80 116V92', 'ln s3') + C(80, 86, 8, 'm o') + P('M80 78V94M72 86H88M75 80L85 92M85 80L75 92', 'ln s1'),
  coins: () => rep(3, (i) => C(22 + i * 4, 113 - i * 9, 5, 'l o') + P(`M${20 + i * 4} ${113 - i * 9}h4`, 'ln s1')) + P('M74 112C80 104 92 104 94 110L86 112 94 117C88 121 78 118 74 112Z', 'm o'),
  palette: () => P('M64 112C62 100 78 96 86 103 92 110 84 119 74 119 70 118 74 114 70 113 67 113 65 114 64 112Z', 'w o') + C(75, 104, 2.4, 'k') + C(82, 107, 2.4, 't') + C(82, 113, 2.4, 'r') + P('M70 116L94 88', 'ln'),
  pearls: () => rep(7, (i) => C(38 + i * 4, 90 + Math.sin((i / 6) * Math.PI) * 9, 2.2, 'w o')) + rep(9, (i) => C(34 + i * 4, 94 + Math.sin((i / 8) * Math.PI) * 15, 2.2, 'w o')),
  letter: () => R(60, 100, 26, 18, 'w o') + P('M60 100L73 110 86 100', 'ln') + C(73, 110, 2.6, 'r'),
  keys: () => P('M74 118V100M74 106H80M74 111H79', 'ln wl') + C(74, 95, 5, 'n o'),
  bridge: () => P('M58 118V104C66 98 84 98 92 104V118H86C86 108 78 108 78 118H72C72 108 64 108 64 118Z', 'w o'),
  city: () => P('M58 119V106H63V101H68V106H72V96L77 90 82 96V106H87V101H92V119Z', 'w o') + P('M74 119V112C74 108 80 108 80 112V119', 'k'),
  blindfold: () => P('M34 55C42 58 58 58 66 55V64C58 67 42 67 34 64Z', 'w o') + P('M66 58L74 66M66 61L71 71', 'ln s3 wl') + P('M66 57L75 65M66 63L72 72', 'ln s1'),
  pen: () => P('M62 119C70 104 80 92 94 82 92 98 82 108 66 116Z', 'w o') + P('M62 119C72 106 82 96 90 88', 'ln s1'),
  cross: () => P('M77.500 118V100H70V95H77.500V86H82.500V95H90V100H82.500V118Z', 'w o'),
  dome: () => P('M60 118V110H92V118Z', 'w o') + P('M62 110C62 96 72 94 76 89 80 94 90 96 90 110Z', 't o') + P('M76 89V84', 'ln'),
  sash: () => P('M24 92L74 118H60L18 97Z', 'r o'),
  star: () => star(74, 103, 7, 'w o'),
  whip: () => P('M80 119C76 100 96 104 88 86 84 78 92 76 95 80', 'ln s3'),
  leaf: () => saz(76, 119, 0.4, 20, false, 'l'),
  bud: () => bud(76, 114, 0.7, 14),
};
export const bust = (p = {}, frame = true) => {
  const { hat = 'turban', beard = 0, cap, robe = 'k', trim = 't', bg = 'p', c = 'k', halo = false, moustache, hair, beardc, brows } = p;
  const things = [].concat(p.with || []);
  const own = HATS[cap];
  const base = own ? (['cone', 'diadem'].includes(cap) ? 'veil' : 'none') : hat;
  let h = beardIn(head(base, { beard, c }), beardc);
  if (hair) h = h.replace(/(<ellipse class="w o")/, `${P('M-13 24C-20 6-15-18 0-18 15-18 20 6 13 24 9 18 9 4 8-6H-8C-9 4-9 18-13 24Z', `${hair} o`)}$1`);
  if (base === 'veil' && own) h = h.replace(/<path class="t o" d="M-11-7C.*?\/>/, '').replace(/<circle class="r"[^>]*\/>/, '');
  if (own) h += own();
  if (!cap && hat === 'bigturban' && things.includes('plume')) h += HATS.plume();
  if (moustache) h += P('M0 4C-4 2-9 3-13 8-8 8-4 8 0 6 4 8 8 8 13 8 9 3 4 2 0 4Z', `${moustache} o`);
  if (brows) h += P('M-8.500-6.500H-2M2-6.500H8.500', 'ln');
  const behind = things.filter((t) => t === 'wings').map((t) => THING[t]()).join('');
  const front = things.filter((t) => t !== 'wings' && t !== 'suit' && THING[t]).map((t) => THING[t]()).join('');
  return (frame ? P(archPath(4, 118, 92, 114), `${bg} o`) : '') + (halo ? C(50, 60, 29, bg === 'l' ? 'p o' : 'l o') : '') + behind +
    (things.includes('suit') ? suit(P('M47 92H53L54 114 50 119 46 114Z', 'r o')) : P('M10 118C12 96 26 88 40 86H60C74 88 88 96 90 118Z', `${robe} o`) + P('M42 85L50 104 58 85 64 118H36Z', `${trim} o`) + (things.includes('uniform') ? uniform() : C(50, 108, 2, 'w'))) +
    G(h, 50, 66, SCALE[cap || hat] || 1.45) + front;
};
export const bustArt = (look) => `<svg class="art portrait" viewBox="0 -8 100 128" aria-hidden="true">${bust(look)}</svg>`;
