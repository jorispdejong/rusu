import { cn } from '@rusu/ui/class-names';

import { FigureText, type TextKind } from '@/figure/figure-text';
import { Flow } from '@/figure/flow';
import type { Owner } from '@/figure/owner';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';

interface NoteLineProps {
  x: number;
  y: number;
  text: string;
  kind?: TextKind;
  isStruck?: boolean;
  delay?: number;
  className?: string;
}

export const NoteLine = ({ x, y, text, kind = 'name', isStruck = false, delay, className }: NoteLineProps) => (
  <FigureText x={x} y={y} kind={kind} delay={delay} className={cn(isStruck && 'line-through opacity-45', className)}>
    {text}
  </FigureText>
);

export type Lane = { from: Point; to: Point; label: Point };

interface LifetimeProps {
  lane: Lane;
  label: string;
  owner: Owner;
  steps: number[];
  delay?: number;
}

export const Lifetime = ({ lane, label, owner, steps, delay = 0 }: LifetimeProps) => (
  <Part steps={steps}>
    <circle cx={lane.from.x} cy={lane.from.y} r='4' className={owner === 'agent' ? 'fill-coral' : 'fill-cyan'} />
    <Flow
      from={lane.from}
      to={lane.to}
      via={{ x: (lane.from.x + lane.to.x) / 2, y: lane.from.y }}
      owner={owner}
      width={3}
      delay={delay}
    />
    <FigureText x={lane.label.x} y={lane.label.y} kind='note' delay={delay + 300}>
      {label}
    </FigureText>
  </Part>
);
