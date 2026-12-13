import { Actor } from '@/figure/actor';
import { CommandChip } from '@/figure/command-chip';
import { WriteMark } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Flow } from '@/figure/flow';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/folder-row';
import type { Owner } from '@/figure/owner';
import { Part } from '@/figure/part';
import { Place } from '@/figure/place';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import type { Route } from '@/figure/route';
import { OnStep } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { Travel } from '@/figure/travel';
import { TypedLine } from '@/figure/typed-line';

import { CarriedRow } from './carried-row';

const LABEL =
  'The first install. The agent a7f2 runs rusu init at the top of the repository, which already holds an AGENTS.md of its own. The command clones the newest tag of the source, v0.4.0, into a folder of its own beside the project. It places the docs folder of the engine whole into _rusu. It writes the root files and the prompts the project lacks, leaves AGENTS.md as it is and names it in what it prints. It writes the record, rusu.toml, last, so an install that stopped halfway has no record and runs again. Then it removes the clone.';

const SUMMARY = 'one command places the engine, keeps what the project holds, and writes the record last';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'ran rusu init at the top of the repository' },
  { text: 'rusu cloned the newest tag, v0.4.0, into a folder of its own' },
  { text: 'rusu placed _rusu/docs/ whole' },
  { text: 'rusu wrote the root files and the prompts the project lacked' },
  { text: 'rusu left AGENTS.md, which the project held, as it was' },
  { text: 'rusu wrote the record last, so a stopped install can run again' },
  { text: 'rusu removed the clone, and the project holds Rusu' },
];

const CLONE = 'v0.4.0';

const HELD = 'AGENTS.md';

const WRITTEN = [
  { name: '.claude/settings.json', order: 0 },
  { name: '.codex/hooks.json', order: 1 },
] as const;

const ROWS = [
  { name: 'docs/', owner: 'engine', note: 'placed whole', step: 3 },
  { name: 'prompts/', owner: 'project', note: 'lacking ones written', step: 4 },
  { name: 'rusu.toml', owner: 'engine', note: 'written last', step: 6 },
] as const satisfies ReadonlyArray<{ name: string; owner: Owner; note: string; step: number }>;

const RECORD_ROW = 2;

type Box = { x: number; y: number; width: number; height: number };

type Arc = { from: Point; to: Point; via?: Point };

type Layout = {
  width: number;
  height: number;
  repository: Box;
  folder: Box;
  rows: { x: number; y: number; width: number; gap: number; hasNotes: boolean };
  chip: Point;
  printed: Point;
  orbit: Point;
  clone: { x: number; y: number; width: number };
  held: Point;
  written: Point[];
  toRoot: Arc;
  toFolder: Arc;
  route: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour; strength?: number }>;
};

const WIDE_ORBIT = { x: 338, y: 270 };

const WIDE: Layout = {
  width: 940,
  height: 470,
  repository: { x: 240, y: 14, width: 692, height: 442 },
  folder: { x: 520, y: 172, width: 390, height: 266 },
  rows: { x: 540, y: 240, width: 350, gap: 56, hasNotes: true },
  chip: { x: 264, y: 250 },
  printed: { x: 272, y: 404 },
  orbit: WIDE_ORBIT,
  clone: { x: 24, y: 214, width: 180 },
  held: { x: 715, y: 74 },
  written: [
    { x: 264, y: 74 },
    { x: 507, y: 74 },
  ],
  toRoot: { from: { x: 114, y: 208 }, to: { x: 258, y: 96 }, via: { x: 130, y: 96 } },
  toFolder: { from: { x: 204, y: 236 }, to: { x: 514, y: 260 }, via: { x: 330, y: 440 } },
  route: {
    from: { x: 300, y: 520 },
    legs: [{ to: { x: 338, y: 362 }, via: { x: 300, y: 450 }, orbit: WIDE_ORBIT }],
  },
  pools: [
    { at: { x: 715, y: 300 }, r: 300, colour: 'mint' },
    { at: { x: 114, y: 236 }, r: 190, colour: 'cyan' },
    { at: { x: 600, y: 90 }, r: 200, colour: 'blue', strength: 0.4 },
  ],
};

const TALL_ORBIT = { x: 76, y: 420 };

