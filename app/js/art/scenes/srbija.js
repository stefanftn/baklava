// Serbia and Constantinople. Every scene is 400 x 400 on pale sky.
import { P, C, E, R, G, rep, dome, windows, roundArch, arch, crenels, bricks, house, waves, sea, galley, gull, figure, head, rosette, cross, placeArt, ground, horse, column } from '../kit.js';

const seal = (x, y, s = 1, mark = 'M0-6V6M-5-1H5') => G(P('M-5 6L-10 26-2 21 2 28 6 6Z', 'r o') + C(0, 0, 11, 'r o') + P(mark, 'ln wl'), x, y, s);
const TUGRA = 'M-6 3C-6-4 2-4 2 3M-2-6V3M2-6V3M5-6V3';
const scroll = (x, y, w = 44, h = 58, rot = 0) => G(R(-w / 2, 0, w, h, 'w o') + rep(Math.floor((h - 14) / 8), (i) => P(`M${-w / 2 + 6} ${11 + i * 8}H${w / 2 - (i % 3 === 2 ? 16 : 6)}`, 'ln s1')) + R(-w / 2 - 5, -5, w + 10, 9, 't o', 4) + R(-w / 2 - 5, h - 4, w + 10, 9, 't o', 4), x, y, 1, rot);
const floor = (y) => R(-300, y, 1000, 400, 'w o') + rep(5, (i) => P(`M-300 ${y + 14 + i * 20}H700`, 'ln s1 fade'));
const mountain = (x, y, w, h, c = 'm') => P(`M${x - w / 2} ${y}L${x - w * 0.16} ${y - h * 0.72} ${x} ${y - h} ${x + w * 0.14} ${y - h * 0.66} ${x + w / 2} ${y}Z`, `${c} o`);
const church = (x, y, s = 1, wall = 'w') => G(R(-46, -46, 92, 46, `${wall} o`) + dome(-28, -46, 13, { drum: 11, top: 'cross', c: 'l', ribs: 1 }) + dome(28, -46, 13, { drum: 11, top: 'cross', c: 'l', ribs: 1 }) + P('M-20-46V-56H20V-46Z', `${wall} o`) + dome(0, -56, 19, { drum: 15, top: 'cross' }) + roundArch(-10, 0, 20, 34, 'k') + windows(-38, -14, 2, 7, 18, 5, 'm') + windows(19, -14, 2, 7, 18, 5, 'm'), x, y, s);
const tower = (x, y, w, h, c = 'w') => R(x - w / 2, y - h, w, h, `${c} o`) + bricks(x - w / 2, y, w, h) + crenels(x - w / 2 - 4, y - h, w + 8, 10, 4, `${c} o`);
const throne = (x, y) => P(`M${x - 46} ${y}V${y - 150}C${x - 46} ${y - 196} ${x + 46} ${y - 196} ${x + 46} ${y - 150}V${y}Z`, 't o') + P(`M${x - 35} ${y}V${y - 146}C${x - 35} ${y - 180} ${x + 35} ${y - 180} ${x + 35} ${y - 146}V${y}Z`, 'l o') + C(x - 46, y - 158, 7, 'k o') + C(x + 46, y - 158, 7, 'k o');
const pine = (x, y, h, c = 't') => R(x - 3, y - h * 0.3, 6, h * 0.3, 'k') + rep(3, (i) => P(`M${x - h * (0.26 - i * 0.05)} ${y - h * (0.18 + i * 0.24)}L${x} ${y - h * (0.56 + i * 0.22)}L${x + h * (0.26 - i * 0.05)} ${y - h * (0.18 + i * 0.24)}Z`, `${c} o`));
const skyline = (y) => R(-300, y - 26, 1000, 26, 'w o') + crenels(-300, y - 26, 1000, 7, 60, 'w o') + G(placeArt('hagia'), 250, y - 22, 0.8) + G(placeArt('galata'), 60, y - 22, 0.62) + G(placeArt('sulejmanija'), 356, y - 22, 0.6);
// a figure whose beardless face does not smile
const grave = (x, y, s, o) => figure(x, y, s, o) + G(R(-4.6, 5, 9.2, 5.6, 'w') + P('M-3 9Q0 6 3 9', 'ln'), x, y - 80 * s, s);

