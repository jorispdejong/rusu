import { r4 } from '#logo/geometry/format.ts';
import type { Mark } from '#logo/mark/build.ts';

export type Place = (k: number, mark: Mark) => string;

export function outward(d: number): Place {
  return (k, mark) => {
    const c = mark.loops[k].c, far = Math.hypot(c[0], c[1]) || 1;
    return `translate(${r4((c[0] / far) * d)} ${r4((c[1] / far) * d)})`;
  };
}

export function placed(layers: string, transform: string): string {
  return transform ? `<g transform="${transform}">${layers}</g>` : layers;
}
