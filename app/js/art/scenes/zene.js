// The women who ruled: a wedding nobody expected, letters, a carriage from England, a curtain and a mosque that waited.
import { P, C, E, R, G, T, rep, archPath, crescent, bricks, cypress, figure, rosette, tulip, waves, crenels, placeArt, ground, part, label } from '../kit.js';

const room = (c = 'p') => R(-300, -300, 1000, 1000, c);
const niches = (y, h, c = 'w o') => rep(7, (i) => P(archPath(-144 + i * 104, y, 88, h), c));
const lady = (x, y, s = 1, o = {}) => figure(x, y, s, { hat: 'veil', robe: 't', trim: 'w', ...o });
const crownLady = (x, y, s = 1, o = {}) => figure(x, y, s, { hat: 'crown', robe: 'k', trim: 'l', ...o });
const letter = (x, y, s = 1, rot = 0) => G(R(-34, -24, 68, 48, 'w o') + P('M-34-24L0 6 34-24', 'ln') + C(0, 6, 8, 'r o'), x, y, s, rot);

// ---------- Who is who ----------
const kosu = () => room() + niches(322, 250) + ground(322, 't o') + R(140, 268, 120, 60, 'l o') + R(124, 300, 152, 28, 'l o') +
  part(0, figure(200, 278, 1.75, { hat: 'veil', robe: 'k', trim: 'r' }) + P('M176 92L182 74 191 86 200 68 209 86 218 74 224 92Z', 't o')) +
  part(1, figure(92, 350, 1.5, { hat: 'crown', robe: 't', trim: 'w' })) +
  part(2, figure(314, 350, 1.5, { hat: 'bigturban', robe: 'm', trim: 'w', flip: true }) + G(C(0, 0, 11, 'n o') + P('M0 11V48M0 34H11M0 45H9', 'ln s3'), 352, 270)) +
  part(3, figure(24, 384, 1.35, { hat: 'hood', robe: 'w', trim: 'k' }) + letter(46, 326, 0.62, -8));

// ---------- The wedding ----------
const svadba = () => room() + R(-300, -300, 1000, 330, 'w o') + niches(318, 264) + rep(9, (i) => G(P('M0-60V0', 'ln') + P('M-9 0H9L5 16H-5Z', 't o') + P('M0 2C-4 8-3 12 0 13 3 12 4 8 0 2Z', 'w'), -40 + i * 60, 40 + (i % 2) * 22)) + ground(318) +
  P('M96 400L132 318H268L304 400Z', 'k o') + P('M118 400L148 318H252L282 400Z', 'm o') +
  figure(158, 362, 1.8, { hat: 'bigturban', beard: 2, robe: 'k', trim: 'l' }) + figure(242, 362, 1.8, { hat: 'crown', robe: 'r', trim: 'w', flip: true }) + figure(44, 340, 1.15, { hat: 'turban', beard: 1, robe: 't', trim: 'w' }) + figure(356, 340, 1.15, { hat: 'veil', robe: 't', trim: 'w', flip: true }) + tulip(94, 330, 0.9) + tulip(306, 330, 0.9);

// ---------- A letter to the front ----------
const pismo = () => room() + P('M-300 210C-180 120-60 150 20 206V700H-300Z', 'l o') + R(196, -300, 600, 640, 'w o') + P(archPath(214, 320, 172, 270), 'p o') + rep(5, (i) => P(`M${232 + i * 34} 320V${i % 4 ? 110 : 160}`, 'ln s1')) + ground(320, 't o') +
  G(P('M-70 0L0-96 70 0Z', 'w o') + P('M-22 0L0-60 22 0Z', 'k o') + P('M0-96V-120', 'ln s3') + P('M0-120H26L18-111 26-102H0Z', 'r o'), 46, 236) + G(P('M-34 0L0-46 34 0Z', 'w o') + P('M-10 0L0-26 10 0Z', 'k o'), 136, 236) +
  crownLady(306, 372, 2, { flip: true }) + R(196, 330, 72, 9, 'k o') + P('M204 339V384M260 339V384', 'ln s3') + G(P('M0 0C10-30 30-42 40-44 36-26 22-6 4 2Z', 'w o') + P('M0 2L30-34', 'ln s1'), 252, 322) + R(206, 322, 44, 7, 'w o') + letter(150, 128, 1, -14) + P('M196 158C214 178 220 210 222 250', 'ln s1 dash') + P('M112 140C84 150 74 160 66 174', 'ln s1 dash');

