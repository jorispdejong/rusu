import { User } from '@/figure/drawings/user';
import type { Box, Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { Bubble, type Speaker, bubbleSize } from '@/visual/pages/ideas/orchestration/the-surface/bubble';
import {
  type LanePlace,
  tallLane,
  wideLane,
} from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane-layout';
import { TALL_WIDTH, WIDE_WIDTH } from '@/visual/pages/ideas/orchestration/the-surface/canvas-width';

export type Saying = { by: Speaker; lines: string[]; step: number };

type Said = Saying & { box: Box };

export type Talk = { said: Said[]; user: Point; lane: LanePlace; width: number; height: number };

const SAYING_GAP = 10;
const TOP = 18;
const LANE_GAP = 34;
const EDGE = 14;
const WIDE_LANE_HIGH = 108;
const TALL_LANE_HIGH = 126;
const AGENT_INSET = 32;
const AGENT_DROP = 26;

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
