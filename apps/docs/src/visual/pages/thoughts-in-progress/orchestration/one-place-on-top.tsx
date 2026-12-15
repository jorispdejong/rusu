import { Actor } from '@/figure/agent/actor';
import { ABSENT } from '@/figure/agent/route';
import { Flow } from '@/figure/drawings/flow';
import { FolderRow } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Point } from '@/figure/look/point';
import { type Box, type Reach, USER_LABEL, routeInto, rowIn } from '@/visual/pages/thoughts-in-progress/parts';

const LABEL =
  'One place on top of your projects. First there is one software project, shop, with Rusu in it and an agent at work. A second software project, blog, stands beside it, with a Rusu and an agent of its own. Errands stand beside them, which are no software and have no Rusu. Then orchestration appears on top of all three, with an agent of its own. The user talks to orchestration, and orchestration reaches the shop, the blog and the errands.';

const SUMMARY = 'one place on top of every project';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'at work in one software project, which has Rusu' },
  { agent: '3c9e', text: 'at work in a second one, with a Rusu of its own' },
  { text: 'errands stand beside them, and have no Rusu' },
  { text: 'orchestration: one place on top of all of them' },
  { text: 'the user talks to one place, and it reaches each of them' },
];

const SHOP_STEP = 1;
const BLOG_STEP = 2;
const ERRANDS_STEP = 3;
const TOP_STEP = 4;
const REACH_STEP = 5;

const CONTENT_DROP = 62;

type Layout = {
  width: number;
  height: number;
  user: Point;
  orchestration: Box;
  shop: Box;
  blog: Box;
  errands: Box;
  asks: Reach;
  reaches: Reach[];
  pools: { mint: Point; cyan: Point };
};

const WIDE: Layout = {
  width: 940,
  height: 396,
  user: { x: 84, y: 72 },
  orchestration: { x: 210, y: 20, width: 714, height: 104 },
  shop: { x: 210, y: 236, width: 226, height: 124 },
  blog: { x: 454, y: 236, width: 226, height: 124 },
  errands: { x: 698, y: 236, width: 226, height: 124 },
  asks: { from: { x: 112, y: 72 }, to: { x: 200, y: 72 } },
  reaches: [
    { from: { x: 323, y: 136 }, to: { x: 323, y: 226 } },
    { from: { x: 567, y: 136 }, to: { x: 567, y: 226 } },
    { from: { x: 811, y: 136 }, to: { x: 811, y: 226 } },
  ],
  pools: { mint: { x: 520, y: 80 }, cyan: { x: 440, y: 300 } },
};

const TALL: Layout = {
  width: 360,
  height: 720,
  user: { x: 180, y: 34 },
  orchestration: { x: 6, y: 124, width: 348, height: 76 },
  shop: { x: 46, y: 246, width: 308, height: 120 },
  blog: { x: 46, y: 386, width: 308, height: 120 },
  errands: { x: 46, y: 526, width: 308, height: 120 },
  asks: { from: { x: 206, y: 40 }, to: { x: 250, y: 114 } },
  reaches: [
    { from: { x: 22, y: 212 }, to: { x: 38, y: 306 } },
    { from: { x: 22, y: 212 }, to: { x: 38, y: 446 } },
    { from: { x: 22, y: 212 }, to: { x: 38, y: 586 } },
  ],
  pools: { mint: { x: 180, y: 160 }, cyan: { x: 200, y: 400 } },
};

const stopsFrom = (step: number): number[] => STEPS.map((_, index) => (index + 1 >= step ? 0 : ABSENT));

const drawingOf = (layout: Layout) => {
  const { orchestration, shop, blog, errands } = layout;
  const agents = [
    { id: 'a7f2', place: shop, step: SHOP_STEP },
    { id: '3c9e', place: blog, step: BLOG_STEP },
    { id: 'd07b', place: orchestration, step: TOP_STEP },
  ];

  return (
    <>
      <Pool cx={layout.pools.mint.x} cy={layout.pools.mint.y} r={260} colour='mint' />
      <Pool cx={layout.pools.cyan.x} cy={layout.pools.cyan.y} r={240} colour='cyan' />
      <Place {...shop} name='shop' steps={[SHOP_STEP]} />
      <FolderRow {...rowIn(shop, CONTENT_DROP)} name='_rusu/' owner='engine' delay={300} steps={[SHOP_STEP]} />
      <Place {...blog} name='blog' steps={[BLOG_STEP]} />
      <FolderRow {...rowIn(blog, CONTENT_DROP)} name='_rusu/' owner='engine' delay={300} steps={[BLOG_STEP]} />
      <Place {...errands} name='errands' steps={[ERRANDS_STEP]} />
      <FolderRow
        {...rowIn(errands, CONTENT_DROP)}
        name='renew the domain'
        owner='user'
        nameKind='thing'
        delay={300}
        steps={[ERRANDS_STEP]}
      />
      <Place {...orchestration} name='orchestration' steps={[TOP_STEP]} />
      <User {...layout.user} label={USER_LABEL} steps={[REACH_STEP]} />
      <Flow {...layout.asks} owner='user' delay={300} steps={[REACH_STEP]} />
      {layout.reaches.map((reach, index) => (
        <Flow key={index} {...reach} owner='agent' delay={1100 + index * 220} steps={[REACH_STEP]} />
      ))}
      {agents.map(agent => (
        <Actor
          key={agent.id}
          id={agent.id}
          route={routeInto(agent.place)}
          stepStops={stopsFrom(agent.step)}
          rest='stay'
          restStop={0}
          names={[agent.id]}
          delay={0}
        />
      ))}
    </>
  );
};

export const OnePlaceOnTop = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
