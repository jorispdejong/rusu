import type { Point } from '#scene/scene.ts';

export interface LostControl {
  level: () => number;
  pointer: () => Point | null;
  blasts: () => readonly (Point | null)[];
  searchAt: (level: number) => void;
  follow: (pointer: Point | null) => void;
  blast: (at: Point) => void;
}

export const createLostControl = (): LostControl => {
  let level = 0;
  let pointer: Point | null = null;
  const blasts: (Point | null)[] = [];

  return {
    level: () => level,
    pointer: () => pointer,
    blasts: () => blasts,
    searchAt: next => {
      level = next;
      blasts.push(null);
    },
    follow: next => {
      pointer = next;
    },
    blast: at => {
      blasts.push(at);
    },
  };
};
