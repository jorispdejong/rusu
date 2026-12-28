export type Point = { x: number; y: number };

export type Box = { x: number; y: number; width: number; height: number };

export const middleY = (box: Box): number => box.y + box.height / 2;
