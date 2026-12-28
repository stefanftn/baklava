// Water for the city: springs, a bridge that carries a river, lakes under the houses and fountains on the corners.
import { P, C, E, R, G, T, rep, archPath, roundArch, dome, bricks, cypress, house, figure, rosette, waves, tulip, placeArt, ground, part, label } from '../kit.js';

const all = (c = 'p') => R(-300, -300, 1000, 1000, c);
const hills = (y, c = 't') => P(`M-300 ${y}C-200 ${y - 80}-120 ${y - 64}-40 ${y - 14} 40 ${y - 92} 130 ${y - 80} 210 ${y - 18} 300 ${y - 96} 380 ${y - 64} 460 ${y - 20} 560 ${y - 74} 640 ${y - 40} 700 ${y}V700H-300Z`, `${c} o`);
const drop = (x, y, s = 1, c = 't') => G(P('M0-20C-8-8-11-2-11 5A11 11 0 0 0 11 5C11-2 8-8 0-20Z', `${c} o`), x, y, s);
const jug = (x, y, s = 1, c = 'm') => G(P('M-7-40H7L6-30C16-24 18-6 9 0H-9C-18-6-16-24-6-30Z', `${c} o`) + P('M7-37C20-36 20-20 13-17', 'ln s3'), x, y, s);
// Two storeys of arches carrying a channel, base at y
const aqueduct = (x, y, n, w, h, c = 'w') => R(x, y - h, n * w, h, `${c} o`) + bricks(x, y, n * w, h - 14) + rep(n, (i) => roundArch(x + i * w + w * 0.18, y, w * 0.64, h * 0.5, 'p o') + roundArch(x + i * w + w * 0.24, y - h * 0.56, w * 0.52, h * 0.3, 'p o')) + R(x - 4, y - h - 9, n * w + 8, 12, 't o');
const col = (x, y, h) => R(x - 9, y - h, 18, h, 'w o') + P(`M${x - 15} ${y - h - 12}H${x + 15}L${x + 9} ${y - h}H${x - 9}ZM${x - 14} ${y}h28v-8h-28Z`, 't o');

// ---------- Salt water on three sides ----------
const slana = () => all('p') + G(waves(30, 1000, 18, 22), -300, 0) + P('M-300 40C-160 60-60 60 40 84 130 60 250 70 312 130 366 182 372 250 322 292 240 344 110 336 20 308-80 300-180 330-300 318Z', 'l o') + G(placeArt('hagia'), 270, 226, 1.05) + house(66, 172, 34, 28) + house(118, 186, 34, 28) + house(84, 268, 34, 28) + cypress(40, 230, 44) + cypress(206, 280, 44) + P('M196 128C160 150 120 142 96 206', 'ln s1 dash') +
  figure(172, 250, 0.95, { hat: 'hood', robe: 'k', trim: 'w' }) + jug(204, 246, 0.9) + drop(330, 46, 1.2, 'w') + drop(40, 366, 1.2, 'w') + P('M316 30L344 62M344 30L316 62M26 350L54 382M54 350L26 382', 'ln rl s3');

// ---------- The path of a drop ----------
const put = () => all() + part(0, P('M-300 330V120C-220 60-160 70-90 110-30 60 50 70 108 170L128 330Z', 't o') + cypress(-6, 118, 52) + cypress(26, 112, 58) + cypress(58, 128, 46) + P('M40 172C24 184 30 200 44 206 34 222 48 232 58 236', 'ln wl s3') + drop(40, 160, 0.8, 'w')) +
  part(1, P('M70 236H172V254H70Z', 'k o') + P('M74 245H172', 'ln tl s3')) + ground(330, 'l o') + part(2, aqueduct(164, 330, 3, 40, 92)) +
  part(3, R(286, 226, 200, 104, 'w o') + P('M286 226V206H486V226', 'k o') + P('M284 236C296 236 296 250 296 286', 'ln tl s3') + R(294, 290, 184, 34, 't o') + rep(3, (i) => col(322 + i * 40, 324, 74)) + house(306, 206, 40, 30) + house(356, 206, 40, 34));

// ---------- How long ----------
const duzina = () => all() + hills(196) + aqueduct(-300, 306, 18, 56, 122) + ground(306, 'l o') + '<g class="before-reveal">' + T(200, 122, '?', 100, 'r') + '</g><g class="after-reveal">' + label(200, 96, '268 km', 'k', 54) + P('M70 116H330M70 104V128M330 104V128', 'ln rl s3') + '</g>' + rep(3, (i) => figure(64 + i * 40, 372, 1, { hat: ['hood', 'bare', 'hood'][i], beard: i % 2, robe: ['k', 'w', 'm'][i], trim: i === 1 ? 'k' : 'w' })) + R(196, 338, 56, 34, 'w o') + bricks(196, 372, 56, 34);