const TALL: Layout = {
  width: 360,
  height: 760,
  repository: { x: 6, y: 112, width: 348, height: 640 },
  folder: { x: 20, y: 472, width: 320, height: 266 },
  rows: { x: 36, y: 540, width: 288, gap: 56, hasNotes: false },
  chip: { x: 180, y: 384 },
  printed: { x: 186, y: 452 },
  orbit: TALL_ORBIT,
  clone: { x: 90, y: 8, width: 180 },
  held: { x: 24, y: 270 },
  written: [
    { x: 24, y: 162 },
    { x: 24, y: 214 },
  ],
  toRoot: { from: { x: 150, y: 52 }, to: { x: 150, y: 156 }, via: { x: 140, y: 110 } },
  toFolder: { from: { x: 270, y: 34 }, to: { x: 336, y: 560 }, via: { x: 360, y: 300 } },
  route: {
    from: { x: -40, y: 330 },
    legs: [{ to: { x: 76, y: 382 }, via: { x: 10, y: 350 }, orbit: TALL_ORBIT }],
  },
  pools: [
    { at: { x: 180, y: 600 }, r: 250, colour: 'mint' },
    { at: { x: 180, y: 40 }, r: 160, colour: 'cyan' },
  ],
};

const drawingOf = (layout: Layout) => {
  const { rows, clone } = layout;
  const cloneAt = { x: clone.x, y: clone.y };
  const rowAt = (order: number) => ({ x: rows.x, y: rows.y + order * rows.gap });
  const recordAt = rowAt(RECORD_ROW);

  return (
    <>
      {layout.pools.map(pool => (
        <Pool
          key={pool.colour}
          cx={pool.at.x}
          cy={pool.at.y}
          r={pool.r}
          colour={pool.colour}
          strength={pool.strength}
        />
      ))}
      <Place {...layout.repository} name='repository' delay={100} />
      <FileCard {...layout.held} name={HELD} owner='project' delay={300} />
      <Part steps={[1]}>
        <CommandChip x={layout.chip.x} y={layout.chip.y} command='rusu init' delay={200} />
      </Part>
      <Part steps={[2]} until={7}>
        <FileCard {...clone} name={CLONE} owner='outside' note='a folder of its own' delay={200} />
      </Part>
      <Part steps={[7]}>
        <FileCard {...clone} name={CLONE} owner='outside' note='removed' state='struck' delay={100} />
      </Part>
      <Part steps={[3]} until={7}>
        <Flow {...layout.toFolder} owner='engine' width={2.5} delay={100} />
      </Part>
      <Part steps={[4]} until={7}>
        <Flow {...layout.toRoot} owner='engine' width={2.5} phase={900} delay={100} />
      </Part>
      <Part steps={[3]}>
        <FolderCard {...layout.folder} name='_rusu/' delay={100}>
          {ROWS.map((row, order) => (
            <Part key={row.name} steps={[row.step]}>
              {order === RECORD_ROW ? (
                <FolderRow
                  {...rowAt(order)}
                  width={rows.width}
                  name={row.name}
                  owner={row.owner}
                  note={rows.hasNotes ? row.note : undefined}
                  state='holds'
                  delay={300}
                />
              ) : (
                <CarriedRow
                  from={cloneAt}
                  to={rowAt(order)}
                  width={rows.width}
                  name={row.name}
                  owner={row.owner}
                  note={rows.hasNotes ? row.note : undefined}
                  delay={500}
                />
              )}
            </Part>
          ))}
        </FolderCard>
      </Part>
      <Part steps={[4]}>
        {WRITTEN.map(file => {
          const at = layout.written[file.order];
          if (!at) return null;
          return (
            <Travel key={file.name} from={cloneAt} to={at} delay={600 + file.order * 260}>
              <FileCard {...at} name={file.name} owner='engine' />
            </Travel>
          );
        })}
      </Part>
      <Part steps={[5]}>
        <FigureText
          x={layout.held.x + fileWidth(HELD) / 2}
          y={layout.held.y + 66}
          kind='note'
          anchor='middle'
          delay={200}
        >
          its own, left as it is
        </FigureText>
        <TypedLine x={layout.printed.x} y={layout.printed.y} text='kept AGENTS.md' delay={600} />
      </Part>
      <OnStep at={[6]}>
        <WriteMark
          {...recordAt}
          width={rows.width}
          height={ROW_HEIGHT}
          check={{ x: rows.x + rows.width - 20, y: recordAt.y + ROW_HEIGHT / 2 }}
        />
      </OnStep>
      <Actor id='agent' route={layout.route} stepStops={[0, 0, 0, 0, 0, 0, 0]} rest='stay' names={['a7f2']} />
    </>
  );
};

export const FirstInstall = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
