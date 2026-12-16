import { FULL_TURN } from '#mark/geometry.ts';
import type { Formation } from '#not-found/formations.ts';
import { type Stage, formationScale } from '#not-found/stage.ts';
import type { Point } from '#scene/scene.ts';

const PULL = 34;
const DRAG = 7.5;
const WANDER_PULL = 5;
const WANDER_DRAG = 2.2;
const LOOSE_SECONDS = 1.1;
const BLAST_SPEED = 1500;
const BLAST_REACH = 420;
const SHY_REACH = 120;
const SHY_PUSH = 5200;
const RIPPLE = 0.018;
const SPAWN_SHARE = 0.75;

export interface Agent {
  x: number;
  y: number;
  speedX: number;
  speedY: number;
  looseness: number;
  phase: number;
}

export interface SwarmMoment {
  stage: Stage;
  formation: Formation;
  seconds: number;
  delta: number;
  isWandering: boolean;
  pointer: Point | null;
}

const recruit = ({ width, height, centre }: Stage): Agent => {
  const direction = Math.random() * FULL_TURN;
  const reach = Math.max(width, height) * (SPAWN_SHARE + Math.random() * SPAWN_SHARE);

  return {
    x: centre.x + Math.cos(direction) * reach,
    y: centre.y + Math.sin(direction) * reach,
    speedX: 0,
    speedY: 0,
    looseness: 0,
    phase: Math.random(),
  };
};

export const resized = (agents: Agent[], count: number, stage: Stage): Agent[] =>
  agents.length >= count
    ? agents.slice(0, count)
    : [...agents, ...Array.from({ length: count - agents.length }, () => recruit(stage))];

const placeOf = (index: number, { stage, formation, seconds }: SwarmMoment): Point => {
  const point = formation.points[index]!;
  const scale = formationScale(stage, formation.width);
  const reach = Math.hypot(point.x, point.y);
  const swell = 1 + Math.sin(reach * 5 - seconds * 3.2) * RIPPLE;

  return { x: stage.centre.x + point.x * scale * swell, y: stage.centre.y + point.y * scale * swell };
};

const wanderOf = (agent: Agent, index: number, { stage, seconds }: SwarmMoment): Point => {
  const pace = 0.35 + agent.phase * 0.5;
  const direction = agent.phase * FULL_TURN + seconds * pace * (index % 2 ? 1 : -1);
  const reach = 0.25 + 0.3 * agent.phase + 0.16 * Math.sin(seconds * 1.7 + index);

  return {
    x: stage.centre.x + Math.cos(direction) * stage.width * reach,
    y: stage.centre.y + Math.sin(direction * 2 + index) * stage.height * reach * 0.6,
  };
};

const scare = (agent: Agent, pointer: Point, delta: number): void => {
  const awayX = agent.x - pointer.x;
  const awayY = agent.y - pointer.y;
  const gap = Math.hypot(awayX, awayY) || 1;
  if (gap > SHY_REACH) return;
  const push = (1 - gap / SHY_REACH) * SHY_PUSH * delta;
  agent.speedX += (awayX / gap) * push;
  agent.speedY += (awayY / gap) * push;
};

export const moveSwarm = (agents: Agent[], moment: SwarmMoment): void => {
  const { isWandering, pointer, delta } = moment;

  agents.forEach((agent, index) => {
    const goal = isWandering ? wanderOf(agent, index, moment) : placeOf(index, moment);
    const hold = (1 - agent.looseness) ** 2;
    const pull = (isWandering ? WANDER_PULL : PULL * (0.55 + agent.phase * 0.9)) * hold;
    const drag = isWandering ? WANDER_DRAG : DRAG * (0.25 + 0.75 * hold);

    agent.speedX += ((goal.x - agent.x) * pull - agent.speedX * drag) * delta;
    agent.speedY += ((goal.y - agent.y) * pull - agent.speedY * drag) * delta;
    if (pointer) scare(agent, pointer, delta);
    agent.x += agent.speedX * delta;
    agent.y += agent.speedY * delta;
    agent.looseness = Math.max(0, agent.looseness - delta / LOOSE_SECONDS);
  });
};

export const settleSwarm = (agents: Agent[], moment: SwarmMoment): void => {
  agents.forEach((agent, index) => Object.assign(agent, placeOf(index, moment), { speedX: 0, speedY: 0 }));
};

export const blastSwarm = (agents: Agent[], at: Point, isEverywhere: boolean): void => {
  for (const agent of agents) {
    const awayX = agent.x - at.x;
    const awayY = agent.y - at.y;
    const gap = Math.hypot(awayX, awayY) || 1;
    const force = isEverywhere ? 1 : Math.max(0, 1 - gap / BLAST_REACH);
    if (force === 0) continue;
    const speed = BLAST_SPEED * force * (0.5 + Math.random());
    agent.speedX += (awayX / gap) * speed;
    agent.speedY += (awayY / gap) * speed;
    agent.looseness = Math.max(agent.looseness, force);
  }
};
