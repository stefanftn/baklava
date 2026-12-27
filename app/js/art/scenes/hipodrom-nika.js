// Hippodrome and the Nika riots. Every scene is 400 x 400 on pale sky.
import { P, C, R, G, T, rep, house, figure, placeArt, ground, part, flame, crowd, banner, basilica, horse } from '../kit.js';

export default {
  'plavi-zeleni': () => ground(300) + crowd(300, 11, ['bare', 'wreath'], 0.62) + R(-300, 296, 1000, 14, 'w o') + figure(116, 392, 1.75, { hat: 'helmet', robe: 'k', trim: 'm' }) + figure(284, 392, 1.75, { hat: 'helmet', robe: 't', trim: 'l' }) + banner(44, 392, 316, 'k', 1) + banner(356, 392, 316, 't', -1),
  'nika-krik': () => crowd(250, 9, ['bare', 'hood', 'wreath'], 0.8) + crowd(330, 8, ['wreath', 'bare', 'hood'], 1.05) + crowd(420, 7, ['bare', 'hood', 'wreath'], 1.35) + banner(120, 330, 250, 'k', 1) + banner(284, 330, 250, 't', -1) + T(200, 62, 'NIKA', 54, 'r'),
  'grad-gori': () => ground(334) + G(placeArt('irina'), 78, 336, 1.15) + G(basilica(0, 0, 0.9), 210, 336) + house(296, 336, 44, 56) + house(344, 336, 40, 44, 'w', 't') + flame(70, 262, 1.2) + flame(130, 332, 0.9) + flame(206, 238, 1.5) + flame(262, 300, 1) + flame(318, 266, 1.3) + flame(368, 286, 0.9) + P('M60 160C40 130 90 116 70 80M210 100C190 70 236 58 214 20M330 170C310 140 356 124 334 84', 'ln s1'),
  narzes: () => crowd(300, 10, ['bare', 'wreath'], 0.66) + R(-300, 296, 1000, 12, 'w o') + ground(308) + figure(200, 384, 1.9, { hat: 'bare', robe: 'w', trim: 't', hold: P('M24-34C10-22 10 0 28 0 48 0 48-22 36-34 40-42 34-46 30-42 24-46 20-40 24-34Z', 'r o') + P('M24-34H36', 'ln') }) + rep(5, (i) => C(262 + i * 16, 376 - (i % 2) * 8, 6, 'w o')),
  spina: () => ground(268) + P('M-300 268H700M-300 392H700', 'ln') + R(20, 300, 360, 34, 'w o') +
    part(0, G(P('M-20 0L-13-168 0-190 13-168 20 0Z', 'w o') + rep(8, (i) => P(`M-6 ${-152 + i * 18}h12M-5 ${-145 + i * 18}l9 7M5 ${-145 + i * 18}l-9 7`, 'ln s1')) + R(-30, 0, 60, 24, 't o') + rep(5, (i) => C(-22 + i * 11, 12, 3, 'w')), 100, 302)) +
    part(1, G(P('M-12 0C-24-20 18-34 6-56-10-76 20-90 8-112-4-128 12-140 10-150', 'ln s3 snake') + P('M12 0C22-20-18-34-4-56 12-76-18-90-6-112 6-128-8-140-8-150', 'ln s3 snake tl') + P('M10-150l14-12-4-8-14 8ZM-8-150l-14-12 4-8 14 8Z', 't o') + R(-20, 0, 40, 10, 'w o'), 200, 304)) +
    part(2, G(P('M-22 0L-16-150 0-172 16-150 22 0Z', 'w o') + rep(13, (i) => P(`M${-21 + i * 0.4} ${-10 - i * 11}H${21 - i * 0.4}`, 'ln s1')) + R(-30, 0, 60, 14, 't o'), 300, 302)) +
    part(3, rep(4, (i) => horse(70 + i * 84, 392, 0.86, i % 2 ? 't' : 'k'))),
};
