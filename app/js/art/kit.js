// Everything a scene needs: drawing primitives plus figures and props shared by several stories.
import { svg, P, C, E, R, G, T, rep, dome, halfDome, minaret, windows, roundArch, arch, crenels, bricks, cypress, house, waves, sea, sun, crescent, star, galley, ferry, gull, figure, head, portrait, cat, tulip, carnation, saz, rosette, bud, stem, alem, cross } from './svg.js';
export * from './svg.js';
export { placeArt } from './places.js';

export const ground = (y = 330, c = 'l o') => R(-300, y, 1000, 500, c);
export const part = (i, inner) => `<g data-part="${i}">${inner}</g>`;

// ---------- Shared bits ----------
export const label = (x, y, t, c = 'ink', size = 19) => T(x, y, t, size, c, 'middle', 'sans');
export const flame = (x, y, s = 1) => G(P('M0 0C-22-4-24-30-10-46-10-34-4-30-2-34-6-52 4-68 10-76 8-58 24-44 20-22 18-8 10-2 0 0Z', 'r o') + P('M0-2C-9-6-9-18 0-32 8-20 10-8 0-2Z', 'w'), x, y, s);
export const crowd = (y, n = 9, hats = ['bare', 'hood', 'wreath'], s = 1) => rep(n, (i) => figure(((i + 0.5) * 400) / n, y + (i % 2) * 10, s, { hat: hats[i % hats.length], beard: (i * 7) % 3 === 0 ? 1 : 0, robe: ['k', 't', 'm', 'l'][i % 4], trim: 'w' }));
export const banner = (x, y, h, c, flip = 1) => P(`M${x} ${y}V${y - h}`, 'ln s3') + P(`M${x} ${y - h}h${52 * flip}l${-10 * flip} 17 ${10 * flip} 17h${-52 * flip}Z`, `${c} o`);
export const basilica = (x, y, s = 1) => G(R(-80, -70, 160, 70, 'w o') + P('M-90-70L0-112 90-70Z', 't o') + rep(6, (i) => R(-70 + i * 25.6, -58, 10, 58, 'l o')) + arch(-12, 0, 24, 40, 'k') + cross(0, -112, 1.3), x, y, s);
export const horse = (x, y, s = 1, c = 'k', flip = false) => G(P('M-22-36C-36-36-36-18-32-6', 'ln s3') + R(-18, -24, 5, 24, `${c} o`) + R(-10, -24, 5, 24, `${c} o`) + R(10, -24, 5, 24, `${c} o`) + P('M16-26L28-14 22-4', 'ln s3') + E(0, -31, 23, 11, `${c} o`) + P('M8-34L18-64 30-60 24-26Z', `${c} o`) + P('M17-64L22-74 27-66 44-52 40-45 26-50Z', `${c} o`) + P('M17-62L9-36M13-62L5-38', 'ln wl s1') + C(29, -59, 1.4, 'w'), x, y, s, 0, flip);
export const column = (x, y, h, broken) => R(x - 10, y - h, 20, h, 'w o') + P(`M${x - 4} ${y - h + 4}V${y - 4}M${x + 4} ${y - h + 4}V${y - 4}`, 'ln s1') + R(x - 15, y - 8, 30, 8, 't o') + (broken ? P(`M${x - 11} ${y - h}l6 8 5-10 6 9 5-8`, 'w o') : R(x - 15, y - h - 8, 30, 9, 't o'));

