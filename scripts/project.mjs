// Geography -> map units. The map is a drawing, not a navigation tool: the old city is enlarged with two smooth
// lenses so that its landmarks do not pile up. Everything on the map goes through the same function.
export const BBOX = { w: 28.88, e: 29.15, s: 40.955, n: 41.225 };
const K = Math.cos((41.05 * Math.PI) / 180);
const S = 4911; // units per degree of latitude
const LENSES = [ // [lon, lat, strength, radius in degrees]
  [28.9785, 41.0085, 2.6, 0.0075],
  [28.966, 41.0165, 1.5, 0.042],
];
export function project(lon, lat) {
  let x = (lon - BBOX.w) * K, y = BBOX.n - lat;
  for (const [cl, ca, a, s] of LENSES) {
    const cx = (cl - BBOX.w) * K, cy = BBOX.n - ca, dx = x - cx, dy = y - cy;
    const f = 1 + a / (1 + (dx * dx + dy * dy) / (s * s));
    x = cx + dx * f; y = cy + dy * f;
  }
  return [Math.round(x * S * 10) / 10, Math.round(y * S * 10) / 10];
}
// Adds x, y to places and to the "via" points of routes.
export function projectContent(content) {
  for (const p of content.places) {
    const [x, y] = project(p.lon, p.lat);
    p.x = x + (p.dx || 0); p.y = y + (p.dy || 0);
    delete p.dx; delete p.dy;
  }
  for (const p of content.pins) [p.x, p.y] = project(p.lon, p.lat);
  for (const r of content.routes) for (const s of r.stops) if (s.via) s.via = s.via.map(([lon, lat]) => project(lon, lat));
  return content;
}
