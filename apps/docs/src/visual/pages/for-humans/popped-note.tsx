import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { textWidth } from '@/figure/look/text-width';
import { Part } from '@/figure/player/part';

import { Added } from './added';

const SIZE = 14;
const RISE = 17;
const LINE_HEIGHT = 24;
const LEADING = 20;
const CORNER = 8;

const PAD = { middle: 8, end: 6 } as const;

const SHARE_LEFT = { middle: 0.5, end: 1 } as const;

interface PoppedNoteProps {
  at: Point;
  lines: string[];
  step: number;
  steps?: number[];
  until?: number;
  anchor?: keyof typeof PAD;
}

export const PoppedNote = ({ at, lines, step, steps = [step], until, anchor = 'middle' }: PoppedNoteProps) => {
  const width = Math.max(...lines.map(line => textWidth(line, SIZE)));
  const box = {
    x: at.x - width * SHARE_LEFT[anchor] - PAD[anchor],
    y: at.y - RISE,
    width: width + PAD[anchor] * 2,
    height: LINE_HEIGHT + (lines.length - 1) * LEADING,
  };

  return (
    <Part steps={steps} until={until}>
      <Added step={step} box={box} corner={CORNER}>
        {lines.map((line, index) => (
          <FigureText key={line} x={at.x} y={at.y + index * LEADING} kind='note' anchor={anchor}>
            {line}
          </FigureText>
        ))}
      </Added>
    </Part>
  );
};
