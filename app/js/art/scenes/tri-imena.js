// Three names of the city. Every scene is 400 x 400 on pale sky.
import { P, C, R, G, T, rep, dome, crenels, bricks, cypress, house, waves, sea, sun, star, galley, figure, ground, part, label, column } from '../kit.js';

export default {
  'dve-obale': () => sun(196, 78, 26) + sea(236) + P('M-300 400V206C-160 190-60 196 40 214 92 224 120 250 128 290 132 330 110 372 96 400Z', 'l o') + P('M700 400V220C560 200 420 208 350 226 310 240 290 270 296 300 300 340 324 380 330 400Z', 'l o') +
    house(318, 262, 24, 22) + house(348, 254, 26, 26, 'w', 't') + house(330, 300, 26, 24, 'w', 'k') + house(364, 296, 24, 24) + G(cypress(0, 0, 54), 40, 240) + G(cypress(0, 0, 40), 66, 246) + star(54, 150, 13, 'r o') + G(galley(0, 0, 0.95, { flip: true }), 208, 318) + label(50, 328, 'Vizantion') + label(352, 352, 'Halkedon'),
  poluostrvo: () => R(-300, -300, 1000, 1000, 'l') +
    part(2, P('M-300 700V318C-60 300 20 316 80 322 150 330 210 320 252 292 280 300 300 330 306 380 312 460 380 560 400 700Z', 'p o') + G(waves(350, 210, 3, 16), 30, 0) + label(130, 340, 'Mramorno more')) +
    part(0, P('M252 292C262 262 262 226 276 190 292 150 288 104 306 60 318 20 316-120 340-300H420C392-120 380 20 372 60 358 108 356 152 346 196 338 236 336 280 306 380 300 330 280 300 252 292Z', 'm o') + G(label(0, 0, 'Bosfor'), 326, 150, 1, -80)) +
    part(1, P('M276 190C230 196 180 176 140 140 118 118 96 92 70 84 90 122 112 162 148 188 190 216 226 230 262 238 262 226 268 210 276 190Z', 't o') + G(label(0, 0, 'Zlatni rog', 'w'), 188, 199, 1, 24)) +
    part(3, P('M92 160C70 200 66 250 78 322', 'ln s3 wallline') + rep(6, (i) => R(74 - i * 1.4 + (i > 2 ? (i - 2) * 2.4 : 0), 166 + i * 28, 14, 14, 'r o'))) +
    rep(7, (i) => dome([128, 156, 190, 222, 150, 190, 226][i], [212, 238, 246, 262, 274, 288, 284][i], 11, { ribs: 1, top: '', c: 'w' })) + label(172, 312 - 6, 'grad') ,
  razrusen: () => ground(326) + column(60, 330, 120, true) + column(116, 330, 74, true) + P('M150 330l22-26 30 10 18-18 34 34Z', 'w o') + column(286, 330, 170) + column(344, 330, 170) + R(262, 140, 108, 16, 't o') + P('M258 140L316 104 374 140Z', 'w o') + G(crenels(0, 0, 90, 60, 6) + bricks(0, 0, 90, 58), 150, 296) + sun(200, 84, 24),
  'imena-naroda': () => ground(336) + figure(74, 338, 1.35, { hat: 'helmet', beard: 2, robe: 'm', trim: 'w', hold: P('M30 0V-92', 'ln s3') + P('M30-90C50-92 52-66 32-64Z', 'w o') }) + figure(200, 338, 1.35, { hat: 'bare', beard: 1, robe: 't', trim: 'w' }) + figure(326, 338, 1.35, { hat: 'wreath', beard: 1, robe: 'k', trim: 'l' }) +
    [['Miklagard', 74, 108], ['Carigrad', 200, 66], ['Grad', 326, 108]].map(([t, x, y]) => P(`M${x - 60} ${y - 30}H${x + 60}V${y + 14}H${x + 8}L${x} ${y + 30} ${x - 8} ${y + 14}H${x - 60}Z`, 'w o') + T(x, y, t, 23)).join(''),
  koverta: () => P('M52 110H348V310H52Z', 'w o') + P('M52 110L200 226 348 110', 'ln') + P('M52 310L160 196M348 310L240 196', 'ln s1') + G(P('M0 0H76V88H0Z', 'w o') + P('M6 6H70V82H6Z', 't o') + dome(38, 60, 20, { c: 'w', ts: 0.7 }) + R(14, 60, 48, 14, 'w o'), 292, 62) + G(P('M-90-24H90V24H-90Z', 'w o') + T(0, 9, 'İstanbul', 32, 'r'), 200, 268) + P('M262 84C250 74 236 74 224 84S198 94 186 84M262 100C250 90 236 90 224 100S198 110 186 100', 'ln s1'),
  tabla: () => ground(340) + R(60, 60, 280, 190, 'k o') + P('M60 60H340V250H60Z', 'ln s3') + T(200, 130, 'A B C Ç D', 40, 'w') + T(200, 184, 'Ğ I İ Ö Ş', 40, 'w') + T(200, 232, 'İstanbul', 32, 'w') + P('M96 250L78 342M304 250L322 342', 'ln s3') + figure(342, 372, 1.5, { hat: 'bare', robe: 't', trim: 'w', flip: true, hold: P('M22-40L52-84', 'ln s3') }),
};
