import { cn } from '@rusu/ui/class-names';

import { FigureText } from '@/figure/look/figure-text';
import { APPEAR, at } from '@/figure/look/motion';
import type { Box } from '@/figure/look/point';
import { textWidth } from '@/figure/look/text-width';

export type Speaker = 'user' | 'agent';

const TEXT_SIZE = 15;
const WIDTH_ROOM = 1.06;
const PAD_X = 16;
const LINE = 20;
const PAD_Y = 10;
const FIRST_LINE = 25;

export const bubbleSize = (lines: string[]): { width: number; height: number } => ({
  width: Math.max(...lines.map(line => textWidth(line, TEXT_SIZE))) * WIDTH_ROOM + PAD_X * 2,
  height: lines.length * LINE + PAD_Y * 2 - 2,
});

interface BubbleProps {
  box: Box;
  by: Speaker;
  lines: string[];
  delay?: number;
}

export const Bubble = ({ box, by, lines, delay = 0 }: BubbleProps) => (
  <g className={APPEAR} style={at(delay)}>
    <rect
      {...box}
      rx='19'
      strokeWidth='1.5'
      className={by === 'user' ? 'fill-ink stroke-ink' : 'fill-surface stroke-coral/60'}
    />
    {lines.map((line, index) => (
      <FigureText
        key={line}
        x={box.x + PAD_X}
        y={box.y + FIRST_LINE + index * LINE}
        className={cn(by === 'user' && 'fill-surface')}
      >
        {line}
      </FigureText>
    ))}
  </g>
);
