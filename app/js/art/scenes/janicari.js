// Janissaries: boys from the Balkans, a cap with a spoon, a drum heard in Vienna, and the end in one afternoon.
import { P, C, E, R, G, T, rep, dome, archPath, roundArch, crescent, star, bricks, crenels, cypress, house, figure, head, horse, flame, banner, rosette, waves, placeArt, ground, part, label } from '../kit.js';

const hills = (y, c = 't') => P(`M-300 ${y}C-200 ${y - 70}-120 ${y - 60}-40 ${y - 14} 40 ${y - 80} 130 ${y - 74} 210 ${y - 18} 300 ${y - 84} 380 ${y - 60} 460 ${y - 20} 560 ${y - 70} 640 ${y - 40} 700 ${y}V700H-300Z`, `${c} o`);
const jan = (x, y, s = 1, o = {}) => figure(x, y, s, { hat: 'janissary', robe: 'k', trim: 'l', ...o });
const musket = (x, y, s = 1, rot = 0) => G(P('M-4 0L-7 34 6 38 6 4V-120H-3Z', 'm o') + P('M6-10H12V4', 'ln s3'), x, y, s, rot);

// ---------- Boys in baskets on a horse ----------
const basket = (x, y, s) => G(figure(0, 6, 0.62, { hat: 'bare', robe: 'w', trim: 'k' }) + P('M-24-26H24L18 10H-18Z', 'l o') + P('M-22-16H22M-20-6H20M-19 3H19M-12-26L-9 10M0-26V10M12-26L9 10', 'ln s1'), x, y, s);
const decaci = () => hills(230, 'm') + rep(3, (i) => cypress(24 + i * 22, 226 - i * 6, 46 + i * 8)) + house(322, 212, 44, 30) + house(374, 222, 36, 24) + ground(300) +
  horse(190, 352, 3, 'k') + basket(136, 282, 1.25) + basket(222, 284, 1.25) + figure(40, 372, 1.45, { hat: 'veil', robe: 't', trim: 'w' }) + P('M66 268L96 246', 'ln s3 cut') + C(98, 244, 8, 'w o') + jan(352, 330, 1.1, { flip: true });

// ---------- From cap to shoes ----------
const oprema = () => R(-300, -300, 1000, 1000, 'p') + rep(3, (i) => P(archPath(-60 + i * 180, 372, 160, 330), 'w o')) + ground(372, 't o') +
  part(2, musket(96, 268, 1.55) + G(E(0, 0, 13, 17, 'k o') + P('M-5-16L-8-26H8L5-16Z', 'm o'), 46, 330)) +
  P('M156 382L150 350H186L188 382ZM212 382L214 350H250L244 382Z', 'r o') + P('M172 188C132 198 122 262 116 352H284C278 262 268 198 228 188Z', 'k o') + P('M190 188L184 352H216L210 188Z', 'l o') + rep(6, (i) => C(200, 212 + i * 24, 3.4, 'k')) + P('M170 194C132 210 120 250 132 274L150 268C146 244 158 224 178 214Z', 'k o') + P('M230 194C268 210 280 250 268 274L250 268C254 244 242 224 222 214Z', 'k o') + C(142, 276, 11, 'w o') + C(258, 276, 11, 'w o') +
  R(122, 284, 156, 15, 't o') +
  part(3, G(P('M-70 0C-30 16 26 14 62-18L66-8C32 28-28 32-70 14Z', 'w o') + P('M-70-2H-98C-108-2-108 18-98 18H-70Z', 'm o') + C(-104, 2, 6, 'm o') + C(-104, 14, 6, 'm o'), 220, 296)) +
  part(1, E(200, 154, 27, 33, 'w o') + P('M186 148h9M205 148h9', 'ln') + P('M200 150V162', 'ln s1') + P('M200 168C190 162 172 166 164 176 178 180 192 178 200 172 208 178 222 180 236 176 228 166 210 162 200 168Z', 'k o') + P('M193 181Q200 185 207 181', 'ln rl')) +
  part(0, P('M170 132L172 66C186 34 238 40 262 78 282 110 292 150 288 190 268 176 252 162 230 132Z', 'w o') + P('M196 50C224 56 252 96 264 160', 'ln s1') + R(166, 114, 68, 22, 'r o') + P('M190 116V84H210V116Z', 't o'));

