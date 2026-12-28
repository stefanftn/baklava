// The hamam: three rooms from cool to hot, a roof full of glass stars, a fire below and a day out for the whole street.
import { P, C, E, R, G, T, rep, archPath, roundArch, dome, bricks, cypress, house, figure, rosette, flame, waves, star, placeArt, ground, part, label } from '../kit.js';

const all = (c = 'p') => R(-300, -300, 1000, 1000, c);
const steam = (x, y, s = 1, c = 'tl') => G(P('M0 0c-9-10 9-18 0-30-8-10 6-16 0-26', `ln ${c} s3`), x, y, s);
const peshtemal = (x, y, s = 1, o = {}) => figure(x, y, s, { hat: 'bare', robe: 'w', trim: 'r', ...o });
const kurna = (x, y, s = 1) => G(P('M-24-26H24C24-6 12 0 0 0-12 0-24-6-24-26Z', 'w o') + E(0, -26, 24, 6, 'l o') + P('M-12-64C-12-74 12-74 12-64V-54H-12ZM-4-54H4V-46H-4Z', 'm o') + P('M0-46V-30', 'ln tl s3'), x, y, s);
const holes = (x, y, r, n = 3) => rep(n, (k) => rep(5 + k * 2, (i) => { const a = Math.PI * (0.14 + (0.72 * i) / (4 + k * 2)), q = r * (0.42 + k * 0.2); return star(x - Math.cos(a) * q, y - Math.sin(a) * q * 0.84, 5.5, 'w', 6); }));
const bigDome = (x, y, r, c = 'k') => P(`M${x - r} ${y}C${x - r} ${y - r * 0.64} ${x - r * 0.45} ${y - r * 0.88} ${x} ${y - r * 0.88}C${x + r * 0.45} ${y - r * 0.88} ${x + r} ${y - r * 0.64} ${x + r} ${y}Z`, `${c} o`);
const clog = (x, y, s = 1, flip = false) => G(P('M-60-34C-30-46 30-46 62-32L60-22H-60Z', 'w o') + R(-48, -22, 18, 24, 'm o') + R(28, -22, 18, 24, 'm o') + P('M-18-40C-14-66 26-66 32-38Z', 'r o') + rep(5, (i) => C(-46 + i * 7, -31, 1.8, 'k')) + rosette(8, -50, 7, 6, 'w', 'l', 'k'), x, y, s, 0, flip);

// ---------- Baths before the hamam ----------
const zeuksip = () => all() + G(placeArt('hagia'), 336, 236, 1.05) + ground(236, 'l o') + R(-300, 226, 1000, 12, 'w o') + rep(6, (i) => R(-34 + i * 58, 92, 20, 192, 'w o') + P(`M${-42 + i * 58} 80H${-6 + i * 58}V92H${-42 + i * 58}ZM${-40 + i * 58} 284h32v10h-32Z`, 't o')) + R(-300, 66, 566, 16, 'w o') + P('M-300 316H700V340H-300Z', 'w o') + figure(140, 396, 1.05, { hat: 'wreath', beard: 1, robe: 'w', trim: 'k' }) + R(-300, 340, 1000, 400, 't o') + waves(356, 400, 3, 18, 'ln wl') +
  figure(80, 318, 1.05, { hat: 'wreath', robe: 'w', trim: 't' }) + figure(200, 318, 1.05, { hat: 'wreath', robe: 'w', trim: 'm', flip: true });

