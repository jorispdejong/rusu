import { DEEP, DUSK, EMBER, LAGOON, SEA, SLATE, TIDE, type Tone } from '@/mark/colour';
import { HOME, type Member } from '@/mark/geometry';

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

export const FORMS: Form[] = [
  { member: HOME, tone: SEA, fill: 1, rings: 0, echo: 0 },
  form(4, [0.42, 12, 0.6, 0.26, 48], EMBER),
  form(4, [0.3, 0, 0.66, 0.6, 0], TIDE, [0, 1, 0]),
  form(3, [0.36, -8, 0.62, 0.56, 10], DEEP),
  form(3, [0.4, 14, 0.58, 0.3, 70], LAGOON, [0.35, 0, 1]),
  form(6, [0.4, 0, 0.5, 0.2, 30], DUSK),
  form(6, [0.34, -12, 0.56, 0.4, -10], SEA, [0, 1, 1]),
  form(5, [0.3, 6, 0.68, 0.5, 40], LAGOON),
  form(8, [0.44, 10, 0.42, 0.3, 20], EMBER, [0.3, 1, 0]),
  form(2, [0.28, 0, 0.7, 0.56, 25], SLATE),
  form(2, [0.34, 20, 0.64, 0.34, 80], DUSK, [1, 0, 1]),
  form(7, [0.38, -6, 0.55, 0.22, 60], TIDE, [0.85, 0, 0]),
  form(5, [0.24, 0, 0.72, 0.66, -10], DEEP, [0, 1, 0.6]),
];

const TONES: Tone[] = [SEA, DEEP, EMBER, TIDE, DUSK, LAGOON, SLATE];
const STYLES: [number, number, number][] = [
  [1, 0, 0],
  [1, 0, 0],
  [1, 0, 0],
  [0, 1, 0],
  [0.35, 0, 1],
  [0, 1, 1],
  [0.3, 1, 0],
  [1, 0, 1],
  [0, 1, 0.6],
];
const MOST_LOOPS = 8;
const FEWEST_LOOPS = 2;
const CROWDED_FROM_LOOPS = 6;
const CURATED_SHARE = 0.4;

const between = (low: number, high: number): number => low + (high - low) * Math.random();

const pick = <Item>(items: Item[]): Item => items[Math.floor(Math.random() * items.length)]!;

const invented = (): Form => {
  const count = FEWEST_LOOPS + Math.floor(Math.random() * (MOST_LOOPS - FEWEST_LOOPS + 1));
  const isCrowded = count >= CROWDED_FROM_LOOPS;
  const long = isCrowded ? between(0.42, 0.58) : between(0.56, 0.72);
  const short = long * (isCrowded ? between(0.36, 0.72) : between(0.4, 0.95));

  return form(count, [between(0.26, 0.44), between(-14, 20), long, short, between(-10, 80)], pick(TONES), pick(STYLES));
};

const isAlike = (one: Form, other: Form): boolean =>
  one === other || (one.member.count === other.member.count && one.tone === other.tone && one.fill === other.fill);

export const formAfter = (current: Form): Form => {
  for (;;) {
    const next = Math.random() < CURATED_SHARE ? pick(FORMS) : invented();
    if (!isAlike(next, current)) return next;
  }
};