// ---------- The cap and its spoon ----------
const kasika = () => R(-300, -300, 1000, 1000, 'p') + rep(9, (i) => rosette(-160 + i * 90, 40 + (i % 2) * 60, 16, 8, 'l', 'w', 'm')) + ground(340, 't o') + E(200, 344, 140, 22, 'l o') +
  P('M112 330L116 150C140 74 262 84 318 170 348 218 356 274 350 340 316 320 288 298 268 262V330Z', 'w o') + P('M170 104C240 112 298 180 322 300M268 262C262 220 250 190 232 166', 'ln') + R(104, 282, 172, 50, 'k o') + rep(4, (i) => rosette(130 + i * 40, 307, 13, 8, 'w', 'm', 't')) +
  P('M176 284L180 210H204L208 284Z', 't o') + '<g class="after-reveal">' + P('M192 212V160', 'ln s3 cut') + E(192, 132, 21, 34, 'm o') + E(192, 134, 12, 22, 'w') + '</g><g class="before-reveal">' + T(192, 196, '?', 104, 'r') + '</g>';

// ---------- Kitchen names for ranks ----------
const corba = () => R(-300, -300, 1000, 640, 'w') + rep(6, (i) => P(archPath(-110 + i * 104, 306, 92, 210), 'p o')) + ground(306) +
  G(P('M-78-70H78C88-16 56 12 0 12-56 12-88-16-78-70Z', 'k o') + E(0, -70, 78, 18, 'm o') + E(0, -68, 64, 12, 'w o') + rep(4, (i) => rosette(-45 + i * 30, -24, 9, 6, 'w', 'm', 't')) + P('M-60 14L-72 34M60 14L72 34M0 16V36', 'ln s3'), 200, 346) + rep(2, (i) => G(P('M0 0C-9-10 9-18 0-30-8-40 6-46 0-56', 'ln tl s3'), 176 + i * 40, 262)) +
  jan(76, 366, 1.75, { robe: 't', trim: 'w', beard: 1 }) + P('M100 250L156 214', 'ln s3 cut') + P('M150 206C158 226 176 224 180 208Z', 'm o') + jan(292, 330, 1.1) + jan(338, 336, 1.1, { flip: true, robe: 'm' }) + jan(384, 330, 1.1, { flip: true });

// ---------- The sultan stands in line for his pay ----------
const plata = () => R(-300, -300, 1000, 640, 'p') + R(-300, 116, 1000, 210, 'w o') + bricks(-300, 320, 1000, 190) + rep(5, (i) => roundArch(-60 + i * 112, 230, 48, 70, 'k')) + crenels(-300, 118, 1000, 12, 26) + ground(320) +
  jan(230, 344, 1.32, { flip: true }) + jan(292, 344, 1.32, { flip: true, robe: 't' }) + jan(354, 344, 1.32, { flip: true, robe: 'm' }) +
  G(jan(0, 0, 1.5, { flip: true, beard: 1, robe: 'k', trim: 'r' }) + P('M-16-160L-21-184-9-172 0-190 9-172 21-184 16-160Z', 'w o'), 162, 354) + R(-40, 300, 116, 12, 'k o') + R(-34, 312, 104, 56, 't o') + figure(28, 302, 1.2, { hat: 'turban', beard: 2, robe: 'm', trim: 'w' }) + R(-40, 296, 122, 14, 'k o') +
  G(P('M-20 0C-28-20-14-30-8-34L-12-44H12L8-34C14-30 28-20 20 0Z', 'l o') + P('M-10-34H10', 'ln s3'), 62, 298) + rep(4, (i) => E(98 + i * 9, 262 - i * 5, 5, 6, 'm o'));

