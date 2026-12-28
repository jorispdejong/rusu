import type { Point } from '@/figure/look/point';
import type { FigurePlay } from '@/figure/player/player-context';

import { TRAIL_LENGTH } from './actor-paint';
import type { Arrival } from './arrival-count';
import { ABSENT, type Route, stopPoint } from './route';
import { type Move, type Walker, easeInOut, freshMovesTo, movesBetween, restMovesAfter, travelMs } from './route-walk';

const FADE_MS = 320;
const DWELL_MS = 1500;
const LAP_PAUSE_MS = 1100;
const ORBIT_UNITS_PER_MS = 0.075;
const BLEND_SHARE = 0.3;
const BOB_REACH = 2.5;
const BOB_PER_MS = 0.0022;

type Walk = {
  kind: Move['kind'];
  path: SVGPathElement | null;
  isReverse: boolean;
  startedAt: number;
  ms: number;
  from: Point;
  endStop: number;
};

export type ActorState = {
  at: number;
  position: Point;
  alpha: number;
  queue: Move[];
  walk: Walk | null;
  idleSince: number;
  orbitLength: number;
  lap: number;
  trail: Point[];
  rippleAt: number;
  ripplePoint: Point;
  seenPlay: string;
  seenStory: number;
  isShown: boolean;
  checkedAt: number;
  settledRequest: number;
};

export type ActorPaths = {
  legs: Array<SVGPathElement | null>;
  orbits: Array<SVGPathElement | null>;
  exit: SVGPathElement | null;
};

export type ActorWalk = {
  id: string;
  route: Route;
  walker: Walker;
  play: FigurePlay;
  paths: ActorPaths;
  arrive: (arrival: Arrival) => void;
};

export const startState = (route: Route, { stepStops, standing }: Walker): ActorState => {
  const isStepped = stepStops !== undefined;
  const home = stopPoint(route, standing);
  return {
    at: isStepped ? ABSENT : standing,
    position: isStepped ? route.from : home,
    alpha: isStepped || standing === ABSENT ? 0 : 1,
    queue: [],
    walk: null,
    idleSince: 0,
    orbitLength: 0,
    lap: 0,
    trail: [],
    rippleAt: -Infinity,
    ripplePoint: home,
    seenPlay: '',
    seenStory: 0,
    isShown: true,
    checkedAt: -Infinity,
    settledRequest: -1,
  };
};

const lerp = (from: Point, to: Point, share: number): Point => ({
  x: from.x + (to.x - from.x) * share,
  y: from.y + (to.y - from.y) * share,
});

export const targetOf = (play: FigurePlay, { stepStops, standing }: Walker): number | null => {
  if (play.phase === 'waiting' || !stepStops || play.target === null) return null;
  return stepStops[play.target - 1] ?? standing;
};

const pointOn = (path: SVGPathElement | null, share: number, isReverse: boolean): Point | null => {
  if (!path) return null;
  const length = path.getTotalLength();
  const point = path.getPointAtLength(length * (isReverse ? 1 - share : share));
  return { x: point.x, y: point.y };
};

const begin = (state: ActorState, { route, paths }: ActorWalk, move: Move, now: number) => {
  const endStop =
    move.kind === 'leg' ? (move.isReverse ? move.leg - 1 : move.leg) : move.kind === 'enter' ? ABSENT : state.at;
  const path = move.kind === 'leg' ? (paths.legs[move.leg] ?? null) : move.kind === 'exit' ? paths.exit : null;
  const length = path?.getTotalLength() ?? 0;
  const ms = move.kind === 'leg' || move.kind === 'exit' ? travelMs(length) : FADE_MS;
  if (move.kind === 'enter') {
    state.position = route.from;
    state.trail = [];
  }
  state.walk = {
    kind: move.kind,
    path,
    isReverse: move.kind === 'leg' && move.isReverse,
    startedAt: now,
    ms,
    from: state.position,
    endStop,
  };
};

