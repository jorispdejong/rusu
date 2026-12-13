import { cn } from '@rusu/ui/class-names';

import { APPEAR, at } from '@/figure/motion';
import { OWNER_COLOUR, type Owner } from '@/figure/owner';
import type { Point } from '@/figure/point';

export const CHIP_HEIGHT = 34;
const CHIP_GAP = 8;
const DOT_INSET = 15;
const TEXT_INSET = 27;
const END_ROOM = 15;
const BASELINE = 22;

export type ChipKind = 'thing' | 'heading';

const LOOK: Record<ChipKind, string> = {
  thing: 'font-text text-[14px] font-semibold',
  heading: 'font-display text-[14.5px] font-semibold tracking-[-0.01em]',
};

const CHAR_WIDTH: Record<ChipKind, number> = { thing: 6.9, heading: 7.7 };

export type ChipSpec = { name: string; kind?: ChipKind };

export type PlacedChip = ChipSpec & Point & { width: number };

export const chipWidth = ({ name, kind = 'thing' }: ChipSpec): number =>
  Math.round(name.length * CHAR_WIDTH[kind] + TEXT_INSET + END_ROOM);

export const packChips = (chips: ChipSpec[], origin: Point, room: number): PlacedChip[] =>
  chips.reduce<PlacedChip[]>((placed, chip) => {
    const width = chipWidth(chip);
    const last = placed.at(-1);
    if (!last) return [{ ...chip, ...origin, width }];
    const nextX = last.x + last.width + CHIP_GAP;
    if (nextX + width <= origin.x + room) return [...placed, { ...chip, x: nextX, y: last.y, width }];
    return [...placed, { ...chip, x: origin.x, y: last.y + CHIP_HEIGHT + CHIP_GAP, width }];
  }, []);

export const packedHeight = (placed: PlacedChip[], origin: Point): number => {
  const last = placed.at(-1);
  return last ? last.y + CHIP_HEIGHT - origin.y : 0;
};

interface ChipProps {
  chip: PlacedChip;
  owner: Owner;
  delay?: number;
}

export const Chip = ({ chip, owner, delay = 0 }: ChipProps) => (
  <g className={APPEAR} style={at(delay)}>
    <rect
      x={chip.x}
      y={chip.y}
      width={chip.width}
      height={CHIP_HEIGHT}
      rx={CHIP_HEIGHT / 2}
      className='fill-ink/[0.04] stroke-ink/[0.05] dark:fill-ink/[0.07]'
    />
    <circle cx={chip.x + DOT_INSET} cy={chip.y + CHIP_HEIGHT / 2} r='3.5' fill={OWNER_COLOUR[owner]} />
    <text x={chip.x + TEXT_INSET} y={chip.y + BASELINE} className={cn('fill-ink', LOOK[chip.kind ?? 'thing'])}>
      {chip.name}
    </text>
  </g>
);
