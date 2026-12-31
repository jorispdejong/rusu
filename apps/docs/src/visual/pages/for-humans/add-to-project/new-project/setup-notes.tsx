import { FigureText } from '@/figure/look/figure-text';
import { OWNER_COLOUR } from '@/figure/look/owner';
import type { Box, Point } from '@/figure/look/point';
import { monoWidth } from '@/figure/look/text-width';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/for-humans/added';
import { BLOCK_HEIGHT, Block } from '@/visual/pages/for-humans/block';

import { ASK_PLAN_STEP, DESCRIPTION, FIRST_PLAN, OFFER_STEP, STACK, WRITE_PLAN_STEP } from './setup-chat';

export type NotesLayout = { notes: Point[]; width: number; agents: Point[] };

type Note = { file: string; change: string; text: string; step: number };

export const PLAN_FILE = 'plans/product-page.md';

const NOTES: Note[] = [
  { file: 'PROJECT.md', change: 'updated', text: DESCRIPTION, step: OFFER_STEP },
  { file: 'PROJECT.md', change: 'updated', text: STACK, step: ASK_PLAN_STEP },
  { file: PLAN_FILE, change: 'added', text: FIRST_PLAN, step: WRITE_PLAN_STEP },
];

export const NOTE_CORNER = 16;
const NOTE_HEIGHT = 68;
const BULLET_INSET = 14;
const FILE_INSET = 32;
const FILE_SIZE = 14.5;
const FILE_PAD = 14;
const CHANGE_GAP = 12;
const FILE_BASELINE = 23;
const TEXT_DROP = 60;

export const WIDE_NOTES: NotesLayout = {
  notes: [
    { x: 386, y: 84 },
    { x: 386, y: 188 },
    { x: 386, y: 292 },
  ],
  width: 420,
  agents: [
    { x: 840, y: 118 },
    { x: 840, y: 222 },
    { x: 840, y: 326 },
  ],
};

export const TALL_NOTES: NotesLayout = {
  notes: [
    { x: 14, y: 490 },
    { x: 14, y: 606 },
    { x: 14, y: 722 },
  ],
  width: 320,
  agents: [
    { x: 302, y: 545 },
    { x: 302, y: 661 },
    { x: 302, y: 777 },
  ],
};

export const noteBoxes = ({ notes, width }: NotesLayout): Box[] =>
  notes.map(({ x, y }) => ({ x, y, width, height: NOTE_HEIGHT }));

interface NoteTextProps {
  box: Box;
  note: Note;
}

const NoteText = ({ box: { x, y }, note }: NoteTextProps) => {
  const fileWidth = Math.round(monoWidth(note.file, FILE_SIZE) + FILE_PAD * 2);

  return (
    <>
      <circle cx={x + BULLET_INSET} cy={y + BLOCK_HEIGHT / 2} r='4.5' fill={OWNER_COLOUR.project} />
      <Block x={x + FILE_INSET} y={y} width={fileWidth} name={note.file} owner='project' />
      <FigureText x={x + FILE_INSET + fileWidth + CHANGE_GAP} y={y + FILE_BASELINE} kind='note'>
        {note.change}
      </FigureText>
      <FigureText x={x + FILE_INSET} y={y + TEXT_DROP}>
        {note.text}
      </FigureText>
    </>
  );
};

interface NotesProps {
  layout: NotesLayout;
}

export const WrittenNotes = ({ layout }: NotesProps) =>
  noteBoxes(layout).map((box, index) => {
    const note = NOTES[index]!;

    return (
      <Part key={note.text} steps={[note.step]}>
        <Added step={note.step} box={box} corner={NOTE_CORNER}>
          <NoteText box={box} note={note} />
        </Added>
      </Part>
    );
  });

export const StandingNotes = ({ layout }: NotesProps) =>
  noteBoxes(layout).map((box, index) => <NoteText key={NOTES[index]!.text} box={box} note={NOTES[index]!} />);
