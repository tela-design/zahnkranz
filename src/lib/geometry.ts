// Build-time geometry for the technical drawings. Pure functions, no runtime JS.

const rad = (deg: number) => (deg * Math.PI) / 180;
const r2 = (n: number) => Math.round(n * 100) / 100;

export function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  return [r2(cx + r * Math.cos(rad(deg))), r2(cy + r * Math.sin(rad(deg)))];
}

/** Closed path of a sprocket outline: trapezoid teeth between root and outer radius. */
export function sprocketPath(cx: number, cy: number, teeth: number, rOuter: number, rRoot: number, rotate = 0): string {
  const step = 360 / teeth;
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = rotate + i * step;
    // root, rise, tip, tip, fall
    pts.push(polar(cx, cy, rRoot, a - step * 0.5).join(' '));
    pts.push(polar(cx, cy, rRoot, a - step * 0.28).join(' '));
    pts.push(polar(cx, cy, rOuter, a - step * 0.14).join(' '));
    pts.push(polar(cx, cy, rOuter, a + step * 0.14).join(' '));
    pts.push(polar(cx, cy, rRoot, a + step * 0.28).join(' '));
  }
  return `M${pts.join(' L')} Z`;
}

/** Arc path (no fill area), angles in degrees, clockwise. */
export function arcPath(cx: number, cy: number, r: number, a0: number, a1: number): string {
  const [x0, y0] = polar(cx, cy, r, a0);
  const [x1, y1] = polar(cx, cy, r, a1);
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return `M${x0} ${y0} A${r} ${r} 0 ${large} 1 ${x1} ${y1}`;
}

/** Closed ring segment (e.g. a tyre section) between two radii. */
export function ringSegment(cx: number, cy: number, rIn: number, rOut: number, a0: number, a1: number): string {
  const [ox0, oy0] = polar(cx, cy, rOut, a0);
  const [ox1, oy1] = polar(cx, cy, rOut, a1);
  const [ix1, iy1] = polar(cx, cy, rIn, a1);
  const [ix0, iy0] = polar(cx, cy, rIn, a0);
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return `M${ox0} ${oy0} A${rOut} ${rOut} 0 ${large} 1 ${ox1} ${oy1} L${ix1} ${iy1} A${rIn} ${rIn} 0 ${large} 0 ${ix0} ${iy0} Z`;
}

/** Points evenly spaced on a circle (bolt holes, chain pins …). */
export function ring(cx: number, cy: number, r: number, count: number, offset = 0): [number, number][] {
  return Array.from({ length: count }, (_, i) => polar(cx, cy, r, offset + (360 / count) * i));
}

/** Chain links along a straight line from (x0,y0) to (x1,y1). */
export function chainLinks(x0: number, y0: number, x1: number, y1: number, pitch = 14) {
  const len = Math.hypot(x1 - x0, y1 - y0);
  const n = Math.floor(len / pitch);
  const angle = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
  return {
    angle: r2(angle),
    pins: Array.from({ length: n + 1 }, (_, i) => [r2(x0 + ((x1 - x0) * i) / n), r2(y0 + ((y1 - y0) * i) / n)] as [number, number]),
  };
}
