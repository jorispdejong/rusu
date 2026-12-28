import { OnArrival } from '@/figure/agent/arrivals';
import type { Leg } from '@/figure/agent/route';
import { Ping, PopCheck } from '@/figure/drawings/effects';
import { Commit, Rail } from '@/figure/drawings/history';
import { PlanTree } from '@/figure/drawings/plan-tree';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StoryStop } from '@/figure/together/figure-story';
import { openPlan } from '@/visual/pages/for-humans/parts';

import { AGENT, type Canvas, NextAgents, STORY, SessionAgent, Stage } from './scene';

const NAME = 'Leaving the tree true';

const LABEL =
  'Leaving the tree true. Four stops stand on one line, in a fixed order. Agent a7f2 sets the markers: ledger/ turns from in progress to done. It commits, and the commit holds those plans. It stamps, and the stamp records that commit. It checks for drift, and the check reads the stamp and finds none.';

const SUMMARY = 'a session ends in a fixed order: the markers, a commit, the stamp, a check';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'sets the markers: the plans say done' },
  { agent: 'a7f2', text: 'commits the code and the plans' },
  { agent: 'a7f2', text: 'stamps coverage, which records that commit' },
  { agent: 'a7f2', text: 'checks: no drift' },
];

const STOPS = [
  { name: 'markers', note: 'the plans say done' },
  { name: 'commit', note: 'holds the plans' },
  { name: 'stamp', note: 'records the commit' },
  { name: 'check', note: 'finds no drift' },
] as const;

const GHOST = 17;
const CAPSULE_HALF = 15;
const MARKERS_HALF = 44;
const PING_RADIUS = 34;
const LANDING_MS = 700;

type Layout = {
  canvas: Canvas;
  rail: string;
  stops: Point[];
  textAt: (stop: Point) => Point;
  anchor: 'start' | 'middle';
  agentAt: (stop: Point) => Point;
};

const WIDE: Layout = {
  canvas: { width: 820, height: 300 },
  rail: 'M 40 140 H 780',
  stops: [118, 313, 508, 703].map(x => ({ x, y: 140 })),
  textAt: stop => ({ x: stop.x, y: stop.y + 62 }),
  anchor: 'middle',
  agentAt: stop => ({ x: stop.x, y: stop.y - 54 }),
};

const TALL: Layout = {
  canvas: { width: 360, height: 480 },
  rail: 'M 118 24 V 456',
  stops: [76, 186, 296, 406].map(y => ({ x: 118, y })),
  textAt: stop => ({ x: stop.x + 62, y: stop.y - 4 }),
  anchor: 'start',
  agentAt: stop => ({ x: stop.x - 72, y: stop.y }),
};

type StopName = (typeof STOPS)[number]['name'];

interface StopPartProps {
  name: StopName;
  at: Point;
}

const StopGround = ({ name, at }: StopPartProps) =>
  name === 'markers' ? (
    <rect
      x={at.x - MARKERS_HALF}
      y={at.y - CAPSULE_HALF}
      width={MARKERS_HALF * 2}
      height={CAPSULE_HALF * 2}
      rx={CAPSULE_HALF}
      className='fill-surface'
    />
  ) : (
    <circle cx={at.x} cy={at.y} r={GHOST} className='fill-surface' />
  );

interface EmptyStopProps {
  at: Point;
  until: number;
}

const EmptyStop = ({ at, until }: EmptyStopProps) => (
  <Part steps={[1]} until={until}>
    <circle
      cx={at.x}
      cy={at.y}
      r={GHOST}
      strokeWidth='1.5'
      strokeDasharray='4 4'
      className='fill-surface stroke-ink/35'
    />
  </Part>
);

interface MarkersDoneProps {
  at: Point;
}

const MarkersDone = ({ at }: MarkersDoneProps) => {
  const plan = openPlan('ledger', 'ledger/', { x: at.x, y: at.y - CAPSULE_HALF });
  return (
    <>
      <PlanTree plans={[{ ...plan, state: 'started' }]} />
      <Part steps={[1]}>
        <PlanTree plans={[{ ...plan, state: 'done' }]} delay={LANDING_MS + 900} />
      </Part>
    </>
  );
};

const ReachedStop = ({ name, at }: StopPartProps) => {
  if (name === 'markers') return <MarkersDone at={at} />;
  if (name === 'commit') return <Commit {...at} delay={LANDING_MS} />;
  if (name === 'stamp') return <Commit {...at} kind='stamp' delay={LANDING_MS} />;
  return <PopCheck {...at} delay={LANDING_MS} />;
};

const drawingOf = ({ canvas, rail, stops, textAt, anchor, agentAt }: Layout) => {
  const legs: Leg[] = stops.map(stop => ({ to: agentAt(stop), tag: 'above' }));

  return (
    <>
      <Stage {...canvas} />
      <Rail d={rail} comets={1} />
      {STOPS.map(({ name, note }, index) => {
        const stop = stops[index];
        if (!stop) return null;
        const step = index + 1;
        const text = textAt(stop);
        return (
          <g key={name}>
            <StopGround name={name} at={stop} />
            {name !== 'markers' && <EmptyStop at={stop} until={step} />}
            <Part steps={[step]}>
              <ReachedStop name={name} at={stop} />
            </Part>
            <FigureText x={text.x} y={text.y} kind='name' anchor={anchor}>
              {name}
            </FigureText>
            <Part steps={[step]}>
              <FigureText x={text.x} y={text.y + 22} kind='note' anchor={anchor}>
                {note}
              </FigureText>
            </Part>
            <OnArrival actor={AGENT} stop={index}>
              <Ping {...stop} r={PING_RADIUS} />
            </OnArrival>
          </g>
        );
      })}
      <SessionAgent canvas={canvas} legs={legs} />
      <NextAgents
        canvas={canvas}
        stepCount={STEPS.length}
        stops={legs.map((leg, index) => ({
          leg,
          act: <Ping {...(stops[index] ?? leg.to)} r={PING_RADIUS} colour='holds' />,
        }))}
      />
    </>
  );
};

export const LeavingTheTreeTrue = () => (
  <StoryStop story={STORY} index={4} name={NAME} steps={STEPS}>
    <Figure
      label={LABEL}
      summary={SUMMARY}
      steps={STEPS}
      wide={{ ...WIDE.canvas, drawing: drawingOf(WIDE) }}
      tall={{ ...TALL.canvas, drawing: drawingOf(TALL) }}
      isNarrated={false}
    />
  </StoryStop>
);
