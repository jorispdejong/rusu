import { type ReactNode, useId } from 'react';

import { cn } from '@rusu/ui/class-names';

import { SoftShadow } from '@/figure/look/depth';
import { FigureText } from '@/figure/look/figure-text';
import { FADE, at } from '@/figure/look/motion';
import { OUTSIDE_DASH } from '@/figure/look/owner';
import { Part } from '@/figure/player/part';
import type { Box } from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane-layout';

export const CARD_INSET = 18;
const NAME_DROP = 30;
const NOTE_DROP = 52;

interface CardProps {
  box: Box;
  name: string;
  note?: string;
  steps: number[];
  delay?: number;
  isDerived?: boolean;
  children?: ReactNode;
}

export const Card = ({ box, name, note, steps, delay = 0, isDerived = false, children }: CardProps) => {
  const shadowId = useId();

  return (
    <Part steps={steps}>
      <defs>
        <SoftShadow id={shadowId} lift={8} blur={12} />
      </defs>
      <rect
        {...box}
        rx='20'
        filter={isDerived ? undefined : `url(#${shadowId})`}
        strokeDasharray={isDerived ? OUTSIDE_DASH : undefined}
        strokeWidth={isDerived ? 1.5 : 1}
        className={cn(isDerived ? 'fill-mint/20 stroke-ink/30' : 'fill-surface/80 stroke-ink/6', FADE)}
        style={at(delay)}
      />
      <FigureText x={box.x + CARD_INSET} y={box.y + NAME_DROP} kind='title' delay={delay}>
        {name}
      </FigureText>
      {note && (
        <FigureText x={box.x + CARD_INSET} y={box.y + NOTE_DROP} kind='note' delay={delay}>
          {note}
        </FigureText>
      )}
      {children}
    </Part>
  );
};

interface ChipProps {
  box: Box;
  name: string;
  note: string;
  delay?: number;
}

export const Chip = ({ box, name, note, delay = 0 }: ChipProps) => (
  <g>
    <rect {...box} rx='14' className={cn('fill-blue/10', FADE)} style={at(delay)} />
    <FigureText x={box.x + 14} y={box.y + 23} delay={delay}>
      {name}
    </FigureText>
    <FigureText x={box.x + 14} y={box.y + 43} kind='note' delay={delay}>
      {note}
    </FigureText>
  </g>
);
