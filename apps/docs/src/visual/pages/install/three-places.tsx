import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Toast, WriteMark } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard } from '@/figure/file-card';
import { Flow } from '@/figure/flow';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/folder-row';
import { Part } from '@/figure/part';
import { Place } from '@/figure/place';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import type { Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';
import { Travel } from '@/figure/travel';

import { CarriedRow } from './carried-row';

const LABEL =
  'Three places. GitHub holds the source, whose tags are the versions, and the releases, which hold one binary per platform. A machine holds one rusu binary, which serves every project on it. A project holds the engine copy and the record in its _rusu folder, beside the files that are its own. The install script and rusu self update bring the binary from a release to the machine. The binary carries out rusu init and rusu upgrade: it takes one tag of the source and writes the engine copy and the record into the project.';

const SUMMARY = 'the binary comes from a release; the engine comes from one tag of the source';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'ran the install script, and a release put rusu on this machine' },
  { agent: 'a7f2', text: 'ran rusu init, and rusu took one tag of the source' },
  { text: 'rusu wrote the engine copy and the record into _rusu/' },
];

const STEP_STOPS = [0, 0, 1];

const OWN_ROWS = [
  { name: 'PROJECT.md', note: 'its own' },
  { name: 'conventions/', note: undefined },
  { name: 'plans/', note: undefined },
] as const;

const ENGINE_ROWS = 2;

type Box = { x: number; y: number; width: number; height: number };

type Card = { x: number; y: number; width: number };

type Label = { at: Point; text: string; anchor: 'start' | 'middle' | 'end'; step: number };

