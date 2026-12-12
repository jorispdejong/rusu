import type { Member } from '@/mark/geometry';

const LOOP_COUNTS = [3, 4, 4, 5, 5, 6, 7];

const seeded = (seed: number): (() => number) => {
  let state = seed;

  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;

    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
};

export const familyOf = (seed: number, size: number): Member[] => {
  const random = seeded(seed);
  const between = (low: number, high: number): number => low + (high - low) * random();

  return Array.from({ length: size }, () => {
    const count = LOOP_COUNTS[Math.floor(random() * LOOP_COUNTS.length)]!;
    const long = between(0.5, 0.72);

    return {
      count,
      shape: {
        offset: between(0.24, 0.42),
        swing: between(-15, 15),
        long,
        short: long * between(0.62, 0.92),
        twist: between(-10, 50),
      },
    };
  });
};
