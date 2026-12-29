// Small drawings of landmarks for the map, cards and tiles. Box: x -60..60, base line at y 0, up to about 105 high.
import { P, C, E, R, G, rep, dome, halfDome, minaret, windows, roundArch, arch, crenels, bricks, cypress, house, waves, alem, tulip, rosette, galley, ferry, cat, star } from './svg.js';

const base = (w = 58) => P(`M${-w} 0H${w}`, 'ln s3');
const cannonTower = (x, w, h, c = 'w') => R(x - w / 2, -h, w, h, `${c} o`) + bricks(x - w / 2, 0, w, h) + crenels(x - w / 2 - 2, -h, w + 4, 6, 4, `${c} o`);
const coneTower = (x, w, h, roof = 'k') => R(x - w / 2, -h, w, h, 'w o') + bricks(x - w / 2, 0, w, h) + P(`M${x - w / 2 - 3} ${-h}L${x} ${-h - w * 1.1}L${x + w / 2 + 3} ${-h}Z`, `${roof} o`) + R(x - 2.5, -h * 0.75, 5, 10, 'k');
const mosque = ({ r = 24, min = 2, balc = 1, mh = 84, c = 't', side = 14, drum = 9, body = 30, w = 40 } = {}) => {
  const xs = min === 1 ? [w + 9] : min === 2 ? [-w - 9, w + 9] : min === 4 ? [-w - 12, -w - 1, w + 1, w + 12] : [-w - 16, -w - 7, -w + 2, w - 2, w + 7, w + 16];
  const back = min >= 4 ? xs.filter((_, i) => i === 1 || i === xs.length - 2).map((x) => minaret(x, 0, mh * 0.8, { balconies: 1, w: 4.5 })).join('') : '';
  const front = min >= 4 ? xs.filter((_, i) => i !== 1 && i !== xs.length - 2).map((x) => minaret(x, 0, mh, { balconies: balc, w: 5 })).join('') : xs.map((x) => minaret(x, 0, mh, { balconies: balc, w: 5.5 })).join('');
  return back + halfDome(-r * 0.72, -body, side, -1) + halfDome(r * 0.72, -body, side, 1) + dome(0, -body, r, { c, drum, ts: 0.8 }) + R(-w, -body, w * 2, body, 'w o') +
    windows(-w + 5, -body * 0.55, Math.floor((w * 2 - 6) / 12), 6, body * 0.3, 6, 'm') + arch(-7, 0, 14, body * 0.52, 'k') + front + base(min >= 4 ? 60 : 56);
};