// ---------- Three rooms ----------
const sobe = () => all() + ground(326, 't o') +
  part(0, R(10, 160, 116, 166, 'w o') + bigDome(68, 160, 58, 't') + P('M58 110H78L74 98H62Z', 'w o') + R(20, 286, 34, 40, 'm o') + R(20, 274, 34, 12, 'r o') + figure(92, 326, 0.95, { hat: 'turban', robe: 'k', trim: 'w' }) + rep(3, (i) => P(`M${24 + i * 32} 186h22v34h-22Z`, 'l o') + P(`M${28 + i * 32} 220v-26h14v26`, 'ln s1'))) +
  part(1, R(126, 200, 92, 126, 'w o') + bigDome(172, 200, 46, 'm') + holes(172, 200, 46, 1) + peshtemal(156, 326, 0.85) + P('M184 326V300H212V326Z', 'l o') + steam(196, 292, 0.6)) +
  part(2, R(218, 160, 160, 166, 'w o') + bigDome(298, 160, 80, 'k') + holes(298, 160, 80, 2) + P('M244 326V304H352V326Z', 'l o') + P('M236 304H360', 'ln s3') + G(E(0, -8, 30, 9, 'r o') + E(-38, -10, 9, 10, 'w o'), 306, 302) + peshtemal(256, 300, 0.72) + steam(280, 262, 0.8) + steam(330, 262, 0.8)) +
  part(3, R(60, 338, 318, 36, 'k o') + rep(9, (i) => R(86 + i * 32, 338, 9, 36, 'w')) + flame(352, 372, 0.56) + flame(330, 372, 0.42));

// ---------- Looking up ----------
const kupola = () => all('k') + C(200, 190, 176, 'm o') + rep(3, (k) => rep(8 + k * 5, (i) => { const a = (Math.PI * 2 * i) / (8 + k * 5) + k * 0.2, q = 52 + k * 50; return star(200 + Math.cos(a) * q, 190 + Math.sin(a) * q, 15, 'w', 6); })) + star(200, 190, 24, 'w', 6) + '<g class="after-reveal">' + rep(5, (i) => P(`M${96 + i * 52} ${120 + (i % 2) * 40}L${60 + i * 60} 420H${96 + i * 66}L${108 + i * 52} ${120 + (i % 2) * 40}Z`, 'w fade')) + '</g><g class="before-reveal">' + T(200, 216, '?', 96, 'r') + '</g>' + peshtemal(92, 400, 1.15) + peshtemal(308, 400, 1.15, { flip: true });

// ---------- The marble slab ----------
const kamen = () => all() + rep(5, (i) => P(archPath(-60 + i * 112, 300, 92, 230), 'w o')) + rep(3, (i) => kurna(48 + i * 152, 296, 0.95)) + ground(300, 'l o') + P('M70 338H330L366 372H34Z', 'w o') + P('M34 372H366V396H34Z', 'm o') + P('M70 338L34 372M330 338L366 372', 'ln') +
  G(P('M-86 0C-86-22-50-26-10-24L44-20C66-20 78-10 80 0Z', 'w o') + P('M-36-25L30-21 34 0H-40Z', 'r o') + E(-98, -9, 12, 12, 'w o') + P('M-108-16C-106-26-90-26-88-14', 'm o') + P('M-102-8h4M-94-8h4', 'ln s1'), 190, 356) + figure(262, 338, 1.35, { hat: 'bare', beard: 1, robe: 'w', trim: 'k', flip: true }) + G(P('M0 0C-20-6-22-30-4-36 16-40 34-24 26-8 20 4 10 2 0 0Z', 'w o') + rep(5, (i) => C(-2 + i * 6, -14 - (i % 2) * 9, 4.5, 'w o')), 200, 336) + steam(90, 214) + steam(320, 214);

// ---------- Below the floor ----------
const vatra = () => all('w') + R(-300, -300, 1000, 460, 'p') + rep(4, (i) => P(archPath(-30 + i * 122, 160, 96, 150), 'w o')) + peshtemal(94, 160, 0.95) + peshtemal(216, 160, 0.95, { flip: true }) + steam(156, 120, 0.8) + R(-300, 160, 1000, 22, 'w o') + R(-300, 182, 1000, 140, 'k') + rep(9, (i) => R(24 + i * 34, 182, 12, 140, 'w o') + rep(4, (k) => P(`M${24 + i * 34} ${206 + k * 30}h12`, 'ln s1'))) + rep(4, (i) => P(`M${300 - i * 68} 252c-14-14-26 10-44-2`, 'ln rl s3')) + R(326, 182, 400, 140, 'm o') + P(archPath(336, 322, 64, 110), 'k o') + flame(368, 318, 1.1) + ground(322, 't o') + figure(256, 392, 1.2, { hat: 'bare', beard: 1, robe: 'm', trim: 'w' }) + G(rep(3, (i) => R(-34, -10 - i * 10, 68, 9, 'w o', 4) + C(-34, -5.5 - i * 10, 4, 'l o')), 326, 392) + P('M276 344L332 322', 'ln s3 cut');