// ---------- The band ----------
const kettle = (x, y, s = 1) => G(P('M-52-40H52C54 4 26 26 0 26-26 26-54 4-52-40Z', 'k o') + E(0, -40, 52, 14, 'w o') + rep(5, (i) => P(`M${-44 + i * 22}-30L${-34 + i * 17} 8`, 'ln wl s1')), x, y, s);
const mehter = () => R(-300, -300, 1000, 1000, 'p') + G(placeArt('sulejmanija'), 200, 176, 1.3) + ground(270) + banner(20, 250, 200, 'r') + banner(380, 250, 200, 't', -1) +
  figure(70, 330, 1.35, { hat: 'bigturban', beard: 1, robe: 't', trim: 'w' }) + P('M76 240L112 218', 'ln s3 cut') + P('M106 208L148 196 142 224 112 224Z', 'm o') +
  figure(334, 330, 1.35, { hat: 'bigturban', beard: 1, robe: 'm', trim: 'w', flip: true }) + G(E(0, 0, 26, 9, 'w o', 60) + E(18, -4, 26, 9, 'l o', 60), 296, 236) +
  figure(200, 326, 1.5, { hat: 'bigturban', beard: 2, robe: 'k', trim: 'l' }) + kettle(146, 364) + kettle(256, 364) + P('M176 246L150 310M226 246L250 310', 'ln s3 cut') + C(150, 312, 6, 'w o') + C(250, 312, 6, 'w o') + rep(3, (i) => P(`M${168 + i * 34} ${66 - (i % 2) * 14}v26`, 'ln s3') + E(163 + i * 34, 93 - (i % 2) * 14, 7, 5, 'k', -20));

// ---------- Firemen in peacetime ----------
const pozar = () => R(-300, -300, 1000, 1000, 'k') + rep(26, (i) => C(((i * 0.618034) % 1) * 700 - 150, ((i * 0.41421) % 1) * 150 - 40, i % 3 ? 2 : 3.4, 'w')) + house(-10, 300, 90, 100, 'm') + house(300, 300, 110, 90, 'l') + house(120, 300, 130, 130, 'w') + flame(152, 176, 1.3) + flame(196, 150, 1.7) + flame(236, 184, 1.1) + ground(300, 't o') +
  jan(74, 372, 1.5, { robe: 'w', trim: 'k' }) + G(P('M-17-26H17L12 6H-12Z', 'm o') + P('M-17-26C-14-48 14-48 17-26', 'ln s3') + E(0, -26, 17, 4, 'w o'), 118, 330) + jan(196, 380, 1.5, { robe: 'w', trim: 'k', flip: true }) + G(P('M-17-26H17L12 6H-12Z', 'm o') + E(0, -26, 17, 4, 'w o'), 248, 300, 1, 40) + P('M262 278C286 250 290 220 262 196', 'ln wl s3 dash') + jan(330, 366, 1.35, { robe: 'w', trim: 'k', flip: true });

// ---------- The pay list grows ----------
const spisak = () => R(-300, -300, 1000, 1000, 'p') + ground(326, 't o') + jan(70, 326, 0.62) + label(70, 352, '1475', 'w', 20) + rep(3, (i) => jan(136 + i * 30, 326, 0.8)) + label(166, 352, '1609', 'w', 20) +
  rep(4, (r) => rep(6 - (r % 2), (i) => jan(236 + i * 34 + (r % 2) * 17, 214 + r * 37, 0.86, { robe: ['k', 't', 'm'][(i + r) % 3] }))) + label(306, 352, '1826', 'w', 20) + G(P('M-52-70H46C60-70 60-54 46-54V56H-38C-54 56-54 40-38 40Z', 'w o') + rep(5, (i) => P(`M-26 ${-42 + i * 17}H32`, 'ln s1')), 110, 116) + T(200, 120, '?', 90, 'r');

