import type { CSSProperties } from 'react';

import { cn } from '@rusu/ui/class-names';

import { monoWidth } from '@/figure/look/text-width';

export const DIFF_ROW = 26;
const TEXT_SIZE = 13.5;
const SIGN_INSET = 10;
const TEXT_INSET = 26;
const BASELINE = 17.5;
const STRIKE_AFTER = 420;

export type DiffKind = 'add' | 'remove' | 'keep';

export type DiffLine = { kind: DiffKind; text: string };

export const diffHeight = (count: number): number => count * DIFF_ROW;

const SIGNS: Record<DiffKind, string> = { add: '+', remove: '−', keep: ' ' };

const BAND: Record<DiffKind, string> = {
  add: 'fill-mint/45 dark:fill-mint/22',
  remove: 'fill-coral/14 dark:fill-coral/18',
  keep: 'fill-none',
};

const SIGN_LOOK: Record<DiffKind, string> = {
  add: 'fill-[color-mix(in_oklab,var(--color-mint)_45%,var(--color-ink))]',
  remove: 'fill-[color-mix(in_oklab,var(--color-coral)_80%,var(--color-ink))]',
  keep: 'fill-ink/40',
};

const enter = (delay: number): CSSProperties => ({
  animation: `figure-enter 520ms var(--ease-settle) ${delay}ms both`,
  ['--enter-x' as string]: '-8px',
  ['--enter-y' as string]: '0px',
});

interface DiffLinesProps {
  x: number;
  y: number;
  width: number;
  lines: DiffLine[];
  delay?: number;
  stagger?: number;
}

export const DiffLines = ({ x, y, width, lines, delay = 0, stagger = 240 }: DiffLinesProps) => (
  <g>
    {lines.map((line, order) => {
      const top = y + order * DIFF_ROW;
      const lineDelay = delay + order * stagger;
      const isRemoved = line.kind === 'remove';
      const textX = x + TEXT_INSET;
      return (
        <g key={`${order}-${line.text}`} data-act='' style={enter(lineDelay)}>
          <rect
            x={x}
            y={top + 2}
            width={width}
            height={DIFF_ROW - 4}
            rx='6'
            data-act=''
            className={cn('origin-left [transform-box:fill-box]', BAND[line.kind])}
            style={{ animation: `figure-grow 600ms var(--ease-settle) ${lineDelay}ms both` }}
          />
          <text
            x={x + SIGN_INSET}
            y={top + BASELINE}
            className={cn('font-code text-[13.5px] font-bold', SIGN_LOOK[line.kind])}
          >
            {SIGNS[line.kind]}
          </text>
          <text
            x={textX}
            y={top + BASELINE}
            className={cn('font-code text-[13.5px] font-medium', isRemoved ? 'fill-ink/55' : 'fill-ink')}
          >
            {line.text}
          </text>
          {isRemoved && (
            <line
              x1={textX - 2}
              x2={textX + Math.min(monoWidth(line.text, TEXT_SIZE), width - TEXT_INSET - 8) + 2}
              y1={top + BASELINE - 4.5}
              y2={top + BASELINE - 4.5}
              pathLength={1}
              strokeDasharray={1}
              strokeWidth='1.4'
              data-act=''
              className='stroke-[color-mix(in_oklab,var(--color-coral)_70%,var(--color-ink))]'
              style={{ animation: `figure-draw 420ms var(--ease-settle) ${lineDelay + STRIKE_AFTER}ms both` }}
            />
          )}
        </g>
      );
    })}
  </g>
);