// ---------- Clogs ----------
const nanule = () => all() + rep(5, (r) => rep(8, (i) => P(`M${-150 + i * 100 + (r % 2) * 50} ${210 + r * 42}l50-21 50 21-50 21Z`, (i + r) % 2 ? 'w o' : 'l o'))) + P('M-300-300H700V190H-300Z', 'w o') + rep(8, (i) => rosette(-100 + i * 80, 60 + (i % 2) * 60, 20, 8, 'k', 't', 'r')) + R(-300, 176, 1000, 14, 't o') + P('M92 60L100 262H150L158 60Z', 'w o') + P('M84 50H166L172 176H78Z', 'r o') + P('M222 60L230 262H280L288 60Z', 'w o') + P('M214 50H296L302 176H208Z', 'r o') + clog(124, 318, 1.15) + clog(258, 318, 1.15) + P('M20 330C60 322 90 342 130 332 200 322 260 342 380 328', 'ln tl s3');

// ---------- An Englishwoman in riding clothes ----------
const montagu = () => all() + rep(5, (i) => P(archPath(-60 + i * 112, 300, 92, 240), 'w o')) + bigDome(200, 66, 190, 'k') + holes(200, 66, 190, 2) + ground(300, 'l o') + rep(2, (r) => P(`M-20 ${340 + r * 0}H246V362H-20Z`, 'w o')) + [[26, 'l'], [86, 'w'], [146, 'l'], [204, 'w']].map(([x, robe], i) => figure(x, 352, 1.18, { hat: i % 2 ? 'hood' : 'bare', robe, trim: 'r' })).join('') + rep(3, (i) => P(`M${52 + i * 60} 326h16l-3 10h-10Z`, 'm o')) + figure(322, 388, 1.6, { hat: 'bare', robe: 'k', trim: 'w', flip: true }) + G(P('M-18 0C-18-26 18-26 18 0Z', 'r o') + P('M-32 0C-20-7 20-7 32 0 20 5-20 5-32 0Z', 'k o') + P('M10-18C22-38 36-30 30-16', 'ln s3'), 322, 246);

// ---------- A day out ----------
const izlet = () => all() + rep(5, (i) => P(archPath(-60 + i * 112, 296, 92, 240), 'w o')) + ground(296, 'l o') + R(40, 330, 320, 40, 'w o') + R(40, 330, 320, 9, 't o') + rep(4, (i) => rosette(76 + i * 82, 354, 10, 8, 'k', 't', 'r')) +
  [[62, 'hood', 'm', 1.2], [132, 'veil', 'k', 1.2], [262, 'hood', 't', 1.2], [334, 'veil', 'w', 1.2]].map(([x, hat, robe, s], i) => figure(x, 332, s, { hat, robe, trim: robe === 'w' ? 'k' : 'w', flip: i > 1 })).join('') + figure(198, 332, 0.86, { hat: 'bare', robe: 'r', trim: 'w' }) + E(98, 330, 22, 7, 'm o') + rep(3, (i) => C(90 + i * 9, 322 - (i % 2) * 6, 7, 'r o')) + E(232, 330, 18, 6, 'm o') + P('M222 326C224 312 240 312 242 326Z', 'w o') + G(P('M-22 0H22L18-28H-18Z', 'l o') + P('M-14-28C-14-46 14-46 14-28', 'ln s3') + P('M-20-10H20', 'ln s1'), 300, 396) + G(P('M-26 0V-12L-10-20H30V0Z', 'w o') + P('M-26-12H14L30-20M14-12V0', 'ln s1'), 80, 398);

