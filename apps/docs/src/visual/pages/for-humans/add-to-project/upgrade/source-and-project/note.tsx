import type { Point } from '@/figure/look/point';
import { textWidth } from '@/figure/look/text-width';

export const NOTE_SIZE = 14;
export const NOTE_LOOK = 'fill-ink/65';

const CUT_ROOM = 6;
const CUT_RISE = 14;

interface NoteProps {
  at: Point;
  text: string;
}

export const Note = ({ at, text }: NoteProps) => (
  <text x={at.x} y={at.y} className={`${NOTE_LOOK} font-text font-medium`} style={{ fontSize: NOTE_SIZE }}>
    {text}
  </text>
);

interface NoteCutProps {
  at: Point;
  texts: string[];
}

export const NoteCut = ({ at, texts }: NoteCutProps) => {
  const width = Math.max(...texts.map(text => textWidth(text, NOTE_SIZE)));

  return (
    <rect
      x={at.x - CUT_ROOM}
      y={at.y - CUT_RISE}
      width={width + CUT_ROOM * 2}
      height='20'
      rx='10'
      className='fill-surface'
    />
  );
};
