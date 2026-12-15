import { ReadSweep } from '@/figure/drawings/effects';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Owner } from '@/figure/look/owner';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { RestCycle } from '@/figure/player/rest-loop';
import { Added } from '@/visual/pages/for-humans/added';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import type { Box } from '@/visual/pages/for-humans/parts';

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
  'Every file. It starts with an empty project. Inside _rusu/ the manuals in docs/ and the prompts are copied, and the record rusu.toml is written last. Four files start blank: plans/README.md, plans/MEMORY.md, PROJECT.md and USER.md, which is not in git. Outside _rusu/ stand seven files. AGENTS.md may hold your own rules. CLAUDE.md is replaced by a copy of AGENTS.md at every session. .claude/settings.json and .codex/hooks.json may hold your own settings and hooks. .gitignore gains two lines. The git hooks pre-commit and post-commit may be your own, and every clone needs them. These seven need care, because a project can already have them.';

const SUMMARY = 'the files inside _rusu/ are safe to place, and the seven outside it need care';

const STEPS: FigureStep[] = [
  { text: 'an empty project' },
  { text: 'the manuals and the prompts are copied into _rusu/, with the record' },
  { text: 'the files of the project itself start blank' },
  { text: 'the front door stands outside _rusu/, with a copy for the tool that reads CLAUDE.md' },
  { text: 'the hooks of each agent tool stand in the settings of that tool' },
  { text: 'git gets two ignore lines and two hooks' },
  { text: 'the seven files outside _rusu/ need care, because a project can already have them' },
];

const PROJECT_STEP = 1;
const COPY_STEP = 2;
const BLANK_STEP = 3;
const DOOR_STEP = 4;
const TOOLS_STEP = 5;
const GIT_STEP = 6;
const CARE_STEP = 7;

const INSIDE: PlacedFile[] = [
  { name: 'docs/', owner: 'engine', note: 'copied, 27 files', step: COPY_STEP },
  { name: 'prompts/', owner: 'engine', note: 'copied', step: COPY_STEP },
  { name: 'rusu.toml', owner: 'engine', note: 'written last', step: COPY_STEP },
  { name: 'plans/README.md', owner: 'project', note: 'blank', step: BLANK_STEP },
  { name: 'plans/MEMORY.md', owner: 'project', note: 'blank', step: BLANK_STEP },
  { name: 'PROJECT.md', owner: 'project', note: 'blank', step: BLANK_STEP },
  { name: 'USER.md', owner: 'user', note: 'blank, not in git', step: BLANK_STEP },
];

const OUTSIDE: PlacedFile[] = [
  { name: 'AGENTS.md', owner: 'engine', note: 'may hold your own rules', step: DOOR_STEP },
  { name: 'CLAUDE.md', owner: 'engine', note: 'replaced at every session', step: DOOR_STEP },
  { name: '.claude/settings.json', owner: 'engine', note: 'may hold your settings', step: TOOLS_STEP },
  { name: '.codex/hooks.json', owner: 'engine', note: 'may hold your hooks', step: TOOLS_STEP },
  { name: '.gitignore', owner: 'project', note: 'gains two lines', step: GIT_STEP },
  { name: '.git/hooks/pre-commit', owner: 'engine', note: 'once in every clone', step: GIT_STEP },
  { name: '.git/hooks/post-commit', owner: 'engine', note: 'once in every clone', step: GIT_STEP },
];

const ROW_CORNER = 12;
const REST_EVERY_MS = 2000;

const WIDE: Layout = {
  width: 940,
  height: 434,
  project: { x: 20, y: 14, width: 900, height: 406 },
  care: { x: 34, y: 66, width: 462, height: 340 },
  outside: { x: 46, y: 78, width: 438, pitch: 46, note: { x: 240, y: 25 } },
  folder: { x: 516, y: 40, width: 388, height: 366 },
  inside: { x: 530, y: 78, width: 360, pitch: 46, note: { x: 190, y: 25 } },
  pools: [
    { at: { x: 240, y: 230 }, r: 260, colour: 'blue' },
    { at: { x: 720, y: 230 }, r: 260, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 946,
  project: { x: 6, y: 6, width: 348, height: 928 },
  care: { x: 16, y: 58, width: 328, height: 480 },
  outside: { x: 26, y: 70, width: 308, pitch: 66, note: { x: 30, y: 56 } },
  folder: { x: 16, y: 554, width: 328, height: 366 },
  inside: { x: 28, y: 592, width: 304, pitch: 46, note: { x: 172, y: 25 } },
  pools: [
    { at: { x: 180, y: 300 }, r: 260, colour: 'blue' },
    { at: { x: 180, y: 740 }, r: 240, colour: 'cyan' },
  ],
};

const rowBox = (rows: RowsLayout, index: number): Box => ({
  x: rows.x,
  y: rows.y + index * rows.pitch,
  width: rows.width,
  height: ROW_HEIGHT,
});

const FileRows = ({ files, rows }: { files: PlacedFile[]; rows: RowsLayout }) => (
  <>
    {files.map(({ name, owner, note, step }, index) => {
      const box = rowBox(rows, index);
      return (
        <Added key={name} step={step} box={box} corner={ROW_CORNER}>
          <FolderRow x={box.x} y={box.y} width={box.width} name={name} owner={owner} delay={150} steps={[step]} />
          <Part steps={[step]}>
            <FigureText x={box.x + rows.note.x} y={box.y + rows.note.y} kind='note' delay={400}>
              {note}
            </FigureText>
          </Part>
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
    <Added step={CARE_STEP} box={layout.care}>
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
