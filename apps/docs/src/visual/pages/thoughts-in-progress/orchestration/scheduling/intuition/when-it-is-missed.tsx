import { Travel } from '@/figure/acts/travel';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { APPEAR, at } from '@/figure/look/motion';
import { Part } from '@/figure/player/part';
import { Dot, DotLabel, Dots, Lane, OpenDot } from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane';
import {
  type LanePlace,
  TALL_LANE,
  TALL_WIDTH,
  type Track,
  WIDE_WIDTH,
  along,
  lanesHeight,
  spotOn,
  tallLane,
  wideLane,
} from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane-layout';
import { NowLine } from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/now-line';

const LABEL =
  'What happens to what was missed. Vitamins, a backup by an agent and the rent each come back on fixed days. For a while nothing can be done, and three times of each pass. The missed vitamins are skipped. The backup is made once to catch up. Every missed rent still has to be paid.';

const SUMMARY = 'what was missed is skipped, done once, or still counts in full';

const STEPS: FigureStep[] = [
  { text: 'three things come back on fixed days' },
  { text: 'for a while nothing is done, and three times of each pass' },
  { text: 'missed vitamins are skipped' },
  { text: 'a missed backup is made once' },
  { text: 'every missed rent still counts' },
];

const PLANNED_STEP = 1;
const AWAY_STEP = 2;
const FIRST_OUTCOME_STEP = 3;

const BEFORE = [0.04, 0.16];
const MISSED = [0.28, 0.4, 0.52];
const AFTER = [0.88, 0.99];
const AWAY = { from: 0.22, to: 0.58 };

const LANES: {
  name: string;
  example: string;
  owner: 'user' | 'agent';
  caughtUp: number[];
  outcome: { at: number; text: string } | null;
}[] = [
  { name: 'Skip it', example: 'take vitamins', owner: 'user', caughtUp: [], outcome: null },
  {
    name: 'Catch up once',
    example: 'an agent makes a backup',
    owner: 'agent',
    caughtUp: [0.66, 0.66, 0.66],
    outcome: { at: 0.66, text: 'once' },
  },
  {
    name: 'Every one still counts',
    example: 'pay the rent',
    owner: 'user',
    caughtUp: [0.66, 0.72, 0.78],
    outcome: { at: 0.72, text: 'all three' },
  },
];

const WIDE_HIGH = 104;

interface AwayProps {
  track: Track;
  top: number;
  bottom: number;
}

const Away = ({ track, top, bottom }: AwayProps) => (
  <g className={APPEAR} style={at(100)}>
    <rect
      x={along(track, AWAY.from)}
      y={top}
      width={track.width * (AWAY.to - AWAY.from)}
      height={bottom - top}
      rx='14'
      strokeDasharray='5 5'
      className='fill-ink/8 stroke-ink/25'
    />
  </g>
);

const drawingOf = (laneAt: (index: number) => LanePlace, height: number, pools: PoolSpot[]) => (
  <>
    <Pools pools={pools} />
    {LANES.map(({ name, example, owner, caughtUp, outcome }, index) => {
      const place = laneAt(index);
      const { track, card } = place;
      const outcomeStep = FIRST_OUTCOME_STEP + index;

      return (
        <g key={name}>
          <Lane place={place} name={name} example={example} steps={[PLANNED_STEP]}>
            <Dots track={track} shares={[...BEFORE, ...AFTER]} owner={owner} />
          </Lane>
          <Part steps={[AWAY_STEP]}>
            <Away track={track} top={track.y - 24} bottom={Math.min(track.y + 32, card.y + card.height - 4)} />
            <DotLabel x={along(track, 0.4)} y={track.y - 1} text='nobody there' delay={300} />
          </Part>
          <Part steps={[PLANNED_STEP, AWAY_STEP]} until={outcomeStep}>
            <Dots track={track} shares={MISSED} owner={owner} delay={650} />
          </Part>
          <Part steps={[outcomeStep]}>
            {MISSED.map((share, order) => (
              <OpenDot key={share} {...spotOn(track, share)} owner={owner} delay={order * 100} />
            ))}
            {caughtUp.map((share, order) => (
              <Travel
                key={order}
                from={spotOn(track, MISSED[order] ?? 0)}
                to={spotOn(track, share)}
                delay={200 + order * 180}
              >
                <Dot {...spotOn(track, share)} owner={owner} />
              </Travel>
            ))}
            {outcome && <DotLabel x={along(track, outcome.at)} y={track.y - 1} text={outcome.text} delay={1500} />}
          </Part>
        </g>
      );
    })}
    <NowLine
      track={laneAt(0).track}
      top={10}
      bottom={height - 10}
      stepCount={STEPS.length}
      reached={LANES.map(({ caughtUp }, index) => ({
        track: laneAt(index).track,
        shares: [...BEFORE, ...new Set(caughtUp), ...AFTER],
      }))}
    />
  </>
);

const WIDE_HEIGHT = lanesHeight(LANES.length, WIDE_HIGH);
const TALL_HEIGHT = lanesHeight(LANES.length, TALL_LANE);

export const WhenItIsMissed = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: WIDE_HEIGHT,
      drawing: drawingOf(index => wideLane(index, WIDE_HIGH), WIDE_HEIGHT, [
        { at: { x: 640, y: 180 }, r: 270, colour: 'mint' },
        { at: { x: 220, y: 260 }, r: 220, colour: 'cyan' },
      ]),
    }}
    tall={{
      width: TALL_WIDTH,
      height: TALL_HEIGHT,
      drawing: drawingOf(tallLane, TALL_HEIGHT, [
        { at: { x: 180, y: 120 }, r: 210, colour: 'mint' },
        { at: { x: 180, y: 330 }, r: 200, colour: 'cyan' },
      ]),
    }}
    isNarrated={false}
  />
);
