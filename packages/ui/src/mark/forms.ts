import type { Tone } from '#mark/colour.ts';
import type { Member } from '#mark/geometry.ts';

export interface Form {
  member: Member;
  tone: Tone;
  fill: number;
  rings: number;
  echo: number;
}

export const form = (
  count: number,
  [offset, swing, long, short, twist]: [number, number, number, number, number],
  tone: Tone,
  [fill, rings, echo]: [number, number, number] = [1, 0, 0],
): Form => ({ member: { count, shape: { offset, swing, long, short, twist } }, tone, fill, rings, echo });