// ---------- A river in the air ----------
const reka = () => all() + aqueduct(-300, 300, 12, 84, 206) + P('M-300 90H700', 'ln tl s3') + ground(300, 't o') + P('M96 300H150L176 400H40ZM264 300H304L372 400H238Z', 'l o') + figure(116, 366, 1.2, { hat: 'hood', beard: 2, robe: 'k', trim: 'w' }) + figure(314, 372, 1.2, { hat: 'wreath', robe: 'w', trim: 'k', flip: true }) + G(R(-20, -28, 40, 56, 'w o') + P('M-12-16H12M-12-6H12M-12 4H12M-12 14H4', 'ln s1'), 150, 314, 0.8, -6) + rep(3, (i) => drop(180 + i * 70, 54 + (i % 2) * 12, 0.8));

// ---------- The city that cut its own losses ----------
const popravka = () => all() + hills(210) + aqueduct(-300, 310, 8, 56, 128) + aqueduct(268, 310, 8, 56, 128) + P('M148 182L160 206 150 226 166 250 154 276 168 310H200L188 290 176 300 172 310ZM268 182L252 200 262 226 246 250 258 280 240 310H268Z', 'w o') + ground(310, 'l o') + rep(6, (i) => R(168 + (i % 3) * 26, 310 - Math.floor(i / 3) * 14, 24, 14, 'w o', 1)) +
  '<g class="before-reveal">' + drop(160, 190, 0.8) + drop(166, 224, 0.6) + T(210, 164, '?', 92, 'r') + '</g><g class="after-reveal">' + R(144, 172, 128, 14, 't o') + P('M156 310V186M256 310V186M156 310L256 186M256 310L156 186M156 248H256', 'ln s3 cut') + '</g>' + figure(108, 386, 1.4, { hat: 'hood', robe: 'k', trim: 'w' }) + jug(150, 384, 1.1) + figure(306, 382, 1.4, { hat: 'bare', beard: 1, robe: 'm', trim: 'w' });

// ---------- A rowing boat under the houses ----------
const camac = () => all('k') + R(-300, -300, 1000, 372, 'l o') + house(40, 64, 60, 44) + house(286, 64, 64, 48) + R(166, 22, 68, 46, 'w o') + P('M182 22V-6H218V22M200-6V22', 'ln s3') + rep(6, (i) => P(`M${-130 + i * 110} 116C${-120 + i * 110} 66 ${-50 + i * 110} 66 ${-40 + i * 110} 116`, 'ln wl s3')) + P('M200 68V196', 'ln wl s1') + P('M190 196H210L206 216H194Z', 'm o') + rep(6, (i) => col(-140 + i * 110, 300, 184)) + R(-300, 294, 1000, 700, 't o') + G(waves(312, 1000, 5, 24, 'ln wl'), -300, 0) +
  figure(168, 304, 1.05, { hat: 'hood', robe: 'm', trim: 'w' }) + figure(232, 304, 1.05, { hat: 'turban', beard: 1, robe: 'w', trim: 'k', flip: true }) + P('M112 284C150 300 250 300 292 282 284 312 262 324 238 324H164C140 324 120 312 112 284Z', 'm o') + P('M250 262L312 330', 'ln wl s3') + P('M146 246V216', 'ln wl s3') + P('M146 220c-9-8-4-18 0-26 4 8 9 18 0 26Z', 'r o') + rep(3, (i) => G(P('M-16 0C-8-9 6-9 14 0L24-8V8L14 0C6 9-8 9-16 0Z', 'w o') + C(-7, -1, 1.8, 'k'), 84 + i * 108, 352 + (i % 2) * 16));

// ---------- An empty lake with houses in it ----------
const bostan = () => all() + hills(170, 'l') + ground(190, 'l o') + P('M30 206H370L340 330H60Z', 'w o') + P('M30 206L60 330M370 206L340 330', 'ln s3') + bricks(66, 252, 268, 40) + R(62, 254, 276, 76, 't o') + P('M200 254V330M62 292H70M338 292H330', 'ln wl s3') + C(200, 292, 20, 'n o') + C(200, 292, 20, 'ln wl s3') + P('M62 274H84V310H62M338 274H316V310H338', 'ln wl s3') + rep(4, (i) => figure(108 + i * 60, 316 - (i % 2) * 16, 0.5, { hat: 'bare', robe: i % 2 ? 'r' : 'k', trim: 'w' })) + C(186, 312, 5, 'w o') + rep(3, (i) => house(20 + i * 50, 196, 34, 30)) + rep(3, (i) => house(236 + i * 50, 196, 34, 30)) + cypress(196, 200, 56);

// ---------- Sinan's double bridge ----------
const maglova = () => all() + hills(196) + rep(5, (i) => cypress(-20 + i * 24, 188 - (i % 2) * 10, 48)) + P('M20 156H380L372 320H28Z', 'w o') + bricks(28, 320, 344, 150) + rep(4, (i) => P(archPath(46 + i * 80, 320, 66, 84), 'p o') + P(archPath(52 + i * 80, 222, 54, 50), 'p o') + P(`M${36 + i * 80} 320L${40 + i * 80} 224H${46 + i * 80}V320Z`, 'l o')) + R(-300, 142, 1000, 16, 't o') + P('M-300 150H700', 'ln wl') + R(-300, 320, 1000, 700, 'l o') + P('M-300 340C-100 326 80 356 260 340 400 330 560 350 700 340V376C520 386 400 364 240 376 80 388-120 366-300 376Z', 't o') +
  figure(120, 398, 1.25, { hat: 'bigturban', beard: 2, robe: 'k', trim: 'w' }) + G(R(-30, -20, 60, 40, 'w o') + P('M-22 10V-4A9 9 0 0 1-4-4V10M4 10V-4A9 9 0 0 1 22-4V10M-26 12H26', 'ln'), 168, 350, 0.9, -5);

