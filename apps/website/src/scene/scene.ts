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
  pointer: Point | null;
  isDark: boolean;
  note: (text: string) => void;
}

export interface Scene {
  draw: (frame: Frame) => void;
  press?: (point: Point, frame: Frame) => void;
}

export const clamp = (value: number, low = 0, high = 1): number => Math.min(high, Math.max(low, value));

export const smooth = (share: number): number => share * share * (3 - 2 * share);

export const overshoot = (share: number): number => {
  const pull = 1.70158;
  const back = share - 1;

  return 1 + (pull + 1) * back ** 3 + pull * back ** 2;
};
