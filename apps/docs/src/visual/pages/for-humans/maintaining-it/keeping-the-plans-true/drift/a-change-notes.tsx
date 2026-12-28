import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { textWidth } from '@/figure/look/text-width';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/for-humans/added';

import { QUIET_STEP, REWRITE_STEP, STAMP_STEP } from './a-change-story';

const NOTE_SIZE = 14;
const NOTE_ROOM = 9;
const NOTE_HEIGHT = 24;

const NOTES = [
  { text: 'a plan edit flags nothing', step: QUIET_STEP, until: QUIET_STEP + 1 },
  { text: 'kept if right, rewritten if wrong', step: REWRITE_STEP, until: STAMP_STEP },
  { text: 'stamped again either way', step: STAMP_STEP },
];

interface NotesProps {
  spot: Point;
}

export const Notes = ({ spot }: NotesProps) => (
  <>
    {NOTES.map(note => {
      const width = textWidth(note.text, NOTE_SIZE) + NOTE_ROOM * 2;
      const box = { x: spot.x - width / 2, y: spot.y - NOTE_HEIGHT / 2, width, height: NOTE_HEIGHT };

      return (
        <Part key={note.text} steps={[note.step]} until={note.until}>
          <Added step={note.step} box={box} corner={NOTE_HEIGHT / 2}>
            <rect {...box} rx={NOTE_HEIGHT / 2} className='fill-surface' />
            <FigureText x={spot.x} y={spot.y + 5} kind='note' anchor='middle'>
              {note.text}
            </FigureText>
          </Added>
        </Part>
      );
    })}
  </>
);
