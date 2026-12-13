import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { ABSENT, type Route } from '@/figure/route';

import { Block } from './block';
import { OwnerOutline } from './owner-outline';
import type { Box, Row } from './parts';

const LABEL =
  'The instructions stack up. The manuals of Rusu are the bottom block, inside a blue dotted line. The blocks of the project stand on top of them inside a cyan line: PROJECT.md, with testing.md and issues.md above it. The blocks of the user stand on top of those: design.md. An agent reads the stack from the bottom up, one layer after another.';

const SUMMARY = 'how to work in the project stacks up: Rusu, then the project, then the user';

const READER = 'reader';

const READER_NAMES = ['b7e2', '19ac', 'f30d', '6c84'];

type Layer = { outline: Box; stand: Point };

type Layout = {
  width: number;
  height: number;
  rusu: Layer & { manuals: Row };
  project: Layer & { project: Row; testing: Row; issues: Row };
  user: Layer & { design: Row };
  from: Point;
  exit: Point;
  pool: Point;
};

const WIDE: Layout = {
  width: 940,
  height: 300,
  user: {
    outline: { x: 260, y: 30, width: 420, height: 56 },
    design: { x: 268, y: 40, width: 200 },
    stand: { x: 712, y: 58 },
  },
  project: {
    outline: { x: 260, y: 104, width: 420, height: 100 },
    testing: { x: 268, y: 114, width: 198 },
    issues: { x: 474, y: 114, width: 198 },
    project: { x: 268, y: 158, width: 404 },
    stand: { x: 712, y: 154 },
  },
  rusu: {
    outline: { x: 260, y: 222, width: 420, height: 56 },
    manuals: { x: 268, y: 232, width: 404 },
    stand: { x: 712, y: 250 },
  },
  from: { x: 980, y: 300 },
  exit: { x: 980, y: 0 },
  pool: { x: 470, y: 160 },
};

const TALL: Layout = {
  width: 360,
  height: 290,
  user: {
    outline: { x: 16, y: 20, width: 284, height: 56 },
    design: { x: 24, y: 30, width: 134 },
    stand: { x: 328, y: 48 },
  },
  project: {
    outline: { x: 16, y: 94, width: 284, height: 100 },
    testing: { x: 24, y: 104, width: 130 },
    issues: { x: 162, y: 104, width: 130 },
    project: { x: 24, y: 148, width: 268 },
    stand: { x: 328, y: 144 },
  },
  rusu: {
    outline: { x: 16, y: 212, width: 284, height: 56 },
    manuals: { x: 24, y: 222, width: 268 },
    stand: { x: 328, y: 240 },
  },
  from: { x: 400, y: 300 },
  exit: { x: 400, y: -20 },
  pool: { x: 160, y: 150 },
};

const readerRoute = (layout: Layout): Route => ({
  from: layout.from,
  legs: [{ to: layout.rusu.stand }, { to: layout.project.stand }, { to: layout.user.stand }],
  exit: layout.exit,
});

const drawingOf = (layout: Layout) => {
  const { rusu, project, user } = layout;
  const layers = [rusu, project, user];

  return (
    <>
      <Pool cx={layout.pool.x} cy={layout.pool.y} r={280} colour='mint' />
      <OwnerOutline {...rusu.outline} owner='engine' label='Rusu' delay={100} />
      <Block {...rusu.manuals} name='the manuals of Rusu' nameKind='thing' owner='engine' delay={250} />
      <OwnerOutline {...project.outline} owner='project' label='project' delay={600} />
      <Block {...project.project} name='PROJECT.md' owner='project' delay={750} />
      <Block {...project.testing} name='testing.md' owner='project' delay={950} />
      <Block {...project.issues} name='issues.md' owner='project' delay={1050} />
      <OwnerOutline {...user.outline} owner='user' label='user' delay={1400} />
      <Block {...user.design} name='design.md' owner='user' delay={1550} />
      {layers.map((layer, stop) => (
        <OnArrival key={stop} actor={READER} stop={stop}>
          <ReadSweep {...layer.outline} />
        </OnArrival>
      ))}
      <Actor id={READER} route={readerRoute(layout)} restStop={ABSENT} names={READER_NAMES} />
    </>
  );
};

export const InstructionStack = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
