import { FigureText } from '@/figure/look/figure-text';
import { textWidth } from '@/figure/look/text-width';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/for-humans/added';

const SIZE = 14;

interface PoppedNoteProps {
  text: string;
  right: number;
  baseline: number;
  step: number;
  steps?: number[];
  until?: number;
}

export const PoppedNote = ({ text, right, baseline, step, steps = [step], until }: PoppedNoteProps) => {
  const width = textWidth(text, SIZE);
  const box = { x: right - width - 6, y: baseline - 17, width: width + 12, height: 24 };

  return (
    <Part steps={steps} until={until}>
      <Added step={step} box={box} corner={8}>
        <FigureText x={right} y={baseline} kind='note' anchor='end'>
          {text}
        </FigureText>
      </Added>
    </Part>
  );
};
