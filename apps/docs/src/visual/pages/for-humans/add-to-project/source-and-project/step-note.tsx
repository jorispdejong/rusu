import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { textWidth } from '@/figure/look/text-width';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/for-humans/added';

import { NOTE_SIZE } from './note';

const PAD = 8;
const RISE = 17;
const LINE_HEIGHT = 24;
const LEADING = 20;

interface StepNoteProps {
  at: Point;
  lines: string[];
  step: number;
}

export const StepNote = ({ at, lines, step }: StepNoteProps) => {
  const width = Math.max(...lines.map(line => textWidth(line, NOTE_SIZE)));
  const box = {
    x: at.x - width / 2 - PAD,
    y: at.y - RISE,
    width: width + PAD * 2,
    height: LINE_HEIGHT + (lines.length - 1) * LEADING,
  };

  return (
    <Part steps={[step]} until={step + 1}>
      <Added step={step} box={box} corner={8}>
        {lines.map((line, index) => (
          <FigureText key={line} x={at.x} y={at.y + index * LEADING} kind='note' anchor='middle'>
            {line}
          </FigureText>
        ))}
      </Added>
    </Part>
  );
};