// ---------- The young sultan ----------
const osman = () => R(-300, -300, 1000, 1000, 'k') + crescent(326, 66, 1.4, 'w') + rep(16, (i) => C(((i * 0.618034) % 1) * 700 - 150, ((i * 0.41421) % 1) * 130 - 20, 2.4, 'w')) + G(R(-34, -150, 68, 150, 'm o') + bricks(-34, 0, 68, 146) + P('M-42-150L0-210 42-150Z', 't o') + roundArch(-9, -84, 18, 34, 'k'), 70, 290) + G(R(-34, -150, 68, 150, 'm o') + bricks(-34, 0, 68, 146) + P('M-42-150L0-210 42-150Z', 't o') + roundArch(-9, -84, 18, 34, 'k'), 330, 290) + R(104, 206, 192, 84, 'w o') + bricks(104, 290, 192, 80) + crenels(104, 208, 192, 12, 8) + P(archPath(166, 290, 68, 72), 'k o') + ground(290) +
  figure(200, 372, 1.6, { hat: 'bigturban', robe: 'r', trim: 'w' }) + jan(96, 384, 1.7) + musket(142, 330, 1) + jan(312, 384, 1.7, { flip: true }) + musket(262, 330, 1);

// ---------- Serbia 1804 ----------
const dahije = () => R(-300, -300, 1000, 1000, 'p') + hills(236) + rep(4, (i) => cypress(296 + i * 26, 226 - (i % 2) * 8, 50)) + house(40, 262, 86, 46, 'w', 'k') + house(150, 256, 70, 38, 'w', 'k') + ground(280, 'l o') +
  figure(84, 372, 1.6, { hat: 'fez', beard: 1, robe: 'w', trim: 'k' }) + figure(156, 384, 1.6, { hat: 'hood', beard: 1, robe: 'm', trim: 'w' }) + figure(228, 372, 1.6, { hat: 'fez', beard: 2, robe: 't', trim: 'w', flip: true }) + musket(268, 320, 1.1) + P('M126 292V170', 'ln s3 cut') + P('M126 170C150 158 168 184 196 170V216C168 228 150 204 126 216Z', 'r o') + P('M161 180V206M149 193H173', 'ln wl s3') + musket(42, 326, 1.1);

// ---------- The end, 15 June 1826 ----------
const kraj = () => R(-300, -300, 1000, 1000, 'p') + R(-300, 150, 1000, 140, 'w o') + bricks(-300, 288, 1000, 132) + rep(8, (i) => roundArch(-120 + i * 72, 250, 30, 48, 'k')) + P('M-300 150L-260 118H660L700 150Z', 't o') + flame(130, 146, 1.1) + flame(204, 134, 1.4) + flame(284, 148, 1) + rep(3, (i) => P(`M${132 + i * 76} 34C${116 + i * 76} 12 ${152 + i * 76}-2 ${134 + i * 76}-34`, 'ln s3')) + ground(290) +
  G(P('M-70-26L42-44C52-46 54-20 44-18L-66-2C-80-4-82-22-70-26Z', 'k o') + P('M30-42L32-16', 'ln wl') + C(-28, 4, 26, 'm o') + rep(4, (i) => P('M0-26V26', 'ln', ` transform="translate(-28 4) rotate(${i * 45})"`)) + C(-28, 4, 6, 'w o'), 106, 358, 1.1) + figure(32, 392, 1.4, { hat: 'fez', beard: 1, robe: 'm', trim: 'w' }) + G(C(0, 0, 9, 'k') + P('M-16 4L-34 10M-14-8L-32-10', 'ln s1'), 198, 294) +
  G(P('M-40 0L-36-54C-20-84 40-72 58-20 62-4 62 8 58 18 40 4 28-6 18-14L18 0Z', 'w o') + R(-44, -16, 66, 18, 'r o'), 300, 372, 0.9, -24);

export default { 'jan-decaci': decaci, 'jan-oprema': oprema, 'jan-kasika': kasika, 'jan-corba': corba, 'jan-plata': plata, 'jan-mehter': mehter, 'jan-pozar': pozar, 'jan-spisak': spisak, 'jan-osman': osman, 'jan-dahije': dahije, 'jan-kraj': kraj };
