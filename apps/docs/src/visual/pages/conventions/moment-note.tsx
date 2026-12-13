import type { ReactNode } from 'react';

import { ByLatestArrival } from '@/figure/arrivals';
import { Part } from '@/figure/part';
import { Rewrite } from '@/figure/rewrite';
import { Sheet } from '@/figure/sheet';
import { TypedLine } from '@/figure/typed-line';

export const MOMENT_HEIGHT = 72;
const TEXT_INSET = 30;
const TEXT_DROP = 53;
const TEXT_SIZE = 15;
const TEXT_LOOK = 'fill-ink font-semibold';

export type MomentText =
  { kind: 'none' } | { kind: 'type' | 'stand'; text: string } | { kind: 'rewrite'; before: string; text: string };

type Spot = { x: number; y: number; width: number };

interface MomentCardProps {
  spot: Spot;
  children: ReactNode;
}

const MomentCard = ({ spot, children }: MomentCardProps) => (
  <g>
    <Sheet x={spot.x} y={spot.y} width={spot.width} height={MOMENT_HEIGHT} owner='agent' caps='about to' />
    {children}
  </g>
);

const textOf = (spot: Spot, moment: MomentText): ReactNode => {
  const x = spot.x + TEXT_INSET;
  const y = spot.y + TEXT_DROP;
  if (moment.kind === 'none') return null;
  if (moment.kind === 'stand')
    return (
      <text x={x} y={y} className={`font-text text-[15px] ${TEXT_LOOK}`}>
        {moment.text}
      </text>
    );
  if (moment.kind === 'rewrite')
    return (
      <Rewrite
        x={x}
        y={y}
        before={moment.before}
        after={moment.text}
        size={TEXT_SIZE}
        look='text'
        className={TEXT_LOOK}
      />
    );
  return <TypedLine x={x} y={y} text={moment.text} size={TEXT_SIZE} look='text' className={TEXT_LOOK} />;
};

interface MomentNoteProps extends Spot {
  actor: string;
  byStop: MomentText[];
  still: string;
  steps?: number[];
}

export const MomentNote = ({ actor, byStop, still, steps, ...spot }: MomentNoteProps) => (
  <Part steps={steps}>
    <ByLatestArrival
      actor={actor}
      items={byStop.map((moment, stop) =>
        moment.kind === 'none' ? null : (
          <MomentCard key={stop} spot={spot}>
            {textOf(spot, moment)}
          </MomentCard>
        ),
      )}
    />
    <g data-still=''>
      <MomentCard spot={spot}>{textOf(spot, { kind: 'stand', text: still })}</MomentCard>
    </g>
  </Part>
);
