import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { PopCheck } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { Flip, Mark } from '@/figure/flip';
import { FADE, at } from '@/figure/motion';
import { OUTSIDE_DASH } from '@/figure/owner';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { ABSENT, type Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';
import { Added } from '@/visual/pages/how-rusu-works/added';
import type { Box } from '@/visual/pages/how-rusu-works/parts';

const LABEL =
  'A box, not a path. On the left a manual for refunds is written as steps: open the refund, refund the card, send the email. The agent e41b follows them one by one. Then it meets a case the writer did not foresee, a partial refund, and the path ends there. On the right the same manual describes a world. Its rules are the walls of a box: never more than paid, store credit only, tested with the test card. The agent 3c9e moves freely inside the walls. It meets the same partial refund, reasons from the walls, and handles it.';

const SUMMARY = 'a manual describes a world whose rules are walls, so an agent can handle what nobody foresaw';

const STEPS: FigureStep[] = [
  { text: 'a manual for refunds, written as steps' },
  { agent: 'e41b', text: 'follows the steps one by one' },
  { agent: 'e41b', text: 'meets a case nobody foresaw, and the path ends' },
  { text: 'the same manual as a world: its rules are the walls' },
  { agent: '3c9e', text: 'moves freely inside the walls' },
  { agent: '3c9e', text: 'meets the same case, and reasons from the walls' },
];

const PATH_STEP = 1;
const FOLLOW_STEP = 2;
const UNFORESEEN_STEP = 3;
const WORLD_STEP = 4;
const FREE_STEP = 5;
const SAME_CASE_STEP = 6;

const FOLLOWER = 'follower';
const ROAMER = 'roamer';
const AT_LAST_STONE = 2;
const ROAMING = 0;
const AT_CASE = 1;
const CIRCLING = 2;

const stopsOf = (stops: Record<number, number>): number[] => STEPS.map((_, index) => stops[index + 1] ?? ABSENT);

const FOLLOWER_STOPS = stopsOf({
  [FOLLOW_STEP]: AT_LAST_STONE,
  [UNFORESEEN_STEP]: AT_LAST_STONE,
  [WORLD_STEP]: AT_LAST_STONE,
  [FREE_STEP]: AT_LAST_STONE,
  [SAME_CASE_STEP]: AT_LAST_STONE,
});

const ROAMER_STOPS = stopsOf({ [FREE_STEP]: ROAMING, [SAME_CASE_STEP]: AT_CASE });

const STEP_NAMES = ['open the refund', 'refund the card', 'send the email'];

const CASE = 'a partial refund';

type Wall = { at: Point; text: string };

const WALL_TEXTS = ['never more than paid', 'store credit only', 'tested with the test card'];

const STONE_RADIUS = 19;
const LABEL_DROP = 44;
const PILL_HEIGHT = 26;
const PILL_ROOM = 26;
const PILL_CHAR = 7.1;
const CASE_HEIGHT = 30;
const CASE_WIDTH = 140;
const HELD_AFTER = 1100;

const pillWidth = (text: string): number => Math.round(text.length * PILL_CHAR + PILL_ROOM);

type Layout = {
  width: number;
  height: number;
  stones: Point[];
  stuck: Point;
  pathCase: Point;
  box: Box;
  walls: Wall[];
  worldCase: Point;
  follower: Route;
  roamer: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const wallsAt = (points: Point[]): Wall[] =>
  points.map((point, index) => ({ at: point, text: WALL_TEXTS[index] ?? '' }));

const WIDE: Layout = {
  width: 940,
  height: 340,
  stones: [
    { x: 66, y: 172 },
    { x: 186, y: 172 },
    { x: 306, y: 172 },
  ],
  stuck: { x: 346, y: 172 },
  pathCase: { x: 364, y: 157 },
  box: { x: 524, y: 48, width: 396, height: 254 },
  walls: wallsAt([
    { x: 548, y: 48 },
    { x: 736, y: 48 },
    { x: 548, y: 302 },
  ]),
  worldCase: { x: 752, y: 166 },
  follower: {
    from: { x: -40, y: 260 },
    legs: [
      { to: { x: 66, y: 130 }, via: { x: 20, y: 160 }, tag: 'above' },
      { to: { x: 186, y: 130 }, tag: 'above' },
      { to: { x: 306, y: 130 }, tag: 'above' },
    ],
  },
  roamer: {
    from: { x: 640, y: 250 },
    legs: [
      { to: { x: 620, y: 120 }, tag: 'above' },
      { to: { x: 726, y: 181 }, via: { x: 680, y: 120 }, tag: 'above' },
      { to: { x: 640, y: 130 }, via: { x: 660, y: 250 }, orbit: { x: 640, y: 192 }, tag: 'above' },
    ],
  },
  pools: [
    { at: { x: 200, y: 180 }, r: 190, colour: 'cyan' },
    { at: { x: 720, y: 180 }, r: 260, colour: 'mint' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 612,
  stones: [
    { x: 60, y: 96 },
    { x: 180, y: 96 },
    { x: 300, y: 96 },
  ],
  stuck: { x: 196, y: 186 },
  pathCase: { x: 212, y: 171 },
  box: { x: 14, y: 252, width: 332, height: 330 },
  walls: wallsAt([
    { x: 28, y: 252 },
    { x: 196, y: 252 },
    { x: 28, y: 582 },
  ]),
  worldCase: { x: 190, y: 446 },
  follower: {
    from: { x: -40, y: 160 },
    legs: [
      { to: { x: 60, y: 54 }, via: { x: 10, y: 90 }, tag: 'right' },
      { to: { x: 180, y: 54 }, tag: 'right' },
      { to: { x: 300, y: 54 }, tag: 'left' },
    ],
  },
  roamer: {
    from: { x: 120, y: 520 },
    legs: [
      { to: { x: 110, y: 340 }, tag: 'right' },
      { to: { x: 166, y: 461 }, via: { x: 120, y: 420 }, tag: 'left' },
      { to: { x: 110, y: 360 }, via: { x: 60, y: 460 }, orbit: { x: 110, y: 420 }, tag: 'right' },
    ],
  },
  pools: [
    { at: { x: 180, y: 120 }, r: 170, colour: 'cyan' },
    { at: { x: 180, y: 420 }, r: 220, colour: 'mint' },
  ],
};

interface StonesProps {
  stones: Point[];
}

const Stones = ({ stones }: StonesProps) => {
  const first = stones[0];
  const last = stones.at(-1);

  return (
    <Part steps={[PATH_STEP]}>
      {first && last && (
        <line
          x1={first.x}
          x2={last.x}
          y1={first.y}
          y2={last.y}
          strokeWidth='2'
          strokeLinecap='round'
          strokeDasharray='2 7'
          className={`stroke-ink/30 ${FADE}`}
          style={at(100)}
        />
      )}
      {stones.map((stone, index) => (
        <g key={index} className={FADE} style={at(200 + index * 200)}>
          <circle cx={stone.x} cy={stone.y} r={STONE_RADIUS} className='fill-surface stroke-cyan' strokeWidth='2' />
          <text
            x={stone.x}
            y={stone.y + 5}
            textAnchor='middle'
            className='fill-ink font-display text-[15px] font-semibold'
          >
            {index + 1}
          </text>
          <FigureText x={stone.x} y={stone.y + LABEL_DROP} kind='note' anchor='middle'>
            {STEP_NAMES[index]}
          </FigureText>
        </g>
      ))}
    </Part>
  );
};

interface CaseCardProps {
  at: Point;
  isHeld?: boolean;
}

const CaseCard = ({ at: corner, isHeld = false }: CaseCardProps) => (
  <g>
    <rect
      x={corner.x}
      y={corner.y}
      width={CASE_WIDTH}
      height={CASE_HEIGHT}
      rx={CASE_HEIGHT / 2}
      strokeWidth='1.5'
      strokeDasharray={isHeld ? undefined : OUTSIDE_DASH}
      className={isHeld ? 'fill-surface stroke-cyan/60' : 'fill-surface/80 stroke-coral'}
    />
    <text
      x={corner.x + CASE_WIDTH / 2}
      y={corner.y + 20}
      textAnchor='middle'
      className={
        isHeld ? 'fill-ink font-text text-[14px] font-semibold' : 'fill-coral font-text text-[14px] font-semibold'
      }
    >
      {CASE}
    </text>
  </g>
);

interface WorldProps {
  box: Box;
  walls: Wall[];
}

const World = ({ box, walls }: WorldProps) => (
  <Added step={WORLD_STEP} box={box} corner={26}>
    <Part steps={[WORLD_STEP]}>
      <g className={FADE} style={at(100)}>
        <rect {...box} rx='26' className='fill-cyan/[0.06] stroke-cyan' strokeWidth='3' />
      </g>
      {walls.map((wall, index) => {
        const width = pillWidth(wall.text);
        return (
          <g key={wall.text} className={FADE} style={at(400 + index * 200)}>
            <rect
              x={wall.at.x}
              y={wall.at.y - PILL_HEIGHT / 2}
              width={width}
              height={PILL_HEIGHT}
              rx={PILL_HEIGHT / 2}
              strokeWidth='1.5'
              className='fill-surface stroke-cyan'
            />
            <text
              x={wall.at.x + width / 2}
              y={wall.at.y + 5}
              textAnchor='middle'
              className='fill-ink font-text text-[13.5px] font-semibold'
            >
              {wall.text}
            </text>
          </g>
        );
      })}
    </Part>
  </Added>
);

const drawingOf = (layout: Layout) => {
  const heldCheck = { x: layout.worldCase.x + CASE_WIDTH, y: layout.worldCase.y + 2 };

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <Stones stones={layout.stones} />
      <Part steps={[UNFORESEEN_STEP]}>
        <Added
          step={UNFORESEEN_STEP}
          box={{ ...layout.pathCase, width: CASE_WIDTH, height: CASE_HEIGHT }}
          corner={CASE_HEIGHT / 2}
        >
          <CaseCard at={layout.pathCase} />
        </Added>
        <g className={FADE} style={at(500)}>
          <Mark {...layout.stuck} kind='stale' />
        </g>
      </Part>
      <World box={layout.box} walls={layout.walls} />
      <Part steps={[SAME_CASE_STEP]}>
        <OnArrival actor={ROAMER} stop={AT_CASE} still={<CaseCard at={layout.worldCase} isHeld />}>
          <Flip
            from={<CaseCard at={layout.worldCase} />}
            to={<CaseCard at={layout.worldCase} isHeld />}
            delay={HELD_AFTER}
          />
          <PopCheck {...heldCheck} delay={HELD_AFTER + 400} />
        </OnArrival>
      </Part>
      <Actor
        id={FOLLOWER}
        route={layout.follower}
        stepStops={FOLLOWER_STOPS}
        rest='stay'
        restStop={AT_LAST_STONE}
        names={['e41b']}
      />
      <Actor
        id={ROAMER}
        route={layout.roamer}
        stepStops={ROAMER_STOPS}
        rest='stay'
        restStop={CIRCLING}
        names={['3c9e']}
      />
    </>
  );
};

export const ABoxNotAPath = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
