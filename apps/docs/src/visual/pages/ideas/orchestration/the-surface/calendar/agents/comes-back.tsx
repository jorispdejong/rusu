import { Actor } from '@/figure/agent/actor';
import { PopCheck } from '@/figure/drawings/effects';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { routeThrough } from '@/visual/pages/ideas/orchestration/parts';
import { Dot, DotLabel, Lane, OpenDot } from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane';
import {
  type LanePlace,
  spotOn,
  tallLane,
  wideLane,
} from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane-layout';
import { NowLine } from '@/visual/pages/ideas/orchestration/the-surface/calendar/now-line';
import { TALL_WIDTH, WIDE_WIDTH } from '@/visual/pages/ideas/orchestration/the-surface/canvas-width';
import { CARD_INSET, Card } from '@/visual/pages/ideas/orchestration/the-surface/card';

import { onCard } from './talk';

const LABEL =
  'An agent comes back later. In the project move-abroad an agent asked the landlord something and has no answer yet. It plans a reminder for Friday. On Friday there is no answer, so the agent plans the next reminder, on Monday. On Monday there is an answer. The agent writes it in the project and plans nothing more. Each time it can be another agent, because the project says what it is about.';

const SUMMARY = 'each look plans the next one, until there is an answer';

const AGENT = '5e21';

const STEPS: FigureStep[] = [
  { text: 'waits for the landlord', agent: AGENT },
  { text: 'plans a reminder for Friday', agent: AGENT },
  { text: 'finds no answer on Friday, and plans Monday', agent: AGENT },
  { text: 'finds the answer on Monday, and plans nothing more', agent: AGENT },
];

const WAIT_STEP = 1;
const PLAN_STEP = 2;
const FRIDAY_STEP = 3;
const MONDAY_STEP = 4;

const [TUESDAY, FRIDAY, MONDAY] = [0.08, 0.48, 0.88];

const ROW_DROP = 64;

type Layout = { width: number; height: number; project: Box; lane: LanePlace; pools: PoolSpot[] };

const drawingOf = ({ width, project, lane, pools }: Layout) => {
  const { track } = lane;
  const [friday, monday] = [FRIDAY, MONDAY].map(share => spotOn(track, share));
  const [atProject, atLane] = [onCard(project), onCard(lane.card)];
  const row = { x: project.x + CARD_INSET, y: project.y + ROW_DROP };
  if (!friday || !monday) return null;

  return (
    <>
      <Pools pools={pools} />
      <Card box={project} name='move-abroad/' steps={[WAIT_STEP]}>
        <Part steps={[WAIT_STEP, PLAN_STEP]} until={FRIDAY_STEP}>
          <FigureText {...row} delay={300}>
            Asked the landlord, no answer yet
          </FigureText>
        </Part>
        <Part steps={[FRIDAY_STEP]} until={MONDAY_STEP}>
          <FigureText {...row} delay={100}>
            Friday: still no answer
          </FigureText>
        </Part>
        <Part steps={[MONDAY_STEP]}>
          <FigureText {...row} delay={100}>
            Monday: you can have the flat
          </FigureText>
        </Part>
      </Card>
      <Lane place={lane} name='Look again' example='one reminder at a time' steps={[PLAN_STEP]}>
        <OpenDot {...spotOn(track, TUESDAY)} owner='agent' delay={200} />
        <DotLabel x={spotOn(track, TUESDAY).x + 4} y={track.y + 4} text='asked' delay={200} />
        <Part steps={[PLAN_STEP]} until={FRIDAY_STEP}>
          <Dot {...friday} owner='agent' delay={500} />
        </Part>
        <Part steps={[FRIDAY_STEP]} until={MONDAY_STEP}>
          <Dot {...monday} owner='agent' delay={1100} />
        </Part>
        <DotLabel x={friday.x} y={track.y + 4} text='Friday' delay={500} />
        <Part steps={[FRIDAY_STEP]}>
          <DotLabel x={monday.x} y={track.y + 4} text='Monday' delay={1100} />
        </Part>
      </Lane>
      <Part steps={[FRIDAY_STEP]}>
        <PopCheck {...friday} delay={300} />
      </Part>
      <Part steps={[MONDAY_STEP]}>
        <PopCheck {...monday} delay={300} />
      </Part>
      <NowLine
        track={track}
        top={lane.card.y + 4}
        bottom={lane.card.y + lane.card.height + 4}
        stepCount={STEPS.length}
        reached={[{ track, shares: [FRIDAY, MONDAY] }]}
      />
      <Actor
        id={AGENT}
        route={routeThrough({ x: width + 50, y: atProject.y }, [atProject, atLane, atLane, atProject])}
        stepStops={[0, 1, 2, 3]}
        names={[AGENT]}
        delay={0}
      />
    </>
  );
};

const TOP = 16;
const GAP = 34;
const PROJECT_HIGH = 92;
const WIDE_LANE_HIGH = 108;
const TALL_LANE_HIGH = 128;

const WIDE: Layout = {
  width: WIDE_WIDTH,
  height: TOP + PROJECT_HIGH + GAP + WIDE_LANE_HIGH + 16,
  project: { x: 16, y: TOP, width: WIDE_WIDTH - 32, height: PROJECT_HIGH },
  lane: wideLane(0, WIDE_LANE_HIGH, TOP + PROJECT_HIGH + GAP),
  pools: [
    { at: { x: 640, y: 190 }, r: 250, colour: 'mint' },
    { at: { x: 240, y: 60 }, r: 220, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: TALL_WIDTH,
  height: TOP + PROJECT_HIGH + GAP + TALL_LANE_HIGH + 16,
  project: { x: 6, y: TOP, width: TALL_WIDTH - 12, height: PROJECT_HIGH },
  lane: tallLane(0, TALL_LANE_HIGH, TOP + PROJECT_HIGH + GAP),
  pools: [
    { at: { x: 200, y: 210 }, r: 200, colour: 'mint' },
    { at: { x: 140, y: 60 }, r: 180, colour: 'cyan' },
  ],
};

export const ComesBack = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