export default {
  // the emperor hands over the charter with a seal
  'srbija-sava': () => rep(3, (i) => roundArch(28 + i * 122, 330, 100, 250, i === 1 ? 'l o' : 'w o')) + floor(330) + C(108, 208, 50, 'w o') + throne(286, 344) +
    figure(286, 372, 2.05, { hat: 'crown', beard: 2, robe: 'k', trim: 'l' }) + figure(108, 372, 2.05, { hat: 'hood', beard: 1, robe: 't', trim: 'w', c: 't' }) +
    scroll(197, 226, 50, 74) + seal(197, 312),
  // the king has got off his horse and bows to a very small bride
  'srbija-simonida': () => mountain(60, 320, 300, 130, 'l') + mountain(330, 320, 260, 100, 'm') + ground(318) + church(256, 324, 0.95) + horse(72, 372, 2, 'w') +
    figure(172, 384, 2.05, { hat: 'crown', beard: 2, robe: 'k', trim: 'l' }) + figure(330, 380, 1.75, { hat: 'veil', robe: 't', trim: 'w', c: 'k' }) +
    grave(262, 388, 1.05, { hat: 'crown', robe: 'r', trim: 'w' }),
  // blindfolded prince in a monastery cell; the child holds his sleeve
  'srbija-decanski': () => R(-300, 0, 1000, 340, 'w') + rep(9, (i) => P(`M-300 ${30 + i * 34}H700`, 'ln s1 fade')) + roundArch(226, 262, 130, 206, 'k o') + roundArch(236, 256, 110, 190, 'p o') + church(291, 252, 1.05) + gull(262, 120) + gull(314, 138, 0.8) + R(218, 256, 146, 14, 't o') +
    R(38, 74, 62, 84, 't o') + R(45, 81, 48, 70, 'l o') + C(69, 106, 18, 'w o') + G(head('bare', { beard: 2 }), 69, 108, 0.95) + P('M50 151C52 134 60 130 69 130 78 130 86 134 88 151Z', 'k o') + floor(334) +
    figure(166, 386, 2.35, { hat: 'crown', beard: 1, robe: 't', trim: 'w' }) + P('M142 192C152 186 180 186 190 192V204C180 199 152 199 142 204Z', 'r o') + P('M190 194L210 186 206 200 214 210 190 204Z', 'r o') +
    grave(268, 386, 1.2, { hat: 'bare', robe: 'k', trim: 'l' }),
  // a road strewn with roses
  'srbija-olivera': () => mountain(80, 236, 330, 110, 'l') + mountain(330, 236, 300, 130, 'm') + ground(232) + church(84, 246, 1.05) + tower(322, 236, 40, 74) + tower(362, 240, 26, 48) + P('M-20 420C110 340 250 340 300 300 330 276 326 256 322 236H336C348 262 350 290 330 318 290 360 210 380 190 420Z', 'w o') +
    [[60, 392], [118, 396], [150, 366], [226, 366], [252, 340], [300, 330], [326, 292], [92, 372], [186, 392], [278, 352]].map(([x, y], i) => rosette(x, y, i > 5 ? 8 : 10, 6, 'r', 'r', 'w')).join('') +
    horse(216, 344, 1.45, 'w') + grave(214, 304, 1.12, { hat: 'veil', robe: 't', trim: 'w', c: 'k' }) + grave(120, 356, 1.25, { hat: 'hood', robe: 'k', trim: 'l' }) + figure(44, 366, 1.3, { hat: 'bare', beard: 1, robe: 'm', trim: 'w' }),
  // mother of two emperors
  'srbija-jelena': () => rosette(200, 74, 46, 12, 'k', 't', 'w') + rep(2, (i) => column(i ? 372 : 28, 344, 264)) + floor(340) + throne(200, 352) + figure(200, 376, 2.35, { hat: 'crown', robe: 'k', trim: 'w', halo: true }) +
    figure(86, 384, 1.75, { hat: 'crown', beard: 2, robe: 't', trim: 'w' }) + figure(314, 384, 1.75, { hat: 'crown', beard: 1, robe: 'r', trim: 'w', flip: true }),
  // the despot's crown, with the ships that will take him home
  'srbija-despot': () => sea(206) + G(galley(0, 0, 0.8, { sail: 't' }), 66, 206) + G(galley(0, 0, 0.6, { sail: 'w', flip: true }), 344, 200) + floor(318) + R(-300, 306, 1000, 14, 't o') +
    figure(132, 384, 2.1, { hat: 'bare', beard: 1, robe: 't', trim: 'l' }) + figure(282, 384, 2.2, { hat: 'crown', beard: 2, robe: 'k', trim: 'w' }) +
    G(P('M-26 0L-32-30-15-16 0-38 15-16 32-30 26 0Z', 'r o') + R(-26, 0, 52, 9, 'w o') + C(-32, -33, 4, 'w o') + C(32, -33, 4, 'w o') + C(0, -41, 4.5, 'w o'), 132, 176, 0.95) + P('M242 262C222 240 196 206 166 184L176 172C206 190 236 214 262 240Z', 'k o') + C(168, 176, 8, 'w o'),
  // a court in the hills where envoys and monks wait for a letter
  'srbija-mara': () => mountain(310, 250, 330, 190, 'm') + G(church(0, 0, 0.42), 316, 196) + R(-300, 250, 1000, 60, 'p') + G(waves(262, 1000, 3, 14), -300, 0) + G(galley(0, 0, 0.62, { sail: 'w' }), 330, 274) + ground(300) + P('M-60 300V150L56 84 172 150V300Z', 'w o') + P('M-70 154L56 78 182 154 172 164 56 96-60 164Z', 't o') + roundArch(18, 300, 76, 116, 'l o') +
    figure(112, 382, 2.2, { hat: 'veil', robe: 'k', trim: 'w', c: 't' }) + figure(300, 382, 1.85, { hat: 'wreath', beard: 1, robe: 't', trim: 'w', flip: true }) + figure(364, 388, 1.7, { hat: 'hood', beard: 2, robe: 'k', trim: 'k' }) + scroll(208, 262, 36, 44) + seal(208, 318, 0.8, TUGRA),
  // boys led away, a mother stays behind
  'srbija-danak': () => mountain(120, 246, 360, 120, 'l') + mountain(350, 246, 260, 90, 'm') + ground(240) + house(14, 262, 56, 42, 'w', 't') + house(84, 256, 44, 34, 'w', 'k') + P('M-300 340C-60 300 200 320 700 292V420H-300Z', 'w o') +
    grave(56, 366, 1.6, { hat: 'hood', robe: 'm', trim: 'w', c: 'k' }) + horse(318, 368, 2.1, 'k', false) + figure(312, 316, 1.4, { hat: 'janissary', beard: 1, robe: 't', trim: 'w' }) +
    rep(3, (i) => grave(136 + i * 48, 380 - i * 8, 1.05, { hat: 'bare', robe: ['l', 'w', 'm'][i], trim: 'k' })),
  // scaffolding on the old wall
  'srbija-kula': () => ground(340) + R(-300, 226, 1000, 116, 'w o') + bricks(-300, 340, 1000, 112) + crenels(-300, 226, 1000, 12, 34) + R(112, 92, 168, 250, 'w o') + rep(5, (i) => R(112, 126 + i * 44, 168, 14, 'm o')) + crenels(104, 92, 184, 16, 6, 'w o') + roundArch(180, 214, 32, 50, 'k') +
    R(140, 234, 112, 62, 'w o') + cross(196, 260, 1.2) + P('M150 246H182M210 246H242M150 257H182M210 257H242M150 270H242M150 283H226', 'ln s3 tl') +
    P('M294 344V104M364 344V104M286 206H372M286 116H372M294 206L364 116M294 344L364 206', 'ln s3') + R(284, 200, 90, 8, 't o') + figure(328, 200, 0.95, { hat: 'bare', beard: 1, robe: 't', trim: 'w' }) + R(296, 186, 20, 13, 'r o') +
    figure(62, 384, 1.75, { hat: 'crown', beard: 2, robe: 'k', trim: 'l' }) + G(E(0, 0, 26, 9, 't o') + rep(6, (i) => C(-15 + i * 6, -5 - (i % 2) * 4, 4.5, 'w o')), 124, 380),
  // the old man writes; his janissary cap hangs on the wall
  'srbija-janicar': () => R(-300, 0, 1000, 420, 'l') + rep(12, (i) => P(`M${-290 + i * 84} 0V420`, 'ln s1 fade')) + R(238, 48, 124, 148, 'k o') + R(246, 56, 108, 132, 'p o') + G(placeArt('bedemi'), 300, 180, 0.84) + C(330, 82, 10, 'w o') + P('M300 56V188M246 122H354', 'ln s3') +
    G(P('M-22 0L-20-50C-2-66 34-62 44-30 48 0 52 26 46 50 32 36 24 18 22 0Z', 'w o') + R(-22, -8, 44, 14, 'r o') + P('M0-58V-76', 'ln s3'), 74, 116) +
    figure(174, 452, 3, { hat: 'bare', beard: 2, robe: 't', trim: 'w' }) + R(-300, 330, 1000, 100, 'w o') + R(-300, 326, 1000, 12, 't o') +
    P('M196 300C162 288 124 290 96 300V368C126 358 164 358 196 370 228 358 266 358 296 368V300C268 290 230 288 196 300Z', 'w o') + P('M196 300V370', 'ln') + rep(5, (i) => P(`M108 ${309 + i * 11}C134 ${302 + i * 11} 160 ${303 + i * 11} 186 ${310 + i * 11}` + (i < 3 ? `M206 ${310 + i * 11}C230 ${303 + i * 11} 258 ${302 + i * 11} 284 ${309 + i * 11}` : ''), 'ln s1')) + P('M240 338C258 300 282 268 320 240 318 280 290 310 250 336Z', 'w o') + P('M238 342L306 262', 'ln') + P('M330 358L336 326H364L370 358Z', 'k o'),
  // families leave the fortress at the meeting of two rivers
  'srbija-beograd': () => P('M-300 250L60 190 180 108H330L700 200V420H-300Z', 'l o') + tower(200, 128, 34, 62) + tower(316, 126, 38, 78) + R(216, 88, 82, 40, 'w o') + bricks(216, 128, 82, 38) + crenels(216, 88, 82, 8, 6) + roundArch(246, 128, 22, 28, 'k') + P('M316 38V6', 'ln s3') + P('M316 6L346 16 316 26Z', 't o') + R(-300, 226, 1000, 60, 'p o') + G(waves(240, 1000, 3, 15), -300, 0) + G(galley(0, 0, 0.5, { sail: 'w' }), 140, 262) + ground(288) +
    figure(64, 384, 1.85, { hat: 'hood', beard: 2, robe: 'k', trim: 't' }) + grave(336, 384, 1.75, { hat: 'hood', robe: 'k', trim: 'w', c: 'm' }) + grave(280, 388, 1, { hat: 'bare', robe: 'w', trim: 'm' }) + figure(218, 384, 1.75, { hat: 'bare', beard: 1, robe: 'm', trim: 'w' }) +
    G(R(-35, -88, 70, 88, 't o') + R(-28, -81, 56, 74, 'w o') + P('M-24-7C-24-36-14-44 0-44 14-44 24-36 24-7Z', 'k o') + C(0, -52, 17, 'l o') + G(head('veil', { c: 'r' }), 0, -51, 0.86) + G(head('bare'), 13, -24, 0.55), 141, 366),
  // two men with one surname and a restored church between them
  'srbija-pec': () => mountain(200, 270, 420, 200, 'l') + ground(268) + church(200, 292, 1.75, 'w') + figure(68, 386, 2.2, { hat: 'bigturban', beard: 2, robe: 'k', trim: 't' }) + figure(330, 386, 2.2, { hat: 'hood', beard: 2, robe: 't', trim: 'w', c: 't', flip: true, hold: P('M33 0V-74M24-74H42', 'ln s3') }) + scroll(200, 316, 60, 44) + seal(200, 368, 0.9, TUGRA),
  // the bridge on the Drina, eleven arches
  'srbija-most': () => {
    const lift = (i) => (5 - Math.abs(5 - i)) * 2.4;
    const span = (i) => { const x = 4 + i * 36, k = lift(i); return `M${x} 292V${258 - k}C${x} ${240 - k} ${x + 7} ${232 - k} ${x + 14} ${224 - k} ${x + 21} ${232 - k} ${x + 28} ${240 - k} ${x + 28} ${258 - k}V292Z`; };
    return mountain(60, 236, 340, 170, 't') + mountain(340, 236, 360, 200, 'l') + rep(5, (i) => pine(-6 + i * 22, 212, 52 + (i % 2) * 16, 'k')) + house(306, 208, 32, 28) + house(348, 210, 26, 22, 'w', 't') +
      R(-300, 206, 306, 100, 'w o') + R(396, 206, 304, 100, 'w o') + P('M-10 206L200 186 410 206V292H-10Z', 'w o') + P('M-300 216H-10L200 196 410 216H700', 'ln') + rep(11, (i) => P(span(i), 'p o')) + rep(10, (i) => P(`M${31 + i * 36} 292L${36 + i * 36} 272 ${41 + i * 36} 292Z`, 'm o')) +
      R(180, 122, 40, 72, 'w o') + R(174, 114, 52, 9, 't o') + arch(190, 192, 20, 38, 'l o') + R(188, 130, 24, 14, 'r o') + R(-300, 290, 1000, 140, 'p') + G(waves(298, 1000, 7, 16), -300, 0) + G(P('M-34-8C-20 0 20 0 36-10 30 6 18 10 0 10-18 10-30 4-34-8Z', 'k o') + figure(0, 0, 0.5, { hat: 'bare', robe: 't', trim: 'w' }), 96, 358, 1.2);
  },
  // a rider between two cities
  'srbija-icko': () => mountain(40, 250, 280, 100, 'l') + mountain(250, 250, 320, 130, 'm') + ground(246) + tower(46, 252, 30, 60) + tower(92, 252, 24, 44) + R(58, 226, 26, 26, 'w o') + G(placeArt('hagia'), 338, 258, 0.95) + P('M-300 330C40 290 180 420 700 300V420H-300Z', 'w o') + P('M60 262C70 296 120 288 150 300M250 300C290 296 330 292 338 268', 'ln s3 dash') +
    horse(196, 374, 3, 'k') + figure(186, 296, 1.75, { hat: 'turban', beard: 1, robe: 't', trim: 'w' }) + scroll(250, 176, 30, 40, 12) + seal(246, 224, 0.75, TUGRA) + pine(24, 392, 74) + pine(372, 396, 66),
  // the prince arrives by steamship
  'srbija-milos': () => skyline(216) + R(-300, 216, 1000, 300, 'p') + G(waves(230, 1000, 9, 20), -300, 0) +
    P('M150 104C166 84 150 66 178 54 206 44 206 26 236 22', 'ln s3') + P('M150 290V112H178V290Z', 'k o') + R(150, 124, 28, 12, 'w o') + P('M88 300V120M282 300V120M88 124L30 292M88 124L150 260M282 124L366 288M282 124L200 260', 'ln') + P('M282 120V92L322 100 282 110Z', 'r o') +
    P('M14 276C100 292 290 292 394 262 386 306 366 332 336 346H66C34 334 20 312 14 276Z', 'k o') + P('M20 288C110 304 290 304 390 274', 'ln wl s3') + C(196, 312, 50, 'w o') + C(196, 312, 40, 'l o') + rep(8, (i) => G(P('M-5-6V-48H5V-6Z', 'k o'), 196, 312, 1, i * 45)) + C(196, 312, 9, 'w o') + R(-300, 342, 1000, 100, 'p') + G(waves(350, 1000, 4, 16), -300, 0) +
    figure(326, 277, 1.2, { hat: 'fez', beard: 1, robe: 'k', trim: 'w', hold: rep(3, (i) => C(-8 + i * 8, -52, 2.4, 'w')) }) + figure(258, 288, 0.95, { hat: 'fez', robe: 't', trim: 'w' }) + figure(110, 288, 0.95, { hat: 'fez', beard: 1, robe: 'm', trim: 'w' }) + figure(68, 284, 0.95, { hat: 'fez', robe: 't', trim: 'w' }),
};