const land = (state: ActorState, { id, play, arrive }: ActorWalk, walk: Walk, now: number) => {
  state.walk = null;
  state.idleSince = now;
  state.orbitLength = 0;
  if (walk.kind === 'vanish') {
    state.at = ABSENT;
    state.alpha = 0;
    state.trail = [];
    return;
  }
  if (walk.kind === 'enter') {
    state.at = ABSENT;
    state.alpha = 1;
    return;
  }
  if (walk.kind === 'exit') return;
  state.at = walk.endStop;
  state.rippleAt = now;
  state.ripplePoint = state.position;
  if (state.isShown) arrive({ actor: id, stop: walk.endStop, story: play.story });
};

const replan = (state: ActorState, { walker, play }: ActorWalk, now: number) => {
  const { stepStops, standing, rest } = walker;
  const key = `${play.phase}|${play.target}|${play.story}`;
  if (key === state.seenPlay) return;
  state.seenPlay = key;
  const isFresh = play.story !== state.seenStory && play.phase !== 'rest';
  state.seenStory = play.story;
  if (isFresh) {
    state.lap = 0;
    if (state.walk && stepStops) {
      state.at = state.walk.kind === 'leg' ? state.walk.endStop : state.at;
      state.walk = null;
    }
  }
  const target = targetOf(play, walker);
  const from = state.walk ? state.walk.endStop : state.at;
  if (target === null) {
    state.queue = rest === 'stay' && play.phase !== 'waiting' ? movesBetween(from, standing) : [];
    state.idleSince = now;
    return;
  }
  state.queue = isFresh && stepStops ? freshMovesTo(target) : movesBetween(from, target);
};

const restOn = (state: ActorState, { route, walker, play }: ActorWalk, now: number) => {
  const { stepStops, lastStop, rest } = walker;
  const isResting = play.phase === 'rest' || (play.phase !== 'waiting' && !stepStops);
  if (!isResting || rest !== 'walk' || state.walk || state.queue.length > 0) return;
  const pause = state.at === ABSENT ? LAP_PAUSE_MS : DWELL_MS;
  if (now - state.idleSince < pause) return;
  if (state.at === ABSENT) state.lap += 1;
  state.queue = restMovesAfter(state.at, lastStop, route.exit !== undefined);
};

export const advance = (state: ActorState, actor: ActorWalk, now: number, delta: number) => {
  replan(state, actor, now);
  restOn(state, actor, now);
  if (!state.walk) {
    const next = state.queue.shift();
    if (next) begin(state, actor, next, now);
  }
  const walk = state.walk;
  if (walk) {
    const share = Math.min(1, (now - walk.startedAt) / walk.ms);
    if (walk.kind === 'vanish') state.alpha = Math.min(state.alpha, 1 - share);
    else if (walk.kind === 'enter') state.alpha = share;
    else {
      const eased = easeInOut(share);
      const onPath = pointOn(walk.path, eased, walk.isReverse) ?? state.position;
      state.position = lerp(walk.from, onPath, Math.min(1, share / BLEND_SHARE));
      state.alpha = 1;
    }
    if (share >= 1) land(state, actor, walk, now);
  } else if (state.at !== ABSENT) {
    const orbit = actor.paths.orbits[state.at] ?? null;
    if (orbit) {
      state.orbitLength += delta * ORBIT_UNITS_PER_MS;
      const total = orbit.getTotalLength();
      const point = orbit.getPointAtLength(state.orbitLength % total);
      state.position = lerp(state.position, { x: point.x, y: point.y }, 0.25);
    } else {
      const resting = stopPoint(actor.route, state.at);
      state.position = {
        x: resting.x,
        y: resting.y + Math.sin((now - state.idleSince) * BOB_PER_MS) * BOB_REACH,
      };
    }
  }
  state.trail = [...state.trail, state.position].slice(-TRAIL_LENGTH - 1);
};
