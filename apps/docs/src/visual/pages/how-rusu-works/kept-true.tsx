import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FileCard } from '@/figure/file-card';
import { Place } from '@/figure/place';
import { PlanTree } from '@/figure/plan-tree';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';

import { Block } from './block';
import { KeptMark } from './kept-mark';
import { OwnerOutline } from './owner-outline';
import { type Box, type Row, blockBox, cardBox, keeperRoute, markOf, openPlan } from './parts';

const LABEL =
  'Self-maintenance keeps the instructions true. Its box holds the manual SELF_MAINTENANCE.md. Beside it stand the instruction blocks: design.md of the user, testing.md, issues.md and PROJECT.md of the project, and the manuals of Rusu. The plan folders stand apart, out of its reach. One block after another falls behind and is marked out of date. Each time a subagent leaves the box with the manual, goes to the block and brings it back to true, and the mark turns to a check. The plan folders are never touched.';

const SUMMARY =
  'a subagent following self-maintenance brings each instruction back to true, and leaves the plans alone';

const KEEPER = 'keeper';

const KEEPER_NAMES = ['8c21', '4fa0', 'e7b3'];

const MANUAL = 'SELF_MAINTENANCE.md';

type Layout = {
  width: number;
  height: number;
  box: Box;
  manual: Point;
  home: Point;
  user: { outline: Box; design: Row };
  project: { outline: Box; testing: Row; issues: Row; project: Row };
  rusu: { outline: Box; manuals: Row };
  plans: Box;
  tree: Record<'root' | 'website' | 'payments', Point>;
  pools: { blue: Point; mint: Point };
};

const WIDE: Layout = {
  width: 940,
  height: 300,
  box: { x: 20, y: 30, width: 270, height: 240 },
  manual: { x: 40, y: 104 },
  home: { x: 154, y: 206 },
  user: { outline: { x: 340, y: 30, width: 300, height: 56 }, design: { x: 348, y: 40, width: 140 } },
  project: {
    outline: { x: 340, y: 104, width: 300, height: 100 },
    testing: { x: 348, y: 114, width: 138 },
    issues: { x: 494, y: 114, width: 138 },
    project: { x: 348, y: 158, width: 284 },
  },
  rusu: { outline: { x: 340, y: 222, width: 300, height: 56 }, manuals: { x: 348, y: 232, width: 284 } },
  plans: { x: 690, y: 30, width: 230, height: 140 },
  tree: { root: { x: 805, y: 54 }, website: { x: 748, y: 118 }, payments: { x: 860, y: 118 } },
  pools: { blue: { x: 155, y: 150 }, mint: { x: 490, y: 150 } },
};

const TALL: Layout = {
  width: 360,
  height: 540,
  box: { x: 6, y: 6, width: 348, height: 120 },
  manual: { x: 22, y: 60 },
  home: { x: 294, y: 82 },
  user: { outline: { x: 16, y: 156, width: 300, height: 56 }, design: { x: 24, y: 166, width: 142 } },
  project: {
    outline: { x: 16, y: 230, width: 300, height: 100 },
    testing: { x: 24, y: 240, width: 138 },
    issues: { x: 170, y: 240, width: 138 },
    project: { x: 24, y: 284, width: 284 },
  },
  rusu: { outline: { x: 16, y: 348, width: 300, height: 56 }, manuals: { x: 24, y: 358, width: 284 } },
  plans: { x: 16, y: 426, width: 328, height: 100 },
  tree: { root: { x: 180, y: 442 }, website: { x: 118, y: 486 }, payments: { x: 242, y: 486 } },
  pools: { blue: { x: 180, y: 70 }, mint: { x: 180, y: 300 } },
};

const keptOf = (layout: Layout): Box[] => [
  blockBox(layout.user.design),
  blockBox(layout.project.issues),
  blockBox(layout.project.project),
  blockBox(layout.rusu.manuals),
];

const drawingOf = (layout: Layout) => {
  const kept = keptOf(layout);
  const { user, project, rusu } = layout;

  return (
    <>
      <Pool cx={layout.pools.blue.x} cy={layout.pools.blue.y} r={200} colour='blue' />
      <Pool cx={layout.pools.mint.x} cy={layout.pools.mint.y} r={240} colour='mint' />
      <Place {...layout.box} name='self-maintenance' delay={100} />
      <FileCard {...layout.manual} name={MANUAL} owner='engine' delay={300} />
      <circle
        cx={layout.home.x}
        cy={layout.home.y}
        r='13'
        fill='none'
        strokeWidth='1.4'
        strokeDasharray='3 4'
        className='stroke-coral/50'
      />
      <OwnerOutline {...rusu.outline} owner='engine' label='Rusu' delay={200} />
      <Block {...rusu.manuals} name='the manuals of Rusu' nameKind='thing' owner='engine' delay={300} />
      <OwnerOutline {...project.outline} owner='project' label='project' delay={300} />
      <Block {...project.project} name='PROJECT.md' owner='project' delay={400} />
      <Block {...project.testing} name='testing.md' owner='project' delay={450} />
      <Block {...project.issues} name='issues.md' owner='project' delay={500} />
      <OwnerOutline {...user.outline} owner='user' label='user' delay={400} />
      <Block {...user.design} name='design.md' owner='user' delay={550} />
      <OwnerOutline {...layout.plans} owner='plans' label='plan folders' delay={600} />
      <PlanTree
        plans={[
          openPlan('root', 'README', layout.tree.root),
          openPlan('website', 'website', layout.tree.website, 'root'),
          openPlan('payments', 'payments', layout.tree.payments, 'root'),
        ]}
        delay={700}
      />
      {kept.map((box, index) => {
        const stop = index * 2;
        return (
          <KeptMark
            key={stop}
            actor={KEEPER}
            stop={stop}
            behindAt={stop === 0 ? kept.length * 2 - 1 : stop - 1}
            isLapStart={stop === 0}
            box={box}
            corner={10}
            mark={markOf(box)}
          />
        );
      })}
      {kept.map((_, index) => (
        <OnArrival key={index} actor={KEEPER} stop={index * 2 + 1}>
          <ReadSweep {...cardBox(layout.manual, MANUAL)} />
        </OnArrival>
      ))}
      <Actor id={KEEPER} route={keeperRoute(layout.home, kept)} names={KEEPER_NAMES} size='subagent' />
    </>
  );
};

export const KeptTrue = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
