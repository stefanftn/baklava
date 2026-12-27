// Words shared by the tree and the cards.
export const shortName = (p) => p.name.replace(/-(sultan|hatun)$/, '');
// Keeps the number of a ruler on the same line as the name.
export const tied = (s) => s.replace(/ (?=[IVX]+\b)/g, '\u00a0');
export const reignText = (p) => p.reign.map(([a, b]) => (a === b ? `${a}.` : `${a}. do ${b}.`)).join(', ');
const WOMEN = new Set(['teodora', 'simonida', 'olivera', 'jelena-dragas', 'mara']);
export const isWoman = (p) => p.group === 'zene' || WOMEN.has(p.id);
export const lifeText = (p) => {
  const dot = (s) => (/\d$/.test(s) ? `${s}.` : s);
  if (p.born && p.died && / (i|ili) /.test(p.born + p.died)) return `rođenje ${dot(p.born)}, smrt ${dot(p.died)}`;
  if (p.born && p.died) return `${dot(p.born)} do ${dot(p.died)}`;
  return p.died ? `rođenje nije zabeleženo, smrt ${dot(p.died)}` : '';
};