// ---------- Soup for five hundred ----------
const corba = () => room('w') + niches(306, 230, 'p o') + ground(306) +
  G(P('M-78-70H78C88-16 56 12 0 12-56 12-88-16-78-70Z', 'k o') + E(0, -70, 78, 18, 'm o') + E(0, -68, 64, 12, 'w o') + P('M-60 14L-72 34M60 14L72 34M0 16V36', 'ln s3'), 270, 344, 0.9) + rep(2, (i) => P(`M${256 + i * 34} 262c-9-10 9-18 0-30-8-10 6-16 0-26`, 'ln tl s3')) +
  figure(364, 360, 1.6, { hat: 'hood', robe: 't', trim: 'w', flip: true }) + P('M338 254L300 268', 'ln s3 cut') + [[24, 'hood', 'w', 1.35], [74, 'veil', 'm', 1.2], [118, 'bare', 'w', 0.85], [160, 'turban', 'l', 1.35]].map(([x, hat, robe, s], i) => figure(x, 366, s, { hat, robe, trim: 'k' }) + P(`M${x - 11} ${366 - 44 * s}H${x + 11}C${x + 10} ${366 - 34 * s} ${x - 10} ${366 - 34 * s} ${x - 11} ${366 - 44 * s}Z`, `${i === 2 ? 'r' : 'w'} o`)).join('') + rep(4, (i) => E(196 + (i % 2) * 24, 372 - (i > 1 ? 13 : 0), 15, 8, 'w o'));

// ---------- What did the queen of England send ----------
const wheel = (x, y, r) => C(x, y, r, 'w o') + rep(4, (i) => P(`M0 ${-r}V${r}`, 'ln', ` transform="translate(${x} ${y}) rotate(${i * 45})"`)) + C(x, y, 5, 'k');
const poklon = () => room() + niches(326, 268) + ground(326, 't o') + crownLady(54, 326, 1.55, { robe: 'w', trim: 'k' }) + E(54, 218, 25, 7, 'w o') + figure(350, 326, 1.55, { hat: 'veil', robe: 'k', trim: 'l', flip: true }) +
  '<g class="before-reveal">' + R(134, 196, 132, 116, 'w o') + R(188, 196, 24, 116, 'r') + P('M200 196C168 168 160 150 178 148 192 148 198 172 200 196 202 172 208 148 222 148 240 150 232 168 200 196Z', 'r o') + T(158, 276, '?', 54, 'k') + T(242, 276, '?', 54, 'k') + '</g>' +
  '<g class="after-reveal">' + P('M128 268C122 224 132 190 142 178H258C268 190 278 224 272 268Z', 'm o') + P('M134 178C150 158 250 158 266 178Z', 'r o') + P('M152 232V190H190V232ZM210 232V190H248V232Z', 'w o') + P('M152 232L190 190M210 232L248 190', 'ln s1') + rosette(200, 250, 11, 8, 'w', 'l', 'r') + wheel(148, 290, 32) + wheel(252, 290, 32) + '</g>';

// ---------- The voice behind the curtain ----------
const zavesa = () => room('w') + P(archPath(196, 316, 180, 290), 'k o') + ground(316) + rep(7, (i) => P(`M${204 + i * 24} 316C${198 + i * 24} 240 ${210 + i * 24} 170 ${204 + i * 24} 94C${212 + i * 24} 84 ${220 + i * 24} 84 ${228 + i * 24} 94C${234 + i * 24} 170 ${222 + i * 24} 240 ${228 + i * 24} 316Z`, i === 3 ? 'k o' : 'l o')) + P('M192 96H380', 'ln s3') +
  G(E(0, 0, 13, 17, 'w o') + P('M-6-2h4M3-2h4', 'ln') + P('M-4 8Q0 11 5 8', 'ln rl'), 288, 206) + P('M262 178C250 170 246 158 250 148M246 192C232 188 224 176 226 162', 'ln s1') +
  R(-60, 300, 236, 26, 't o') + figure(36, 322, 1.35, { hat: 'bigturban', beard: 2, robe: 'k', trim: 'w' }) + figure(98, 322, 1.35, { hat: 'bigturban', beard: 1, robe: 'm', trim: 'w' }) + figure(170, 372, 1, { hat: 'bigturban', robe: 'r', trim: 'w' });

// ---------- In disguise, with a key ----------
const kljuc = () => room() + R(-300, 60, 1000, 260, 'w o') + bricks(-300, 320, 1000, 250) + P(archPath(166, 320, 120, 200), 'k o') + P(archPath(250, 326, 74, 196), 't o') + rep(4, (i) => C(268 + (i % 2) * 36, 220 + Math.floor(i / 2) * 50, 3.4, 'w')) + ground(320) +
  figure(222, 340, 1.4, { hat: 'bare', beard: 2, robe: 'w', trim: 'm' }) + figure(180, 356, 1.4, { hat: 'hood', beard: 1, robe: 'm', trim: 'w' }) + figure(84, 368, 1.75, { hat: 'hood', robe: 'k', trim: 'm' }) + G(C(0, 0, 14, 'n o') + C(0, 0, 14, 'ln rl s3') + P('M14 0H58M44 0V13M55 0V11', 'ln rl s3'), 118, 268) + figure(16, 360, 1.2, { hat: 'veil', robe: 'l', trim: 'w' });

