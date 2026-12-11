export type Stop = [number, string] | [number, string, number];

export type Tone = Stop[];

export const GREY: Tone = [[0, '#0b0b0c'], [0.18, '#2e2e30'], [0.45, '#77746f'], [0.72, '#bcb8b1'], [1, '#ebe7e1']];

export function hex(h: number, s: number, l: number): string {
  s /= 100;
  l /= 100;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number): string => {
    const k = (n + h / 30) % 12;
    return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0');
  };
  return '#' + f(0) + f(8) + f(4);
}

export function ramp(h: number, s: number, dark = 6, light = 91): Tone {
  const at = (t: number): number => dark + (light - dark) * t;
  return [[0, hex(h, s, at(0))], [0.18, hex(h, s, at(0.17))], [0.45, hex(h, s * 0.85, at(0.5))], [0.72, hex(h, s * 0.7, at(0.8))], [1, hex(h, s * 0.55, at(1))]];
}

export function hardEdged(colours: string[]): Tone {
  return colours.flatMap((c, i): Stop[] => [[i / colours.length, c], [(i + 1) / colours.length, c]]);
}

export function stops(tone: Tone): string {
  return tone.map(s => `<stop offset="${s[0]}" stop-color="${s[1]}" stop-opacity="${s[2] === undefined ? 1 : s[2]}"/>`).join('');
}
