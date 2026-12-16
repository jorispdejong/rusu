import { cn } from '@rusu/ui/class-names';

import type { Route } from '@/figure/agent/route';
import { User } from '@/figure/drawings/user';
import { FigureText } from '@/figure/look/figure-text';
import { APPEAR, at } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { textWidth } from '@/figure/look/text-width';
import { Part } from '@/figure/player/part';
import {
  type Box,
  type LanePlace,
  TALL_WIDTH,
  WIDE_WIDTH,
  tallLane,
  wideLane,
} from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane-layout';

export type Speaker = 'user' | 'agent';

export type Saying = { by: Speaker; lines: string[]; step: number };

type Said = Saying & { box: Box };

export type Talk = { said: Said[]; user: Point; lane: LanePlace; width: number; height: number };

const TEXT_SIZE = 15;
const WIDTH_ROOM = 1.06;
const PAD_X = 16;
const LINE = 20;
const PAD_Y = 10;
const FIRST_LINE = 25;
const SAYING_GAP = 10;
const TOP = 18;
const LANE_GAP = 34;
const EDGE = 14;
const WIDE_LANE_HIGH = 108;
const TALL_LANE_HIGH = 126;
const ORBIT_DROP = 9;
const AGENT_INSET = 32;
const AGENT_DROP = 26;

export const bubbleSize = (lines: string[]): { width: number; height: number } => ({
  width: Math.max(...lines.map(line => textWidth(line, TEXT_SIZE))) * WIDTH_ROOM + PAD_X * 2,
  height: lines.length * LINE + PAD_Y * 2 - 2,
});

interface BubbleProps {
  box: Box;
  by: Speaker;
  lines: string[];
  delay?: number;
}

export const Bubble = ({ box, by, lines, delay = 0 }: BubbleProps) => (
  <g className={APPEAR} style={at(delay)}>
    <rect
      {...box}
      rx='19'
      strokeWidth='1.5'
      className={by === 'user' ? 'fill-ink stroke-ink' : 'fill-surface stroke-coral/60'}
    />
    {lines.map((line, index) => (
      <FigureText
        key={line}
        x={box.x + PAD_X}
        y={box.y + FIRST_LINE + index * LINE}
        className={cn(by === 'user' && 'fill-surface')}
      >
        {line}
      </FigureText>
    ))}
  </g>
);

const talkIn = (sayings: Saying[], isWide: boolean): Talk => {
  const width = isWide ? WIDE_WIDTH : TALL_WIDTH;
  const side = isWide ? 92 : 50;
  let y = TOP;
  const said = sayings.map(saying => {
    const lines = isWide ? [saying.lines.join(' ')] : saying.lines;
    const size = bubbleSize(lines);
    const box = { x: saying.by === 'user' ? side : width - side - size.width, y, ...size };
    y += size.height + SAYING_GAP;
    return { ...saying, lines, box };
  });
  const laneTop = y - SAYING_GAP + LANE_GAP;
  const laneHigh = isWide ? WIDE_LANE_HIGH : TALL_LANE_HIGH;
  const first = said.find(({ by }) => by === 'user');

  return {
    said,
    user: { x: side / 2 + (isWide ? 4 : 0), y: first ? first.box.y + first.box.height / 2 : TOP },
    lane: (isWide ? wideLane : tallLane)(0, laneHigh, laneTop),
    width,
    height: laneTop + laneHigh + EDGE,
  };
};

export const talksOf = (sayings: Saying[]): { wide: Talk; tall: Talk } => ({
  wide: talkIn(sayings, true),
  tall: talkIn(sayings, false),
});

export const Conversation = ({ talk }: { talk: Talk }) => (
  <>
    <User {...talk.user} steps={[1]} />
    {talk.said.map(({ box, by, lines, step }) => (
      <Part key={lines.join()} steps={[step]}>
        <Bubble box={box} by={by} lines={lines} delay={200} />
      </Part>
    ))}
  </>
);

export const besideSaying = (talk: Talk, index: number): Point => {
  const box = talk.said[index]?.box;
  const inset = talk.width === WIDE_WIDTH ? 48 : 26;
  return { x: talk.width - inset, y: box ? box.y + 10 : TOP };
};

export const onCard = ({ x, y, width }: Box): Point => ({ x: x + width - AGENT_INSET, y: y + AGENT_DROP });

export const walkThrough = (from: Point, stops: Point[]): Route => ({
  from,
  legs: stops.map(to => ({ to, orbit: { x: to.x, y: to.y + ORBIT_DROP }, tag: 'left' as const })),
});