// ---------- Two doors for one bath ----------
const dvojni = () => all() + G(placeArt('hagia'), 350, 250, 0.9) + ground(300, 't o') + R(20, 190, 330, 112, 'w o') + bricks(20, 302, 330, 40) + rep(2, (i) => bigDome(72 + i * 226, 190, 50, 'k') + P(`M${66 + i * 226} 146h12l-3-14h-6Z`, 'w o') + P(archPath(46 + i * 226, 302, 52, 86), i ? 'r o' : 'k o')) + rep(2, (i) => bigDome(144 + i * 82, 190, 30, 't')) + P('M185 176V302', 'ln s3 dash') + rep(4, (i) => roundArch(118 + i * 38, 270, 16, 34, 'l o')) + figure(72, 372, 1.3, { hat: 'turban', beard: 1, robe: 'k', trim: 'w' }) + figure(24, 366, 1.15, { hat: 'turban', beard: 2, robe: 'm', trim: 'w' }) + figure(300, 372, 1.3, { hat: 'veil', robe: 't', trim: 'w', flip: true }) + figure(352, 366, 1.15, { hat: 'hood', robe: 'w', trim: 'k', flip: true });

// ---------- Bride's bath ----------
const nevesta = () => all() + rep(5, (i) => P(archPath(-60 + i * 112, 306, 92, 246), 'w o')) + rep(6, (i) => G(P('M0-40V0', 'ln') + P('M-8 0H8L5 14H-5Z', 't o') + flame(0, 2, 0.16), 10 + i * 76, 40)) + ground(306, 'l o') + figure(200, 372, 1.7, { hat: 'veil', robe: 'r', trim: 'w', c: 'r' }) + rep(2, (k) => rep(2, (i) => figure(k ? 264 + i * 54 : 136 - i * 54, 366 - i * 8, 1.25, { hat: 'hood', robe: ['w', 't'][i], trim: 'k', flip: !!k }) + P(`M${(k ? 246 : 118) + (k ? i * 54 : -i * 54)} ${308 - i * 8}v-20`, 'ln s3') + flame((k ? 246 : 118) + (k ? i * 54 : -i * 54), 288 - i * 8, 0.24)));

// ---------- A bath that buys books ----------
const knjige = () => all() + ground(306, 't o') + R(16, 200, 150, 106, 'w o') + bigDome(91, 200, 70, 'k') + holes(91, 200, 70, 2) + P(archPath(68, 306, 46, 74), 'k o') + steam(130, 116) + steam(52, 116) + R(238, 120, 150, 186, 'w o') + P('M228 120H398L388 104H238Z', 't o') + rep(3, (r) => R(250, 134 + r * 56, 126, 46, 'p o') + rep(9, (i) => R(254 + i * 13, 180 + r * 56 - 28 - ((i * 7 + r * 5) % 11), 11, 28 + ((i * 7 + r * 5) % 11), `${['k', 't', 'm', 'w', 'r'][(i * 2 + r) % 5]} o`))) + P('M170 268C190 246 210 246 230 262', 'ln s3 dash') + rep(4, (i) => C(176 + i * 15, 254 - (i % 3) * 5, 6, 'w o')) + figure(202, 384, 1.35, { hat: 'bigturban', beard: 1, robe: 'k', trim: 'r' }) + G(P('M0 0C-12-8-24-8-36-4V22C-24 18-12 18 0 26 12 18 24 18 36 22V-4C24-8 12-8 0 0Z', 'w o') + P('M0 0V26', 'ln'), 202, 326, 0.8);

export default { 'hamam-zeuksip': zeuksip, 'hamam-sobe': sobe, 'hamam-kupola': kupola, 'hamam-kamen': kamen, 'hamam-vatra': vatra, 'hamam-nanule': nanule, 'hamam-montagu': montagu, 'hamam-izlet': izlet, 'hamam-dvojni': dvojni, 'hamam-nevesta': nevesta, 'hamam-knjige': knjige };
