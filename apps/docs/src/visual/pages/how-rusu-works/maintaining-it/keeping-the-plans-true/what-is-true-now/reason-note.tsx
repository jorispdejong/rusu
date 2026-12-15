import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { textWidth } from '@/figure/look/text-width';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/how-rusu-works/added';

const NOTE_SIZE = 14;
const PAD_X = 8;
const RISE = 17;
const NOTE_HEIGHT = 24;

interface ReasonNoteProps {
  at: Point;
  step: number;
  text: string;
}

export const ReasonNote = ({ at, step, text }: ReasonNoteProps) => {
  const width = textWidth(text, NOTE_SIZE);
  const box = { x: at.x - width / 2 - PAD_X, y: at.y - RISE, width: width + PAD_X * 2, height: NOTE_HEIGHT };

  return (
    <Part steps={[step]} until={step + 1}>
      <Added step={step} box={box} corner={8}>
        <FigureText x={at.x} y={at.y} kind='note' anchor='middle'>
          {text}
        </FigureText>
      </Added>
    </Part>
  );
};