type Layout = {
  width: number;
  height: number;
  github: Box;
  machine: Box;
  project: Box;
  folder: Box;
  rows: { x: number; y: number; width: number; gap: number; hasNotes: boolean };
  release: Card;
  source: Card;
  binary: Card;
  install: { from: Point; to: Point; via?: Point };
  clone: { from: Point; to: Point; via?: Point };
  command: { from: Point; to: Point; via?: Point };
  labels: Label[];
  toast: Point;
  route: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE: Layout = {
  width: 940,
  height: 470,
  github: { x: 8, y: 14, width: 410, height: 196 },
  machine: { x: 8, y: 262, width: 410, height: 194 },
  project: { x: 470, y: 14, width: 462, height: 442 },
  folder: { x: 494, y: 66, width: 414, height: 370 },
  rows: { x: 514, y: 134, width: 374, gap: 50, hasNotes: true },
  release: { x: 32, y: 74, width: 170 },
  source: { x: 226, y: 74, width: 170 },
  binary: { x: 32, y: 334, width: 170 },
  install: { from: { x: 117, y: 158 }, to: { x: 117, y: 328 }, via: { x: 117, y: 240 } },
  clone: { from: { x: 396, y: 96 }, to: { x: 508, y: 154 }, via: { x: 460, y: 96 } },
  command: { from: { x: 202, y: 356 }, to: { x: 508, y: 204 }, via: { x: 440, y: 360 } },
  labels: [
    { at: { x: 132, y: 236 }, text: 'install script', anchor: 'start', step: 1 },
    { at: { x: 132, y: 255 }, text: 'rusu self update', anchor: 'start', step: 1 },
    { at: { x: 314, y: 400 }, text: 'rusu init', anchor: 'middle', step: 2 },
    { at: { x: 314, y: 419 }, text: 'rusu upgrade', anchor: 'middle', step: 2 },
  ],
  toast: { x: 214, y: 318 },
  route: {
    from: { x: -50, y: 470 },
    legs: [
      { to: { x: 232, y: 414 }, via: { x: 100, y: 470 }, tag: 'below' },
      { to: { x: 486, y: 230 }, via: { x: 420, y: 300 }, tag: 'below' },
    ],
  },
  pools: [
    { at: { x: 700, y: 240 }, r: 300, colour: 'mint' },
    { at: { x: 200, y: 330 }, r: 220, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 760,
  github: { x: 6, y: 8, width: 348, height: 164 },
  machine: { x: 6, y: 218, width: 348, height: 152 },
  project: { x: 6, y: 410, width: 348, height: 344 },
  folder: { x: 20, y: 454, width: 320, height: 288 },
  rows: { x: 36, y: 518, width: 288, gap: 44, hasNotes: false },
  release: { x: 22, y: 58, width: 150 },
  source: { x: 188, y: 58, width: 150 },
  binary: { x: 22, y: 276, width: 150 },
  install: { from: { x: 97, y: 136 }, to: { x: 97, y: 270 }, via: { x: 97, y: 200 } },
  clone: { from: { x: 263, y: 136 }, to: { x: 330, y: 538 }, via: { x: 340, y: 330 } },
  command: { from: { x: 22, y: 298 }, to: { x: 30, y: 582 }, via: { x: 0, y: 440 } },
  labels: [
    { at: { x: 112, y: 192 }, text: 'install script', anchor: 'start', step: 1 },
    { at: { x: 112, y: 210 }, text: 'rusu self update', anchor: 'start', step: 1 },
    { at: { x: 56, y: 396 }, text: 'rusu init · rusu upgrade', anchor: 'start', step: 2 },
  ],
  toast: { x: 186, y: 300 },
  route: {
    from: { x: 400, y: 330 },
    legs: [
      { to: { x: 250, y: 340 }, via: { x: 330, y: 330 } },
      { to: { x: 180, y: 436 }, via: { x: 200, y: 380 } },
    ],
  },
  pools: [
    { at: { x: 180, y: 600 }, r: 260, colour: 'mint' },
    { at: { x: 120, y: 290 }, r: 180, colour: 'cyan' },
  ],
};

const drawingOf = (layout: Layout) => {
  const { rows, binary, release, source } = layout;
  const rowAt = (order: number) => ({ x: rows.x, y: rows.y + order * rows.gap });
  const recordAt = rowAt(1);

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <Place {...layout.github} name='github' isOutside delay={100} />
      <Place {...layout.machine} name='machine' isOutside delay={200} />
      <Place {...layout.project} name='project' delay={300} />
      <FileCard {...release} name='release' owner='outside' note='one binary per platform' delay={300} />
      <FileCard {...source} name='source' owner='outside' note='a tag is a version' delay={400} />
      <Part steps={[1]}>
        <Flow {...layout.install} owner='outside' delay={200} />
        <Travel from={{ x: release.x, y: release.y }} to={{ x: binary.x, y: binary.y }} delay={500}>
          <FileCard {...binary} name='rusu' owner='engine' note='one binary, every project' />
        </Travel>
      </Part>
      <Part steps={[2]}>
        <Flow {...layout.clone} owner='engine' width={2.5} delay={300} />
        <Flow {...layout.command} owner='engine' width={2.5} phase={1300} delay={500} />
      </Part>
      {layout.labels.map(label => (
        <Part key={label.text} steps={[label.step]}>
          <FigureText
            x={label.at.x}
            y={label.at.y}
            kind='mono'
            anchor={label.anchor}
            className='fill-ink/70'
            delay={400}
          >
            {label.text}
          </FigureText>
        </Part>
      ))}
      <FolderCard {...layout.folder} name='_rusu/' delay={400}>
        {OWN_ROWS.map((row, order) => (
          <FolderRow
            key={row.name}
            {...rowAt(ENGINE_ROWS + order)}
            width={rows.width}
            name={row.name}
            owner='project'
            note={rows.hasNotes ? row.note : undefined}
            delay={600 + order * 90}
          />
        ))}
        <Part steps={[3]}>
          <CarriedRow
            from={{ x: source.x, y: source.y }}
            to={rowAt(0)}
            width={rows.width}
            name='docs/'
            owner='engine'
            note={rows.hasNotes ? 'engine copy' : undefined}
          />
          <FolderRow
            {...recordAt}
            width={rows.width}
            name='rusu.toml'
            owner='engine'
            note={rows.hasNotes ? 'the record' : undefined}
            state='holds'
            delay={1300}
          />
        </Part>
      </FolderCard>
      <OnArrival actor='agent' stop={0}>
        <Toast x={layout.toast.x} y={layout.toast.y}>
          rusu 0.4.0
        </Toast>
      </OnArrival>
      <OnArrival actor='agent' stop={1}>
        <WriteMark
          {...recordAt}
          width={rows.width}
          height={ROW_HEIGHT}
          check={{ x: rows.x + rows.width - 20, y: recordAt.y + ROW_HEIGHT / 2 }}
        />
      </OnArrival>
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={['a7f2']} />
    </>
  );
};

export const ThreePlaces = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
