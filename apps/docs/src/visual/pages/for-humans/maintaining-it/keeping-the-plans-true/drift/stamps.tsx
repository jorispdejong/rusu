import { Rewrite } from '@/figure/acts/rewrite';
import { Pointer } from '@/figure/drawings/history';
import { APPEAR, at } from '@/figure/look/motion';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { OnStep, StepGate } from '@/figure/player/step-gate';

import { CODE_NAMES, type CodeFile, type Layout, stampBox, stampEnd } from './scene';

const ENTRY_BASELINE = 16;
const STAMP_SIZE = 13.5;

type Restamp = { to: string; at: number };

interface StampChipProps {
  box: Box;
  stamp: string;
  restamp?: Restamp;
}

const stampText = (box: Box, stamp: string) => (
  <text
    x={box.x + box.width / 2}
    y={box.y + ENTRY_BASELINE}
    textAnchor='middle'
    className='fill-ink font-code text-[13.5px] font-semibold'
  >
    {stamp}
  </text>
);

export const StampChip = ({ box, stamp, restamp }: StampChipProps) => (
  <g>
    <rect
      {...box}
      rx={box.height / 2}
      className='fill-mint/30 stroke-[color-mix(in_oklab,var(--color-mint)_70%,var(--color-cyan))]'
    />
    {restamp ? (
      <>
        <StepGate from={1} until={restamp.at}>
          {stampText(box, stamp)}
        </StepGate>
        <OnStep at={[restamp.at]}>
          <Rewrite
            x={box.x + 8}
            y={box.y + ENTRY_BASELINE}
            before={stamp}
            after={restamp.to}
            size={STAMP_SIZE}
            delay={300}
            className='font-semibold'
          />
        </OnStep>
        <StepGate from={restamp.at + 1}>{stampText(box, restamp.to)}</StepGate>
      </>
    ) : (
      stampText(box, stamp)
    )}
  </g>
);

type Entry = { file: CodeFile; stamp: string; restamp?: Restamp };

interface EntriesProps {
  layout: Layout;
  entries: Entry[];
}

export const Entries = ({ layout, entries }: EntriesProps) => (
  <>
    {entries.map((entry, order) => {
      const spot = layout.entries[entry.file];
      return (
        <Part key={entry.file}>
          <g className={APPEAR} style={at(200 + order * 120)}>
            <text x={spot.x} y={spot.y + ENTRY_BASELINE} className='fill-ink font-code text-[13.5px] font-medium'>
              {CODE_NAMES[entry.file]}
            </text>
          </g>
          <g className={APPEAR} style={at(400 + order * 120)}>
            <StampChip box={stampBox(layout, entry.file)} stamp={entry.stamp} restamp={entry.restamp} />
          </g>
        </Part>
      );
    })}
  </>
);

interface StampLineProps {
  layout: Layout;
  file: CodeFile;
  commit: number;
  delay: number;
}

export const StampLine = ({ layout, file, commit, delay }: StampLineProps) => {
  const stamp = stampBox(layout, file);
  const from = { x: stamp.x + stamp.width, y: stamp.y + stamp.height / 2 };
  const to = stampEnd(layout, commit);
  const via = { x: from.x + 34, y: to.y - 24 };

  return <Pointer from={from} to={to} via={via} delay={delay} />;
};
