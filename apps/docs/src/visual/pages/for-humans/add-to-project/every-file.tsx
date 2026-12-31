import { ReadSweep } from '@/figure/drawings/effects';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow, NAME_INSET, NAME_SIZE, ROW_CORNER, ROW_HEIGHT } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Owner } from '@/figure/look/owner';
import type { Box, Point } from '@/figure/look/point';
import { monoWidth, textWidth } from '@/figure/look/text-width';
import { Part } from '@/figure/player/part';
import { RestCycle } from '@/figure/player/rest-loop';
import { Added } from '@/visual/pages/for-humans/added';
import { OUTLINE_CORNER, OwnerOutline } from '@/visual/pages/for-humans/owner-outline';

type PlacedFile = { name: string; owner: Owner; note: string; step: number };

type RowsLayout = { x: number; y: number; width: number; pitch: number; note: Point };

type Layout = {
  width: number;
  height: number;
  project: Box;
  care: Box;
  outside: RowsLayout;
  folder: Box;
  inside: RowsLayout;
  pools: PoolSpot[];
};

const LABEL =
  'Every file. It starts with an empty project. Inside _rusu/ the manuals in docs/ and the prompts are copied, with a .gitignore that keeps USER.md out of git, and the record rusu.toml is written last. Three files start blank: plans/README.md, plans/MEMORY.md and PROJECT.md, with the runbook docs/SET_UP_THIS_PROJECT.md that sets up a fresh clone. USER.md is written with each user, and is not in git. Outside _rusu/ stand four files. AGENTS.md may hold your own rules. CLAUDE.md holds one line that loads AGENTS.md, and may hold lines of your own. .claude/settings.json turns off the memory of Claude Code, and may hold your own settings. The git hook post-commit may be your own, and every clone needs it. These four need care, because a project can already have them.';

const SUMMARY = 'the files inside _rusu/ are safe to place, and the four outside it need care';

const STEPS: FigureStep[] = [
  { text: 'an empty project' },
  { text: 'the manuals and the prompts are copied into _rusu/, with the record' },
  { text: 'the files of the project itself start blank, with its runbook, and each user gets their own USER.md' },
  { text: 'the front door stands outside _rusu/, with one line for the tool that reads CLAUDE.md' },
  { text: 'a setting turns off the memory of Claude Code, so what an agent learns stays in the project' },
  { text: 'git gets one hook, which runs after every commit' },
  { text: 'the four files outside _rusu/ need care, because a project can already have them' },
];

const PROJECT_STEP = 1;
const COPY_STEP = 2;
const BLANK_STEP = 3;
const DOOR_STEP = 4;
const SETTINGS_STEP = 5;
const GIT_STEP = 6;
const CARE_STEP = 7;

const INSIDE: PlacedFile[] = [
  { name: 'docs/', owner: 'engine', note: 'copied', step: COPY_STEP },
  { name: 'prompts/', owner: 'engine', note: 'copied', step: COPY_STEP },
  { name: '.gitignore', owner: 'engine', note: 'keeps USER.md out', step: COPY_STEP },
  { name: 'rusu.toml', owner: 'engine', note: 'written last', step: COPY_STEP },
  { name: 'plans/README.md', owner: 'project', note: 'blank', step: BLANK_STEP },
  { name: 'plans/MEMORY.md', owner: 'project', note: 'blank', step: BLANK_STEP },
  { name: 'PROJECT.md', owner: 'project', note: 'blank', step: BLANK_STEP },
  { name: 'docs/SET_UP_THIS_PROJECT.md', owner: 'project', note: 'runbook', step: BLANK_STEP },
  { name: 'USER.md', owner: 'user', note: 'per user, not in git', step: BLANK_STEP },
];

const OUTSIDE: PlacedFile[] = [
  { name: 'AGENTS.md', owner: 'engine', note: 'may hold your own rules', step: DOOR_STEP },
  { name: 'CLAUDE.md', owner: 'engine', note: 'gains one line', step: DOOR_STEP },
  { name: '.claude/settings.json', owner: 'engine', note: 'may hold your settings', step: SETTINGS_STEP },
  { name: '.git/hooks/post-commit', owner: 'engine', note: 'once in every clone', step: GIT_STEP },
];

