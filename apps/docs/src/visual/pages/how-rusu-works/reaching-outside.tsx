import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Flash } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FileCard } from '@/figure/file-card';
import { Flow } from '@/figure/flow';
import { Place } from '@/figure/place';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { ABSENT, type Route } from '@/figure/route';

import { Block } from './block';
import { OwnerOutline } from './owner-outline';
import { type Box, type Row, blockBox, cardBox } from './parts';

const LABEL =
  'Some instructions reach outside. Inside the project, design.md is a block of the user and issues.md a block of the project. Outside the project, drawn dashed, stand paper.design and linear.app. A line runs from design.md to paper.design, and one from issues.md to linear.app. An agent reads design.md and goes out to paper.design, then reads issues.md and goes out to linear.app.';

const SUMMARY = 'an instruction can bring a tool from outside the project into its work';

const USER_OF_TOOLS = 'outward';

const NAMES = ['4d1e', 'a85c', '0f72'];

type Bend = { from: Point; to: Point; via: Point };

type Layout = {
  width: number;
  height: number;
  user: { outline: Box; design: Row };
  project: { outline: Box; issues: Row };
  outside: Box;
  paper: Point;
  linear: Point;
  paperFlow: Bend;
  linearFlow: Bend;
  stops: Point[];
  from: Point;
  pools: { mint: Point; cyan: Point };
};

const WIDE: Layout = {
  width: 940,
  height: 260,
  user: { outline: { x: 40, y: 40, width: 320, height: 56 }, design: { x: 48, y: 50, width: 304 } },
  project: { outline: { x: 40, y: 150, width: 320, height: 56 }, issues: { x: 48, y: 160, width: 304 } },
  outside: { x: 580, y: 20, width: 340, height: 220 },
  paper: { x: 620, y: 76 },
  linear: { x: 620, y: 156 },
  paperFlow: { from: { x: 352, y: 68 }, to: { x: 620, y: 98 }, via: { x: 480, y: 40 } },
  linearFlow: { from: { x: 352, y: 178 }, to: { x: 620, y: 178 }, via: { x: 480, y: 214 } },
  stops: [
    { x: 200, y: 120 },
    { x: 700, y: 138 },
    { x: 200, y: 226 },
    { x: 700, y: 218 },
  ],
  from: { x: 200, y: 300 },
  pools: { mint: { x: 200, y: 130 }, cyan: { x: 750, y: 130 } },
};

const TALL: Layout = {
  width: 360,
  height: 380,
  user: { outline: { x: 16, y: 20, width: 328, height: 56 }, design: { x: 24, y: 30, width: 312 } },
  project: { outline: { x: 16, y: 100, width: 328, height: 56 }, issues: { x: 24, y: 110, width: 312 } },
  outside: { x: 6, y: 210, width: 348, height: 160 },
  paper: { x: 22, y: 270 },
  linear: { x: 190, y: 270 },
  paperFlow: { from: { x: 24, y: 48 }, to: { x: 60, y: 270 }, via: { x: -24, y: 200 } },
  linearFlow: { from: { x: 336, y: 128 }, to: { x: 300, y: 270 }, via: { x: 372, y: 230 } },
  stops: [
    { x: 300, y: 88 },
    { x: 100, y: 338 },
    { x: 300, y: 168 },
    { x: 255, y: 338 },
  ],
  from: { x: 180, y: -30 },
  pools: { mint: { x: 180, y: 90 }, cyan: { x: 180, y: 290 } },
};

const outwardRoute = (layout: Layout): Route => ({
  from: layout.from,
  legs: layout.stops.map(to => ({ to, tag: 'right' as const })),
  exit: layout.from,
});

const drawingOf = (layout: Layout) => {
  const flashes = [
    blockBox(layout.user.design),
    cardBox(layout.paper, 'paper.design'),
    blockBox(layout.project.issues),
    cardBox(layout.linear, 'linear.app'),
  ];

  return (
    <>
      <Pool cx={layout.pools.mint.x} cy={layout.pools.mint.y} r={220} colour='mint' />
      <Pool cx={layout.pools.cyan.x} cy={layout.pools.cyan.y} r={200} colour='cyan' />
      <OwnerOutline {...layout.user.outline} owner='user' label='user' delay={100} />
      <Block {...layout.user.design} name='design.md' owner='user' delay={250} />
      <OwnerOutline {...layout.project.outline} owner='project' label='project' delay={200} />
      <Block {...layout.project.issues} name='issues.md' owner='project' delay={350} />
      <Place {...layout.outside} name='outside' isOutside delay={500} />
      <FileCard {...layout.paper} name='paper.design' owner='outside' delay={700} />
      <FileCard {...layout.linear} name='linear.app' owner='outside' delay={800} />
      <Flow {...layout.paperFlow} owner='user' delay={1000} />
      <Flow {...layout.linearFlow} owner='project' phase={0.5} delay={1200} />
      {flashes.map((box, stop) => (
        <OnArrival key={stop} actor={USER_OF_TOOLS} stop={stop}>
          <Flash {...box} corner={12} />
        </OnArrival>
      ))}
      <Actor id={USER_OF_TOOLS} route={outwardRoute(layout)} restStop={ABSENT} names={NAMES} />
    </>
  );
};

export const ReachingOutside = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
