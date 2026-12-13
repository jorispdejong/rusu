import type { CSSProperties } from 'react';

import { cn } from '@rusu/ui/class-names';

import { HoldsCheck } from '@/figure/folder-row';
import { SHEET_HEAD } from '@/figure/sheet-layout';
import { Merge } from '@/figure/travel';

const ROW = 26;
const FIRST_GAP = 10;
const FOOT = 14;
const INSET = 16;
const TEXT_INSET = 14;
const BASELINE = 17.5;

export const CONFLICT_ROWS = 5;

export const conflictHeight = (): number => SHEET_HEAD + FIRST_GAP + CONFLICT_ROWS * ROW + FOOT;

export type Sides = { ours: string; theirs: string; oursName: string; theirsName: string };

export const COMPATIBLE: Sides = {
  ours: 'a failed upload retries 3 times',
  theirs: 'an upload over 50 MB is refused',
  oursName: 'retry',
  theirsName: 'size-limit',
};

export const CONTRARY: Sides = {
  ours: 'chunks wait on the server to resume',
  theirs: 'uploads go straight to storage',
  oursName: 'resumable',
  theirsName: 'direct',
};

export const MERGED_TEXT = 'uploads up to 50 MB retry 3 times';

type Box = { x: number; y: number; width: number };

const rowTop = (box: Box, row: number): number => box.y + SHEET_HEAD + FIRST_GAP + row * ROW;

const enter = (delay: number): CSSProperties => ({
  animation: `figure-enter 520ms var(--ease-settle) ${delay}ms both`,
  ['--enter-x' as string]: '-8px',
  ['--enter-y' as string]: '0px',
});

interface MarkerProps {
  box: Box;
  row: number;
  text: string;
  delay: number;
}

const Marker = ({ box, row, text, delay }: MarkerProps) => (
  <text
    x={box.x + INSET + TEXT_INSET}
    y={rowTop(box, row) + BASELINE}
    data-act=''
    className='fill-[color-mix(in_oklab,var(--color-coral)_72%,var(--color-ink))] font-code text-[13.5px] font-semibold'
    style={enter(delay)}
  >
    {text}
  </text>
);

interface HalfProps {
  box: Box;
  row: number;
  text: string;
  isPulsing: boolean;
  delay: number;
}

const Half = ({ box, row, text, isPulsing, delay }: HalfProps) => {
  const top = rowTop(box, row);

  return (
    <g data-act='' style={enter(delay)}>
      <rect
        x={box.x + INSET}
        y={top + 2}
        width={box.width - INSET * 2}
        height={ROW - 4}
        rx='7'
        strokeWidth='1.5'
        data-alive={isPulsing ? '' : undefined}
        className={cn('fill-coral/[0.07] stroke-coral/45', isPulsing && 'animate-breathe')}
      />
      <text x={box.x + INSET + TEXT_INSET} y={top + BASELINE} className='fill-ink font-code text-[13.5px] font-medium'>
        {text}
      </text>
    </g>
  );
};

interface ConflictRowsProps {
  box: Box;
  sides: Sides;
  isPulsing?: boolean;
  delay?: number;
}

export const ConflictRows = ({ box, sides, isPulsing = true, delay = 0 }: ConflictRowsProps) => (
  <g>
    <Marker box={box} row={0} text={`<<<<<<< ${sides.oursName}`} delay={delay} />
    <Half box={box} row={1} text={sides.ours} isPulsing={isPulsing} delay={delay + 180} />
    <Marker box={box} row={2} text='=======' delay={delay + 360} />
    <Half box={box} row={3} text={sides.theirs} isPulsing={isPulsing} delay={delay + 540} />
    <Marker box={box} row={4} text={`>>>>>>> ${sides.theirsName}`} delay={delay + 720} />
  </g>
);

interface MergedRowProps {
  box: Box;
}

const MergedRow = ({ box }: MergedRowProps) => {
  const top = rowTop(box, 2);

  return (
    <g>
      <rect
        x={box.x + INSET}
        y={top + 1}
        width={box.width - INSET * 2}
        height={ROW - 2}
        rx='8'
        className='fill-mint/40 dark:fill-mint/20'
      />
      <text
        x={box.x + INSET + TEXT_INSET}
        y={top + BASELINE}
        className='fill-ink font-code text-[13.5px] font-semibold'
      >
        {MERGED_TEXT}
      </text>
      <HoldsCheck x={box.x + box.width - INSET} y={top} />
    </g>
  );
};

interface ReconciledRowsProps {
  box: Box;
  sides: Sides;
  delay?: number;
}

export const ReconciledRows = ({ box, sides, delay = 0 }: ReconciledRowsProps) => {
  const plain = (text: string) => (
    <text
      x={box.x + INSET + TEXT_INSET}
      y={rowTop(box, 2) + BASELINE}
      className='fill-ink/70 font-code text-[13.5px] font-medium'
    >
      {text}
    </text>
  );

  return (
    <g>
      <Merge
        a={plain(sides.ours)}
        b={plain(sides.theirs)}
        into={<MergedRow box={box} />}
        spread={{ x: 0, y: ROW }}
        delay={delay}
        ms={1300}
      />
      <text
        x={box.x + INSET + TEXT_INSET}
        y={rowTop(box, 0) + BASELINE}
        data-act=''
        className='fill-ink/55 font-code text-[13.5px] font-semibold'
        style={enter(delay + 900)}
      >
        ## Approach
      </text>
      <text
        x={box.x + INSET + TEXT_INSET}
        y={rowTop(box, 4) + BASELINE}
        data-act=''
        className='fill-ink/65 font-text text-[14px] font-medium'
        style={enter(delay + 1500)}
      >
        true with both changes, like neither side
      </text>
    </g>
  );
};