const NOTE_SIZE = 14;
const NOTE_GAP = 10;
const REST_EVERY_MS = 2000;

const WIDE: Layout = {
  width: 940,
  height: 526,
  project: { x: 20, y: 14, width: 900, height: 498 },
  care: { x: 34, y: 66, width: 462, height: 264 },
  outside: { x: 46, y: 82, width: 438, pitch: 64, note: { x: 240, y: 25 } },
  folder: { x: 516, y: 40, width: 388, height: 458 },
  inside: { x: 530, y: 78, width: 360, pitch: 46, note: { x: 190, y: 25 } },
  pools: [
    { at: { x: 240, y: 230 }, r: 260, colour: 'blue' },
    { at: { x: 720, y: 250 }, r: 270, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 840,
  project: { x: 6, y: 6, width: 348, height: 822 },
  care: { x: 16, y: 58, width: 328, height: 282 },
  outside: { x: 26, y: 70, width: 308, pitch: 66, note: { x: 30, y: 56 } },
  folder: { x: 16, y: 356, width: 328, height: 458 },
  inside: { x: 28, y: 394, width: 304, pitch: 46, note: { x: 172, y: 25 } },
  pools: [
    { at: { x: 180, y: 200 }, r: 240, colour: 'blue' },
    { at: { x: 180, y: 560 }, r: 250, colour: 'cyan' },
  ],
};

const rowBox = (rows: RowsLayout, index: number): Box => ({
  x: rows.x,
  y: rows.y + index * rows.pitch,
  width: rows.width,
  height: ROW_HEIGHT,
});

const noteOffset = (rows: RowsLayout, name: string, note: string): number | undefined => {
  if (rows.note.y > ROW_HEIGHT) {
    return rows.note.x;
  }
  const offset = Math.max(rows.note.x, NAME_INSET + monoWidth(name, NAME_SIZE) + NOTE_GAP);
  return offset + textWidth(note, NOTE_SIZE) <= rows.width ? offset : undefined;
};

interface FileRowsProps {
  files: PlacedFile[];
  rows: RowsLayout;
}

const FileRows = ({ files, rows }: FileRowsProps) => (
  <>
    {files.map(({ name, owner, note, step }, index) => {
      const box = rowBox(rows, index);
      const offset = noteOffset(rows, name, note);
      return (
        <Added key={name} step={step} box={box} corner={ROW_CORNER}>
          <FolderRow x={box.x} y={box.y} width={box.width} name={name} owner={owner} delay={150} steps={[step]} />
          {offset !== undefined && (
            <Part steps={[step]}>
              <FigureText x={box.x + offset} y={box.y + rows.note.y} kind='note' delay={400}>
                {note}
              </FigureText>
            </Part>
          )}
        </Added>
      );
    })}
  </>
);

const drawingOf = (layout: Layout) => (
  <>
    <Pools pools={layout.pools} />
    <Place {...layout.project} name='project' delay={100} steps={[PROJECT_STEP]} />
    <FolderCard {...layout.folder} name='_rusu/' delay={100} steps={[COPY_STEP]}>
      <FileRows files={INSIDE} rows={layout.inside} />
    </FolderCard>
    <FileRows files={OUTSIDE} rows={layout.outside} />
    <Added step={CARE_STEP} box={layout.care} corner={OUTLINE_CORNER}>
      <OwnerOutline {...layout.care} owner='agent' label='needs care' delay={150} steps={[CARE_STEP]} />
    </Added>
    <RestCycle
      everyMs={REST_EVERY_MS}
      items={OUTSIDE.map(({ name }, index) => (
        <ReadSweep key={name} {...rowBox(layout.outside, index)} corner={ROW_CORNER} delay={300} />
      ))}
    />
  </>
);

export const EveryFile = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
