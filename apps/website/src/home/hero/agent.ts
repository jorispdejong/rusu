import { CORAL, type ThemeColours, paint } from '@rusu/ui/mark/colour';
import { FULL_TURN } from '@rusu/ui/mark/geometry';
import { type Point, clamp, smooth } from '@rusu/ui/scene/scene';

import type { Pose } from '@/home/hero/pose';

const ARRIVE_SECONDS = 1.5;
const WORK_SECONDS = 4.6;
const LEAVE_SECONDS = 1.5;
const VISIT_SECONDS = ARRIVE_SECONDS + WORK_SECONDS + LEAVE_SECONDS;
const FADE_SECONDS = 0.5;
const ORBIT_SWEEP = FULL_TURN * 1.2;
const TRAIL_LENGTH = 30;
const NAME_LENGTH = 3;
const NAME_SYMBOLS = '0123456789abcdef';

export interface Agent {
  name: string;
  lobe: number;
  born: number;
  entry: number;
  exit: number;
  orbitStart: number;
  trail: Point[];
  hasArrived: boolean;
  hasTakenStep: boolean;
  hasLeft: boolean;
}

export type Visit =
  | { phase: 'arriving'; place: Point }
  | { phase: 'working'; place: Point; workShare: number }
  | { phase: 'leaving'; place: Point; leftFrom: Point };

const randomName = (): string =>
  Array.from({ length: NAME_LENGTH }, () => NAME_SYMBOLS[Math.floor(Math.random() * NAME_SYMBOLS.length)]).join('');

export const createAgent = (seconds: number, lobes: number): Agent => {
  const entry = Math.random() * FULL_TURN;

  return {
    name: randomName(),
    lobe: Math.floor(Math.random() * lobes),
    born: seconds,
    entry,
    exit: entry + FULL_TURN * (0.3 + Math.random() * 0.4),
    orbitStart: Math.random() * FULL_TURN,
    trail: [],
    hasArrived: false,
    hasTakenStep: false,
    hasLeft: false,
  };
};

export const isVisiting = (agent: Agent, seconds: number): boolean => seconds - agent.born < VISIT_SECONDS;

const curve = (from: Point, bend: Point, to: Point, share: number): Point => ({
  x: (1 - share) ** 2 * from.x + 2 * (1 - share) * share * bend.x + share ** 2 * to.x,
  y: (1 - share) ** 2 * from.y + 2 * (1 - share) * share * bend.y + share ** 2 * to.y,
});

const bendBetween = (far: Point, near: Point, centre: Point): Point => ({
  x: (far.x + centre.x) / 2,
  y: near.y + (far.y - centre.y) * 0.1,
});

export const visitOf = (agent: Agent, pose: Pose, seconds: number): Visit => {
  const age = seconds - agent.born;

  if (age < ARRIVE_SECONDS) {
    const start = pose.edge(agent.entry);
    const dock = pose.orbit(agent.lobe, agent.orbitStart);
    const share = 1 - (1 - age / ARRIVE_SECONDS) ** 3;

    return { phase: 'arriving', place: curve(start, bendBetween(start, dock, pose.centre), dock, share) };
  }
  if (age < ARRIVE_SECONDS + WORK_SECONDS) {
    const workShare = (age - ARRIVE_SECONDS) / WORK_SECONDS;
    const place = pose.orbit(agent.lobe, agent.orbitStart + ORBIT_SWEEP * smooth(workShare));

    return { phase: 'working', place, workShare };
  }
  const leftFrom = pose.orbit(agent.lobe, agent.orbitStart + ORBIT_SWEEP);
  const end = pose.edge(agent.exit);
  const share = clamp((age - ARRIVE_SECONDS - WORK_SECONDS) / LEAVE_SECONDS) ** 2.4;

  return { phase: 'leaving', place: curve(leftFrom, bendBetween(end, leftFrom, pose.centre), end, share), leftFrom };
};

export const moveTo = (agent: Agent, place: Point): void => {
  agent.trail.push(place);
  if (agent.trail.length > TRAIL_LENGTH) agent.trail.shift();
};

const opacityOf = (agent: Agent, seconds: number, seedShare: number): number => {
  const age = seconds - agent.born;

  return clamp(age / FADE_SECONDS) * clamp((VISIT_SECONDS - age) / FADE_SECONDS) * (1 - seedShare);
};

export const paintTrail = (
  context: CanvasRenderingContext2D,
  agent: Agent,
  seconds: number,
  seedShare: number,
): void => {
  const opacity = opacityOf(agent, seconds, seedShare);
  context.lineCap = 'round';
  agent.trail.forEach((point, index) => {
    const previous = agent.trail[index - 1];
    if (!previous) return;
    const strength = index / agent.trail.length;
    context.beginPath();
    context.moveTo(previous.x, previous.y);
    context.lineTo(point.x, point.y);
    context.strokeStyle = paint(CORAL, strength * 0.7 * opacity);
    context.lineWidth = 1 + strength * 2.2;
    context.stroke();
  });
};

export const paintHead = (
  context: CanvasRenderingContext2D,
  agent: Agent,
  theme: ThemeColours,
  seconds: number,
  seedShare: number,
): void => {
  const head = agent.trail.at(-1);
  if (!head) return;
  const opacity = opacityOf(agent, seconds, seedShare);
  context.beginPath();
  context.arc(head.x, head.y, 12, 0, FULL_TURN);
  context.fillStyle = paint(theme.surface, 0.85 * opacity);
  context.fill();
  context.beginPath();
  context.arc(head.x, head.y, 5.5, 0, FULL_TURN);
  context.fillStyle = paint(CORAL, opacity);
  context.fill();
};