// ---------- Taksim: where the water is shared out ----------
const taksim = () => all() + house(-40, 250, 70, 96, 'w', 't') + house(350, 250, 80, 110, 'w', 't') + ground(250) + G(R(-66, -96, 132, 96, 'w o') + P('M-78-96L0-160 78-96Z', 't o') + P(archPath(-24, 0, 48, 74), 'k o') + rosette(-44, -64, 12, 8, 'k', 't', 'r') + rosette(44, -64, 12, 8, 'k', 't', 'r') + C(0, -112, 9, 'w o'), 200, 256, 1.1) + E(200, 296, 62, 17, 't o') + E(200, 290, 48, 11, 'w o') +
  [[-20, 392], [96, 420], [200, 430], [304, 420], [420, 392]].map(([x, y]) => P(`M200 306L${x} ${y}`, 'ln tl s3')).join('') + figure(68, 366, 1.2, { hat: 'fez', beard: 1, robe: 'k', trim: 'w' }) + figure(332, 366, 1.2, { hat: 'veil', robe: 'm', trim: 'w', flip: true }) + jug(296, 366, 1);

// ---------- Sebil: a cup of water for whoever passes ----------
const sebil = () => all() + ground(326) + P('M70 326V150H330V326Z', 'w o') + P('M34 150C90 96 310 96 366 150Z', 'k o') + dome(200, 116, 46, { c: 't' }) + rep(9, (i) => tulip(82 + i * 29.5, 178, 0.32)) + R(70, 182, 260, 8, 't o') + rep(3, (i) => P(archPath(84 + i * 80, 286, 72, 92), 'p o') + rep(4, (k) => P(`M${98 + i * 80 + k * 14.6} 286V${k % 3 ? 206 : 226}`, 'ln')).replace(/^/, '') + P(`M${86 + i * 80} 262H${154 + i * 80}`, 'ln')) + R(70, 286, 260, 14, 't o') + rosette(112, 312, 9, 8, 'k', 't', 'r') + rosette(288, 312, 9, 8, 'k', 't', 'r') +
  figure(200, 284, 0.72, { hat: 'turban', beard: 1, robe: 'k', trim: 'w' }) + rep(5, (i) => P(`M${150 + i * 24} 274h12l-2 12h-8Z`, 'w o')) + figure(96, 392, 1.35, { hat: 'hood', robe: 'm', trim: 'w' }) + P('M112 304h15l-3 16h-9Z', 'r o') + figure(156, 388, 0.85, { hat: 'bare', robe: 't', trim: 'w' }) + figure(300, 392, 1.35, { hat: 'turban', beard: 2, robe: 'k', trim: 'w', flip: true });

// ---------- Forgotten columns ----------
const stubovi = () => all('k') + R(-300, -300, 1000, 372, 'l o') + G(house(0, 0, 96, 62), 152, 64) + house(44, 64, 50, 36) + house(306, 64, 50, 36) + rep(9, (i) => P(`M${-190 + i * 78} 128C${-184 + i * 78} 76 ${-118 + i * 78} 76 ${-112 + i * 78} 128`, 'ln wl')) + rep(3, (r) => rep(9, (i) => G(R(-7, -150, 14, 150, `${['m', 'l', 'w'][r]} o`) + R(-10, -82, 20, 9, `${['m', 'l', 't'][r]} o`) + P('M-13-162H13L8-150H-8Z', `${['m', 'l', 't'][r]} o`), -190 + i * 78 + r * 26, 292 + r * 16, 1 + r * 0.02))) + R(-300, 326, 1000, 400, 't o') + P('M176 60L192 120H216L232 60Z', 'k o') + P('M196 64V318M212 64V318' + rep(12, (i) => `M196 ${80 + i * 20}h16`), 'ln s3 cut') + figure(150, 386, 1.4, { hat: 'bare', beard: 1, robe: 'r', trim: 'w' }) + P('M176 330L206 312', 'ln s3 cut') + G(R(-8, -10, 18, 20, 'w o') + P('M16-6L34-14M18 0H38M16 6L34 14', 'ln wl s3'), 212, 310);

export default { 'voda-slana': slana, 'voda-put': put, 'voda-duzina': duzina, 'voda-reka': reka, 'voda-popravka': popravka, 'voda-camac': camac, 'voda-bostan': bostan, 'voda-maglova': maglova, 'voda-taksim': taksim, 'voda-sebil': sebil, 'voda-stubovi': stubovi };
