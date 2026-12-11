import type { Point } from './ellipse.ts';

export const r4 = (n: number): string => Number(n.toFixed(4)).toString();

export const pt = (p: Point): string => r4(p[0]) + ' ' + r4(p[1]);

export const degrees = (rad: number): number => (rad * 180) / Math.PI;