export const PLACE_ART = {
  hagia: () => minaret(-51, 0, 72, { w: 7, c: 'w' }) + minaret(51, 0, 72, { w: 7, c: 'w' }) + minaret(-38, 0, 58, { w: 5 }) + minaret(38, 0, 58, { w: 5 }) +
    halfDome(-18, -38, 20, -1) + halfDome(18, -38, 20, 1) + dome(0, -44, 26, { drum: 8, flat: 0.72, ribs: 5, ts: 0.9 }) +
    P('M-32 0V-34L-24-44H24L32-34V0Z', 'w o') + P('M-20-14A20 20 0 0 1 20-14Z', 'p o') + windows(-14, -18, 3, 6, 9, 5) + P('M-32-14H32', 'ln') +
    P('M-32 0L-44 0-40-28-32-34ZM32 0L44 0 40-28 32-34Z', 'r o') + arch(-6, 0, 12, 13, 'k') + windows(-27, -3, 2, 5, 8, 4, 'm') + windows(13, -3, 2, 5, 8, 4, 'm') + base(60),
  // before 1453: no minarets, a cross on the dome
  hagiaCrkva: () => cypress(-52, 0, 36) + cypress(52, 0, 36) + halfDome(-18, -38, 20, -1) + halfDome(18, -38, 20, 1) + dome(0, -44, 26, { drum: 8, flat: 0.72, ribs: 5, ts: 0.9, top: 'cross' }) +
    P('M-32 0V-34L-24-44H24L32-34V0Z', 'w o') + P('M-20-14A20 20 0 0 1 20-14Z', 'p o') + windows(-14, -18, 3, 6, 9, 5) + P('M-32-14H32', 'ln') +
    P('M-32 0L-44 0-40-28-32-34ZM32 0L44 0 40-28 32-34Z', 'w o') + arch(-6, 0, 12, 13, 'k') + windows(-27, -3, 2, 5, 8, 4, 'm') + windows(13, -3, 2, 5, 8, 4, 'm') + base(60),
  gradic: () => house(-34, 0, 22, 22) + house(-8, 0, 26, 30, 'w', 't') + house(22, 0, 24, 24, 'w', 'k') + cypress(46, 0, 40) + base(56),
  topkapi: () => cypress(-54, 0, 40) + cypress(54, 0, 40) + coneTower(-27, 20, 54) + coneTower(27, 20, 54) + R(-18, -40, 36, 40, 'w o') + crenels(-18, -40, 36, 6, 5) + arch(-9, 0, 18, 26, 'k') + R(-13, -36, 26, 6, 't o') + base(60),
  cisterna: () => P('M-58-70H58V-62H-58Z', 't o') + rep(4, (i) => { const x = -45 + i * 30; return P(`M${x - 15}-62C${x - 13}-54 ${x - 7}-50 ${x - 5}-46H${x + 5}C${x + 7}-50 ${x + 13}-54 ${x + 15}-62`, 'w o') + P(`M${x - 6}-46H${x + 6}L${x + 4}-40H${x - 4}Z`, 't o') + R(x - 3.5, -40, 7, 32, 'w o') + R(x - 5.5, -8, 11, 5, 'k'); }) + R(-58, -4, 116, 14, 'p') + waves(0, 116, 1).replace('d="M0', 'd="M-58') + base(0),
  hipodrom: () => P('M-10 0L-6-84 0-94 6-84 10 0Z', 'w o') + rep(5, (i) => P(`M${-3}${-74 + i * 14}h6M-2 ${-69 + i * 14}l4 5M2 ${-69 + i * 14}l-4 5`, 'ln s1')) + R(-16, -10, 32, 10, 't o') + R(-21, -3, 42, 6, 'k') +
    P('M34 0C28-8 40-12 34-20 28-28 40-32 34-40 28-46 36-52 34-58', 'ln s3 tl') + P('M40 0C34-8 28-12 34-20 40-28 28-32 34-40', 'ln') + P('M-44 0V-62M-50 0V-56L-44-66-38-56V0Z', 'w o') + bricks(-50, 0, 12, 54) + base(58),
  sulejmanija: () => mosque({ r: 26, min: 4, balc: 3, mh: 80, side: 17, body: 30, w: 36 }),
  plava: () => mosque({ r: 24, min: 6, balc: 3, mh: 76, side: 18, body: 32, w: 40, c: 'm' }),
  sehzade: () => mosque({ r: 23, min: 2, balc: 2, mh: 72, side: 16, body: 28, w: 36 }),
  fatih: () => mosque({ r: 24, min: 2, balc: 2, mh: 80, side: 18, body: 30, w: 38, c: 'k' }),
  yeni: () => mosque({ r: 21, min: 2, balc: 3, mh: 66, side: 18, body: 34, w: 38 }) + waves(8, 116, 1).replace('d="M0', 'd="M-58'),
  rustem: () => mosque({ r: 24, min: 1, balc: 1, mh: 68, side: 10, body: 34, w: 32 }) + rep(5, (i) => rosette(-26 + i * 13, -30, 4, 6)),
  sokolu: () => minaret(38, 0, 74, { w: 5.5 }) + dome(0, -34, 25, { drum: 9, ts: 0.8 }) + R(-31, -34, 62, 34, 'w o') + R(-31, -34, 62, 8, 't o') + arch(-9, 0, 18, 24, 'r o') + arch(-5, 0, 10, 16, 'w o') + windows(-27, -6, 2, 5, 11, 3, 'm') + windows(14, -6, 2, 5, 11, 3, 'm') + base(52),
  mihrimah: () => mosque({ r: 27, min: 1, balc: 1, mh: 78, side: 8, body: 34, w: 32, c: 'l' }),
  // on a hill; four tall minarets with three balconies, two lower ones with two at the outer ends
  camlidza: () => P('M-60 0C-50-14-34-19 0-19S50-14 60 0Z', 't o') + rep(2, (i) => cypress(i ? 40 : -40, -3, 13) + house(i ? 14 : -26, -2, 12, 8, 'w', 'r')) +
    rep(2, (i) => { const q = i ? 1 : -1; return minaret(q * 48, -13, 50, { balconies: 2, w: 4 }) + minaret(q * 29, -17, 66, { balconies: 3, w: 4.5 }) + minaret(q * 38.5, -15, 66, { balconies: 3, w: 4.5 }); }) +
    halfDome(-13, -37, 13, -1) + halfDome(13, -37, 13, 1) + dome(0, -39, 18, { c: 'm', drum: 7, ts: 0.7 }) + R(-30, -38, 60, 21, 'w o') + windows(-26, -24, 7, 4.5, 8, 3.4, 'm') + arch(-5, -17, 10, 14, 'k') + base(60),
  ejup: () => cypress(-56, 0, 50) + cypress(57, 0, 50) + mosque({ r: 20, min: 2, balc: 2, mh: 64, side: 14, body: 26, w: 32, c: 't' }),
  carsija: () => rep(3, (r) => rep(4 - r % 2, (i) => dome(-39 + i * 26 + (r % 2) * 13, -30 - r * 13, 12, { top: '', ribs: 1, c: r % 2 ? 'l' : 't' }))) + R(-52, -32, 104, 32, 'w o') + arch(-14, 0, 28, 30, 'k') + arch(-9, 0, 18, 22, 'r o') + arch(-44, 0, 18, 20, 'p o') + arch(26, 0, 18, 20, 'p o') + base(58),
  misir: () => rep(5, (i) => dome(-40 + i * 20, -34, 9, { top: '', ribs: 1, c: 'l' })) + R(-52, -34, 104, 34, 'w o') + dome(0, -40, 15, { ts: 0.6 }) + R(-17, -40, 34, 40, 'w o') + arch(-10, 0, 20, 28, 'k') + rep(4, (i) => G(P('M-7 0L0-12 7 0Z', i % 2 ? 'r o' : 't o'), [-43, -27, 27, 43][i], -2)) + base(58),
  galata: () => R(-19, -62, 38, 62, 'w o') + bricks(-19, 0, 38, 60) + R(-23, -70, 46, 8, 't o') + R(-18, -80, 36, 10, 'w o') + windows(-14, -72, 4, 4, 7, 4) + P('M-22-80L0-112 22-80Z', 'k o') + alem(0, -112, 0.6) + arch(-6, 0, 12, 16, 'k') + windows(-12, -38, 3, 4, 8, 6) + house(-56, 0, 28, 22, 'w', 't') + house(28, 0, 26, 26, 'w', 'r') + base(60),
  most: () => P('M-60-20H60V-13H-60Z', 'w o') + rep(5, (i) => R(-50 + i * 23, -13, 8, 15, 'w o')) + rep(6, (i) => P(`M${-52 + i * 21}-20v-10l10-14`, 'ln') + P(`M${-42 + i * 21}-44v30`, 'ln s1')) + waves(2, 116, 2, 9).replace(/d="M/g, 'd="M').replace(/d="M0/g, 'd="M-58').replace(/d="M-13/g, 'd="M-58'),
  devojacka: () => P('M-46 6C-40-8 40-8 46 6Z', 'l o') + R(-30, -16, 60, 16, 'w o') + windows(-25, -3, 5, 5, 8, 6, 'm') + R(-12, -52, 24, 36, 'w o') + P('M-16-52H16V-47H-16Z', 't o') + windows(-7, -28, 2, 5, 11, 4) + dome(0, -52, 11, { ribs: 1, ts: 0 , top: '' }) + P('M0-61V-86', 'ln') + P('M0-86L18-80 0-74Z', 'r o') + waves(8, 116, 2, 9).replace(/d="M(0|-13)/g, 'd="M-58'),
  dolmabahce: () => R(-56, -26, 112, 26, 'w o') + R(-16, -44, 32, 44, 'w o') + P('M-19-44L0-56 19-44Z', 't o') + windows(-52, -5, 5, 4, 14, 3.2, 'm') + windows(20, -5, 5, 4, 14, 3.2, 'm') + roundArch(-6, 0, 12, 26, 'k') + rep(2, (i) => R(i ? 9 : -14, -38, 5, 36, 'l o')) + R(-58, -30, 42, 4, 't o') + R(16, -30, 42, 4, 't o') + waves(8, 116, 1).replace('d="M0', 'd="M-58'),
  bosforski: () => P('M-60-24Q0-34 60-24V-20Q0-30-60-20Z', 'k o') + R(-37, -84, 7, 86, 'w o') + R(30, -84, 7, 86, 'w o') + P('M-60-40Q-46-60-33-82Q0-12 33-82Q46-60 60-40', 'ln') + rep(9, (i) => { const x = -24 + i * 6; return P(`M${x} ${-82 + 50 * (1 - (x / 33) ** 2)}V-28`, 'ln s1'); }) + waves(4, 116, 2, 9).replace(/d="M(0|-13)/g, 'd="M-58'),
  rumeli: () => coneTower(-36, 26, 50, 't') + coneTower(38, 24, 44, 't') + P('M-26 0V-22L0-16 28-24V0Z', 'w o') + bricks(-26, 0, 54, 18) + coneTower(2, 26, 66, 'k') + crenels(-24, -22, 14, 4, 3) + crenels(15, -22, 14, 4, 3) + base(58),
  anadolu: () => cannonTower(0, 34, 58) + cannonTower(-34, 20, 32) + cannonTower(36, 20, 30) + house(-60, 0, 14, 12, 'w', 'r') + waves(8, 116, 1).replace('d="M0', 'd="M-58'),
  bedemi: () => cannonTower(-40, 22, 56) + cannonTower(40, 22, 56) + R(-29, -34, 58, 34, 'w o') + crenels(-29, -34, 58, 5, 7) + bricks(-29, 0, 58, 32) + R(-60, -14, 120, 14, 'p o') + crenels(-60, -14, 120, 4, 13, 'w o') + P('M-60 6H60', 'ln wave') + base(60),
  beogradska: () => cannonTower(-26, 24, 62) + cannonTower(26, 24, 62) + R(-14, -46, 28, 46, 'w o') + crenels(-14, -46, 28, 5, 4) + roundArch(-10, 0, 20, 32, 'k') + P('M-10-12H10M-5-32V0M5-32V0', 'ln wl s1') + rosette(0, -39, 5, 6, 't', 't', 'r') + base(52),
  jedikule: () => rep(5, (i) => coneTower(-46 + i * 23, 16, i % 2 ? 40 : 56, i % 2 ? 't' : 'k')) + R(-40, -20, 80, 20, 'w o') + bricks(-40, 0, 80, 18) + roundArch(-7, 0, 14, 16, 'r o') + base(58),
  suma: () => rep(4, (i) => { const x = -44 + i * 29; const h = i % 2 ? 66 : 54; return R(x - 3, -h * 0.45, 6, h * 0.45, 'w o') + E(x, -h * 0.68, 17, h * 0.36, i % 2 ? 't o' : 'l o') + P(`M${x} ${-h * 0.4}V${-h * 0.85}M${x} ${-h * 0.55}l7-8M${x} ${-h * 0.62}l-7-8`, 'ln s1'); }) + P('M-58 0C-30-10-6 6 18-4 34-10 48-2 58 0', 'ln') + rep(3, (i) => roundArch(-20 + i * 14, 2, 10, 12, 'w o')) + R(-23, -14, 46, 4, 'r o'),
  hora: () => dome(-24, -34, 12, { drum: 7, ts: 0.5, top: '', c: 'l' }) + dome(24, -34, 12, { drum: 7, top: '', c: 'l' }) + dome(0, -36, 17, { drum: 10, top: '', ribs: 5 }) + R(-42, -34, 84, 34, 'w o') + rep(5, (i) => roundArch(-39 + i * 16.2, 0, 13, 26, i % 2 ? 'p o' : 'm o')) + minaret(50, 0, 54, { w: 5 }) + base(56),
  irina: () => dome(0, -44, 21, { drum: 13, top: '', ribs: 5 }) + P('M-46 0V-24L-26-36H26L46-24V0Z', 'r o') + rep(6, (i) => P(`M-46 ${-4 - i * 4}H46`, 'ln wl s1')) + windows(-34, -8, 6, 6, 14, 6, 'w o') + base(56),
  pantokrator: () => dome(-32, -34, 12, { drum: 8, top: '', c: 'l' }) + dome(32, -34, 12, { drum: 8, top: '', c: 'l' }) + dome(0, -34, 15, { drum: 12, top: '' }) + R(-48, -34, 96, 34, 'r o') + rep(4, (i) => P(`M-48 ${-7 - i * 7}H48`, 'ln wl s1')) + rep(3, (i) => roundArch(-42 + i * 32, 0, 20, 24, 'w o') + roundArch(-37 + i * 32, 0, 10, 15, 'k')) + minaret(-54, 0, 58, { w: 4.5 }) + base(58),
  valens: () => R(-60, -62, 120, 6, 't o') + rep(6, (i) => R(-60 + i * 22.5, -56, 7, 56, 'w o')) + rep(5, (i) => P(`M${-53 + i * 22.5}-56V-50H${-37.5 + i * 22.5}V-56`, 'w o') + P(`M${-53 + i * 22.5}-28V-42A7.7 7.7 0 0 1 ${-37.5 + i * 22.5}-42V-28`, 'p o') + P(`M${-53 + i * 22.5} 0V-14A7.7 7.7 0 0 1 ${-37.5 + i * 22.5}-14V0`, 'p o') + R(-53 + i * 22.5, -28, 15.5, 6, 'w o')) + base(60),
  stub: () => R(-9, -80, 18, 70, 'w o') + rep(6, (i) => R(-11, -76 + i * 11, 22, 4, i % 2 ? 'k' : 't o')) + R(-15, -10, 30, 10, 'w o') + R(-20, -3, 40, 5, 'k') + P('M-12-80H12L9-88H-9Z', 'w o') + base(40),
  muzej: () => R(-50, -34, 100, 34, 'w o') + P('M-22-34L0-50 22-34Z', 't o') + R(-20, -34, 40, 5, 'k') + rep(4, (i) => R(-18 + i * 11, -29, 4, 26, 'l o')) + windows(-46, -8, 3, 5, 14, 3, 'm') + windows(24, -8, 3, 5, 14, 3, 'm') + R(-24, -3, 48, 4, 'k') + base(56),
  hajdarpasa: () => R(-44, -44, 88, 44, 'w o') + P('M-44-44L-36-60H36L44-44Z', 'k o') + coneTower(-46, 14, 56, 'k') + coneTower(46, 14, 56, 'k') + windows(-34, -26, 6, 6, 11, 6, 'm') + windows(-34, -6, 6, 6, 13, 6, 'm') + C(0, -52, 5, 'w o') + P('M0-55v3h3', 'ln s1') + waves(8, 116, 1).replace('d="M0', 'd="M-58'),
  ortakoj: () => minaret(-34, 0, 78, { w: 4 }) + minaret(34, 0, 78, { w: 4 }) + dome(0, -46, 20, { ribs: 5, ts: 0.7 }) + R(-24, -46, 48, 46, 'w o') + P('M-24-46C-14-56 14-56 24-46Z', 't o') + rep(3, (i) => roundArch(-20 + i * 15, -4, 10, 32, 'm o')) + R(-46, -14, 22, 14, 'w o') + R(24, -14, 22, 14, 'w o') + waves(8, 116, 2, 9).replace(/d="M(0|-13)/g, 'd="M-58'),
  bejlerbej: () => R(-48, -30, 96, 30, 'w o') + P('M-52-30L-44-42H44L52-30Z', 't o') + windows(-43, -4, 9, 5, 18, 5, 'm') + P('M-60 0L-54-22-48 0ZM60 0L54-22 48 0Z', 'r o') + waves(8, 116, 1).replace('d="M0', 'd="M-58'),
  cesma: () => P('M-54-46C-30-62 30-62 54-46Z', 'k o') + dome(0, -54, 9, { ribs: 1, ts: 0.6 }) + R(-38, -46, 76, 46, 'w o') + arch(-14, 0, 28, 40, 't o') + arch(-8, -8, 16, 24, 'w o') + tulip(-27, -10, 0.45) + tulip(27, -10, 0.45) + R(-10, -8, 20, 6, 'k') + base(50),
  patrijarsija: () => R(-40, -30, 80, 30, 'w o') + P('M-40-30L0-50 40-30Z', 't o') + P('M0-50v-14M-5-59h10', 'ln') + C(0, -37, 5, 'r o') + rep(3, (i) => roundArch(-28 + i * 21, 0, 14, 21, i === 1 ? 'k' : 'm o')) + base(50),
  istiklal: () => house(-60, 0, 26, 54, 'w', 't') + house(34, 0, 26, 50, 'w', 'k') + P('M-28-60H28', 'ln s1') + P('M0-60V-46', 'ln') + R(-28, -44, 56, 34, 'r o') + R(-28, -38, 56, 14, 'w o') + rep(4, (i) => R(-24 + i * 13, -36, 9, 10, 'p o')) + C(-14, -5, 5, 'w o') + C(14, -5, 5, 'w o') + base(60),
  brod: () => galley(0, -8, 0.8) + waves(4, 116, 2, 9).replace(/d="M(0|-13)/g, 'd="M-58'),
  vapur: () => ferry(0, -10, 0.72) + waves(2, 116, 2, 9).replace(/d="M(0|-13)/g, 'd="M-58'),
  macka: () => cat(0, 0, 1.2),
};
export const placeArt = (id) => (PLACE_ART[id] || PLACE_ART.stub)();
export { star };
