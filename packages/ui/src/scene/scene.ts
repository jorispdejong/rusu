export interface Point {
  x: number;
  y: number;
}

export interface Frame {
  context: CanvasRenderingContext2D;
  width: number;
  height: number;
  seconds: number;
  delta: number;
  isDark: boolean;
  isStill: boolean;
  note: (text: string) => void;
}

export interface Scene {
  draw: (frame: Frame) => void;
}

export const clamp = (value: number, low = 0, high = 1): number => Math.min(high, Math.max(low, value));

export const smooth = (share: number): number => share * share * (3 - 2 * share);
