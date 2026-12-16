import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { Arc, Dots, Lane, OpenDot } from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane';
import {
  type Box,
  type LanePlace,
  TALL_WIDTH,
  type Track,
  WIDE_WIDTH,
  spotOn,
} from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane-layout';
import { NowLine } from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/now-line';

import { CARD_INSET, Card, Chip } from './card';

const LABEL =
  'Three building blocks make all six ways to know when. On dates holds something that happens once, such as the dentist, and a list that somebody sends, such as the bins. By a pattern holds the calendar, such as the rent, and a number of times, such as the gym. After something holds the time since last time, such as a haircut, and something that happens, such as dry plants. Blocks combine. A car is serviced 12 months or 15,000 km after the last time, whichever comes first.';

const SUMMARY = 'on dates, by a pattern and after something make all six ways';

const STEPS: FigureStep[] = [
  { text: 'on dates: once, or when somebody says so' },
  { text: 'by a pattern: by the calendar, or a number of times' },
  { text: 'after something: since last time, or when something happens' },
  { text: 'two blocks together: whichever comes first' },
];

type Block = {
  name: string;
  shares: number[];
  hasArcs?: boolean;
  ways: { name: string; note: string }[];
};

const BLOCKS: Block[] = [
  {
    name: 'On dates',
    shares: [0.12, 0.3, 0.78],
    ways: [
      { name: 'Once', note: 'the dentist, 14 March' },
      { name: 'When somebody says so', note: 'the bins, from a list' },
    ],
  },
  {
    name: 'By a pattern',
    shares: [0.08, 0.29, 0.5, 0.71, 0.92],
    ways: [
      { name: 'By the calendar', note: 'the rent, each 1st' },
      { name: 'A number of times', note: 'the gym, 3 times each week' },
    ],
  },
  {
    name: 'After something',
    shares: [0.08, 0.42, 0.84],
    hasArcs: true,
    ways: [
      { name: 'Since last time', note: 'a haircut, after the last' },
      { name: 'When something happens', note: 'the plants, after a dry day' },
    ],
  },
];

const BOTH_STEP = 4;
const SERVICED = 0.06;
const DRIVEN = 0.62;
const YEAR = 0.88;

const CHIP_HIGH = 56;
const CHIP_GAP = 8;
const CHIPS_DROP = 102;
const TRACK_DROP = 76;

interface BlockCardProps {
  block: Block;
  box: Box;
  step: number;
}

const BlockCard = ({ block, box, step }: BlockCardProps) => {
  const inner = { x: box.x + CARD_INSET, width: box.width - CARD_INSET * 2 };
  const track: Track = { ...inner, y: box.y + TRACK_DROP };

  return (
    <Card box={box} name={block.name} steps={[step]}>
      <line
        x1={track.x}
        x2={track.x + track.width}
        y1={track.y}
        y2={track.y}
        strokeWidth='2'
        strokeLinecap='round'
        className='stroke-ink/18'
      />
      {block.hasArcs &&
        block.shares
          .slice(1)
          .map((share, index) => (
            <Arc key={share} track={track} span={{ from: block.shares[index] ?? 0, to: share }} delay={300} />
          ))}
      <Dots track={track} shares={block.shares} delay={300} />
      {block.ways.map((way, index) => (
        <Chip
          key={way.name}
          box={{ ...inner, y: box.y + CHIPS_DROP + index * (CHIP_HIGH + CHIP_GAP), height: CHIP_HIGH }}
          {...way}
          delay={700 + index * 300}
        />
      ))}
    </Card>
  );
};

const drawingOf = (boxes: Box[], both: LanePlace, pools: PoolSpot[]) => (
  <>
    <Pools pools={pools} />
    {BLOCKS.map((block, index) => {
      const box = boxes[index];
      return box && <BlockCard key={block.name} block={block} box={box} step={index + 1} />;
    })}
    <Lane place={both} name='Whichever comes first' example='service the car' steps={[BOTH_STEP]}>
      <Dots track={both.track} shares={[SERVICED, DRIVEN]} labels={['serviced', '15,000 km']} />
      <Arc track={both.track} span={{ from: SERVICED, to: DRIVEN }} delay={600} />
      <OpenDot {...spotOn(both.track, YEAR)} label='12 months' delay={900} />
    </Lane>
    <NowLine
      track={both.track}
      top={both.card.y + 6}
      bottom={both.card.y + both.card.height + 6}
      stepCount={STEPS.length}
      reached={[{ track: both.track, shares: [SERVICED, DRIVEN] }]}
    />
  </>
);

const BLOCK_HIGH = CHIPS_DROP + CHIP_HIGH * 2 + CHIP_GAP + CARD_INSET;
const WIDE_BLOCK = 296;
const GAP = 10;
const EDGE = 16;
const WIDE_BOTH_Y = EDGE + BLOCK_HIGH + 22;
const WIDE_BOTH_HIGH = 92;
const TALL_BOTH_Y = EDGE + 3 * (BLOCK_HIGH + GAP) + 12;
const TALL_BOTH_HIGH = 132;

const wideBoth: LanePlace = {
  card: { x: EDGE, y: WIDE_BOTH_Y, width: WIDE_WIDTH - EDGE * 2, height: WIDE_BOTH_HIGH },
  name: { x: 40, y: WIDE_BOTH_Y + 42 },
  example: { x: 40, y: WIDE_BOTH_Y + 63 },
  track: { x: 320, y: WIDE_BOTH_Y + 48, width: 570 },
};

const tallBoth: LanePlace = {
  card: { x: 6, y: TALL_BOTH_Y, width: TALL_WIDTH - 12, height: TALL_BOTH_HIGH },
  name: { x: 24, y: TALL_BOTH_Y + 30 },
  example: { x: 24, y: TALL_BOTH_Y + 50 },
  track: { x: 36, y: TALL_BOTH_Y + 92, width: 288 },
};

export const ThreeBlocks = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: WIDE_BOTH_Y + WIDE_BOTH_HIGH + EDGE,
      drawing: drawingOf(
        BLOCKS.map((_, index) => ({
          x: EDGE + index * (WIDE_BLOCK + GAP),
          y: EDGE,
          width: WIDE_BLOCK,
          height: BLOCK_HIGH,
        })),
        wideBoth,
        [
          { at: { x: 470, y: 140 }, r: 270, colour: 'mint' },
          { at: { x: 160, y: 260 }, r: 220, colour: 'cyan' },
        ],
      ),
    }}
    tall={{
      width: TALL_WIDTH,
      height: TALL_BOTH_Y + TALL_BOTH_HIGH + EDGE,
      drawing: drawingOf(
        BLOCKS.map((_, index) => ({
          x: 6,
          y: EDGE + index * (BLOCK_HIGH + GAP),
          width: TALL_WIDTH - 12,
          height: BLOCK_HIGH,
        })),
        tallBoth,
        [
          { at: { x: 180, y: 350 }, r: 220, colour: 'mint' },
          { at: { x: 180, y: 90 }, r: 190, colour: 'cyan' },
        ],
      ),
    }}
    isNarrated={false}
  />
);