// ---------- The night of 1651 ----------
const noc = () => room('k') + niches(312, 250, 'm o') + P(archPath(184, 150, 56, 90), 'k o') + crescent(212, 116, 0.9, 'w') + ground(312, 't o') + R(236, 120, 124, 208, 'w o') + P('M298 120V328', 'ln') + rosette(267, 176, 17, 8, 'k', 't', 'r') + rosette(329, 176, 17, 8, 'k', 't', 'r') + rosette(267, 262, 17, 8, 'k', 't', 'r') + rosette(329, 262, 17, 8, 'k', 't', 'r') +
  crownLady(176, 366, 1.7, { robe: 'r', trim: 'w' }) + [[208, 372], [226, 386], [146, 388], [190, 392]].map(([x, y], i) => C(x, y, 6, i % 2 ? 'w o' : 'l o')).join('') + rep(2, (i) => figure(26 + i * 50, 352 - i * 12, 1.2, { hat: 'turban', robe: 'w', trim: 'k' }) + P(`M${48 + i * 50} ${290 - i * 12}V${238 - i * 12}`, 'ln wl s3') + P(`M${48 + i * 50} ${238 - i * 12}c-9-8-4-18 0-26 4 8 9 18 0 26Z`, 'r o'));

// ---------- Two fortresses ----------
const tvrdjave = () => room() + P('M-300 236C-160 150-60 180 30 214 70 230 104 236 130 236V700H-300ZM700 236C560 150 460 180 370 214 330 230 296 236 270 236V700H700Z', 'l o') + P('M130 236H270V700H130Z', 'p') + G(waves(256, 150, 7, 20), 126, 0) + G(placeArt('rumeli'), 52, 226, 1.15) + G(placeArt('anadolu'), 348, 226, 1.15) + G(P('M-30 0H30L22 13H-22Z', 'k o') + P('M0 0V-44', 'ln s3') + P('M3-42C26-34 26-16 3-8Z', 'w o'), 200, 246, 0.8) + ground(330, 't o') +
  figure(138, 394, 1.15, { hat: 'veil', robe: 'k', trim: 'r' }) + figure(236, 394, 1.15, { hat: 'bigturban', beard: 1, robe: 'm', trim: 'w', flip: true }) + G(R(-28, -18, 56, 36, 'w o') + P('M-20-8H-6V8H-20ZM6-8H20V8H6Z', 'ln'), 187, 352);

// ---------- The mosque that waited ----------
const dzamija = () => room() + waves(330, 400, 4, 18) + ground(306, 't o') +
  '<g class="before-reveal">' + R(92, 214, 216, 92, 'w o') + bricks(92, 306, 216, 90) + P('M92 214L104 190 124 206 140 178 158 214ZM250 214L262 196 280 208 308 186V214Z', 'w o') + rep(3, (i) => P(archPath(114 + i * 64, 306, 42, 66), 'k o')) + [[70, 0], [334, 1]].map(([x]) => cypress(x, 306, 62)).join('') + P('M124 178C118 162 126 154 134 146M262 190C256 176 266 168 272 160', 'ln tl s3') + T(200, 150, '?', 96, 'r') + '</g>' +
  '<g class="after-reveal">' + G(placeArt('misir'), 356, 306, 0.95) + G(placeArt('yeni'), 170, 306, 2.1) + '</g>';

// ---------- From a magazine to the ballot box ----------
const glas = () => room() + niches(312, 240) + ground(312, 't o') + R(128, 254, 144, 104, 'k o') + R(118, 244, 164, 16, 'm o') + R(176, 248, 48, 7, 'w') + rosette(200, 306, 24, 8, 'w', 'l', 'r') + G(R(-22, -30, 44, 60, 'w o') + P('M-10 0L-2 10 12-10', 'ln rl s3'), 200, 218, 1, 6) +
  figure(76, 372, 1.75, { hat: 'bare', robe: 't', trim: 'w' }) + figure(18, 356, 1.45, { hat: 'veil', robe: 'm', trim: 'w' }) + figure(330, 372, 1.75, { hat: 'bare', robe: 'k', trim: 'w', flip: true }) + G(R(-26, -36, 52, 72, 'w o') + P('M-18-24H18', 'ln s3') + P('M-18-10H18M-18 0H18M-18 10H18M-18 20H6', 'ln s1'), 96, 296, 0.78, -6);

export default { 'zene-ko': kosu, 'zene-svadba': svadba, 'zene-pismo': pismo, 'zene-corba': corba, 'zene-poklon': poklon, 'zene-zavesa': zavesa, 'zene-kljuc': kljuc, 'zene-noc': noc, 'zene-tvrdjave': tvrdjave, 'zene-dzamija': dzamija, 'zene-glas': glas };
