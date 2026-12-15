import { cn } from '@rusu/ui/class-names';

import { FigureText, type TextKind } from '@/figure/look/figure-text';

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
