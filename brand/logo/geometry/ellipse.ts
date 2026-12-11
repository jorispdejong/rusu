export const TAU = Math.PI * 2;

export type Point = [number, number];

export type Ellipse = { c: Point; rx: number; ry: number; rot: number };

export function pointAt(e: Ellipse, t: number): Point {
  const x = e.rx * Math.cos(t), y = e.ry * Math.sin(t);
  const c = Math.cos(e.rot), s = Math.sin(e.rot);
  return [e.c[0] + x * c - y * s, e.c[1] + x * s + y * c];
}

export function tangentAt(e: Ellipse, t: number): Point {
  const x = -e.rx * Math.sin(t), y = e.ry * Math.cos(t);
  const c = Math.cos(e.rot), s = Math.sin(e.rot);
  return [x * c - y * s, x * s + y * c];
}

export function implicit(e: Ellipse, p: Point): number {
  const dx = p[0] - e.c[0], dy = p[1] - e.c[1];
  const c = Math.cos(e.rot), s = Math.sin(e.rot);
  const x = dx * c + dy * s, y = -dx * s + dy * c;
  return (x / e.rx) ** 2 + (y / e.ry) ** 2 - 1;
}

export function quarterTurns(p: Point, k: number): Point {
  let [x, y] = p;
  for (let i = 0; i < ((k % 4) + 4) % 4; i++) [x, y] = [-y, x];
  return [x, y];
}

export function turn(p: Point, angle: number): Point {
  return [p[0] * Math.cos(angle) - p[1] * Math.sin(angle), p[0] * Math.sin(angle) + p[1] * Math.cos(angle)];
}
