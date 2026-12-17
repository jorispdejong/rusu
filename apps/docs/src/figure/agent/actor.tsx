'use client';

import { useContext, useEffect, useId, useLayoutEffect, useRef } from 'react';

import { cn } from '@rusu/ui/class-names';

import { edgeFade } from '@/figure/frame/canvas-edge';
import { InCanvas } from '@/figure/frame/in-canvas';
import { FADE, at } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import {
  ArriveContext,
  CanvasContext,
  type FigurePlay,
  PlayContext,
  SettlingContext,
  StandContext,
} from '@/figure/player/player-context';

import { AGENT_SIZES, AgentBody, type AgentSize } from './agent-body';
import { type TagSide, tagPlace } from './name-tag';
import { ABSENT, type Route, exitPath, legPaths, orbitPath, stopPoint } from './route';
import {
  type Move,
  easeInOut,
  freshMovesTo,
  movesBetween,
  restMovesAfter,
  standingArrivals,
  travelMs,
} from './route-walk';

const TRAIL_LENGTH = 28;
const FADE_MS = 320;
const DWELL_MS = 1500;
const LAP_PAUSE_MS = 1100;
const ORBIT_UNITS_PER_MS = 0.075;
const BLEND_SHARE = 0.3;
const RIPPLE_MS = 950;
const RIPPLE_REACH = 30;
const BOB_REACH = 2.5;
const BOB_PER_MS = 0.0022;
const VISIBILITY_CHECK_MS = 400;

type Walk = {
  kind: Move['kind'];
  path: SVGPathElement | null;
  isReverse: boolean;
  startedAt: number;
  ms: number;
  from: Point;
  endStop: number;
};

interface ActorProps {
  id: string;
  route: Route;
  stepStops?: number[];
  restStop?: number;
  rest?: 'walk' | 'stay';
  names?: string[];
  size?: AgentSize;
  tether?: Point;
  tag?: TagSide;
  delay?: number;
}

const ENTRANCE_MS = 1000;

const lerp = (from: Point, to: Point, share: number): Point => ({
  x: from.x + (to.x - from.x) * share,
  y: from.y + (to.y - from.y) * share,
});

const targetOf = (play: FigurePlay, stepStops: number[] | undefined, restStop: number): number | null => {
  if (play.phase === 'waiting' || !stepStops || play.target === null) return null;
  return stepStops[play.target - 1] ?? restStop;
};

export const Actor = ({
  id,
  route,
  stepStops,
  restStop,
  rest = 'walk',
  names,
  size = 'agent',
  tether,
  tag = 'right',
  delay = ENTRANCE_MS,
}: ActorProps) => {
  const walker = useId();
  const play = useContext(PlayContext);
  const arrive = useContext(ArriveContext);
  const settling = useContext(SettlingContext);
  const stand = useContext(StandContext);
  const canvas = useContext(CanvasContext) ?? { width: Infinity, height: Infinity };
  const { tag: tagOffset } = AGENT_SIZES[size];
  const lastStop = route.legs.length - 1;
  const standing = restStop ?? lastStop;
  const legs = legPaths(route);
  const exit = exitPath(route);
  const home = stopPoint(route, standing);
  const isStepped = stepStops !== undefined;
  const sideAt = (stop: number): TagSide => (stop === ABSENT ? tag : (route.legs[stop]?.tag ?? tag));

  const playRef = useRef(play);
  const arriveRef = useRef(arrive);
  const settlingRef = useRef(settling);
  const legRefs = useRef<Array<SVGPathElement | null>>([]);
  const orbitRefs = useRef<Array<SVGPathElement | null>>([]);
  const exitRef = useRef<SVGPathElement>(null);
  const bodyRef = useRef<SVGGElement>(null);
  const tagRef = useRef<SVGTextElement>(null);
  const tagGroupRef = useRef<SVGGElement>(null);
  const tetherRef = useRef<SVGLineElement>(null);
  const rippleRef = useRef<SVGCircleElement>(null);
  const trailRefs = useRef<Array<SVGLineElement | null>>([]);
  const sim = useRef({
    at: isStepped ? ABSENT : standing,
    position: isStepped ? route.from : home,
    alpha: isStepped || standing === ABSENT ? 0 : 1,
    queue: [] as Move[],
    walk: null as Walk | null,
    idleSince: 0,
    orbitLength: 0,
    lap: 0,
    trail: [] as Point[],
    rippleAt: -Infinity,
    ripplePoint: home,
    seenPlay: '',
    seenStory: 0,
    isShown: true,
    checkedAt: -Infinity,
    settledRequest: -1,
  });

  useEffect(() => {
    playRef.current = play;
    arriveRef.current = arrive;
    settlingRef.current = settling;
  });

  useEffect(() => {
    if (!isStepped) return;
    return settling.join(walker);
  }, [isStepped, settling, walker]);

  const paint = (now: number) => {
    const state = sim.current;
    const body = bodyRef.current;
    if (!body) return;
    const { position, alpha } = state;
    body.setAttribute('transform', `translate(${position.x} ${position.y})`);
    body.setAttribute('opacity', `${alpha}`);
    const tagGroup = tagGroupRef.current;
    if (tagGroup) {
      tagGroup.setAttribute('transform', `translate(${position.x} ${position.y})`);
      tagGroup.setAttribute('opacity', `${alpha * edgeFade(position, canvas)}`);
    }
    const nameText = tagRef.current;
    if (nameText && names) {
      const name = names[state.lap % names.length] ?? '';
      const place = tagPlace(position, sideAt(state.walk ? state.walk.endStop : state.at), tagOffset, name, canvas);
      nameText.textContent = name;
      nameText.setAttribute('x', `${place.x}`);
      nameText.setAttribute('y', `${place.y}`);
      nameText.setAttribute('text-anchor', place.anchor);
    }
    const line = tetherRef.current;
    if (line && tether) {
      line.setAttribute('x2', `${position.x}`);
      line.setAttribute('y2', `${position.y}`);
      line.setAttribute('opacity', `${alpha * 0.55}`);
    }
    const trail = state.trail;
    trailRefs.current.forEach((segment, index) => {
      if (!segment) return;
      const start = trail[index];
      const end = trail[index + 1];
      if (!start || !end) {
        segment.setAttribute('opacity', '0');
        return;
      }
      const strength = (index + 1) / TRAIL_LENGTH;
      segment.setAttribute('x1', `${start.x}`);
      segment.setAttribute('y1', `${start.y}`);
      segment.setAttribute('x2', `${end.x}`);
      segment.setAttribute('y2', `${end.y}`);
      segment.setAttribute('opacity', `${strength * 0.8 * alpha}`);
      segment.setAttribute('stroke-width', `${1 + strength * 3.2 * (AGENT_SIZES[size].dot / AGENT_SIZES.agent.dot)}`);
    });
    const ripple = rippleRef.current;
    if (ripple) {
      const share = (now - state.rippleAt) / RIPPLE_MS;
      const isRippling = share >= 0 && share < 1;
      ripple.setAttribute('cx', `${state.ripplePoint.x}`);
      ripple.setAttribute('cy', `${state.ripplePoint.y}`);
      ripple.setAttribute('r', `${isRippling ? 8 + share * RIPPLE_REACH : 0}`);
      ripple.setAttribute('opacity', `${isRippling ? (1 - share) * 0.6 : 0}`);
    }
  };

  const pointOn = (path: SVGPathElement | null, share: number, isReverse: boolean): Point | null => {
    if (!path) return null;
    const length = path.getTotalLength();
    const point = path.getPointAtLength(length * (isReverse ? 1 - share : share));
    return { x: point.x, y: point.y };
  };

  const begin = (move: Move, now: number) => {
    const state = sim.current;
    const endStop =
      move.kind === 'leg' ? (move.isReverse ? move.leg - 1 : move.leg) : move.kind === 'enter' ? ABSENT : state.at;
    const path =
      move.kind === 'leg' ? (legRefs.current[move.leg] ?? null) : move.kind === 'exit' ? exitRef.current : null;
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

  const land = (walk: Walk, now: number) => {
    const state = sim.current;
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
    if (state.isShown) arriveRef.current({ actor: id, stop: walk.endStop, story: playRef.current.story });
  };

  const replan = (now: number) => {
    const state = sim.current;
    const current = playRef.current;
    const key = `${current.phase}|${current.target}|${current.story}`;
    if (key === state.seenPlay) return;
    state.seenPlay = key;
    const isFresh = current.story !== state.seenStory && current.phase !== 'rest';
    state.seenStory = current.story;
    if (isFresh) {
      state.lap = 0;
      if (state.walk && isStepped) {
        state.at = state.walk.kind === 'leg' ? state.walk.endStop : state.at;
        state.walk = null;
      }
    }
    const target = targetOf(current, stepStops, standing);
    const from = state.walk ? state.walk.endStop : state.at;
    if (target === null) {
      state.queue = rest === 'stay' && current.phase !== 'waiting' ? movesBetween(from, standing) : [];
      state.idleSince = now;
      return;
    }
    state.queue = isFresh && isStepped ? freshMovesTo(target) : movesBetween(from, target);
  };

  const reportSettled = () => {
    const state = sim.current;
    const { request } = playRef.current;
    if (!isStepped || state.settledRequest === request) return;
    if (state.isShown && (state.walk || state.queue.length > 0)) return;
    state.settledRequest = request;
    settlingRef.current.settle(walker, request);
  };

  const restOn = (now: number) => {
    const state = sim.current;
    const current = playRef.current;
    const isResting = current.phase === 'rest' || (current.phase !== 'waiting' && !stepStops);
    if (!isResting || rest !== 'walk' || state.walk || state.queue.length > 0) return;
    const pause = state.at === ABSENT ? LAP_PAUSE_MS : DWELL_MS;
    if (now - state.idleSince < pause) return;
    if (state.at === ABSENT) state.lap += 1;
    state.queue = restMovesAfter(state.at, lastStop, exit !== null);
  };

  const advance = (now: number, delta: number) => {
    const state = sim.current;
    replan(now);
    restOn(now);
    if (!state.walk) {
      const next = state.queue.shift();
      if (next) begin(next, now);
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
      if (share >= 1) land(walk, now);
    } else if (state.at !== ABSENT) {
      const orbit = orbitRefs.current[state.at] ?? null;
      if (orbit) {
        state.orbitLength += delta * ORBIT_UNITS_PER_MS;
        const total = orbit.getTotalLength();
        const point = orbit.getPointAtLength(state.orbitLength % total);
        state.position = lerp(state.position, { x: point.x, y: point.y }, 0.25);
      } else {
        const resting = stopPoint(route, state.at);
        state.position = {
          x: resting.x,
          y: resting.y + Math.sin((now - state.idleSince) * BOB_PER_MS) * BOB_REACH,
        };
      }
    }
    state.trail = [...state.trail, state.position].slice(-TRAIL_LENGTH - 1);
  };

  useEffect(() => {
    if (!play.isRunning) return;
    let frame = 0;
    let last: number | null = null;
    const tick = (now: number) => {
      const state = sim.current;
      if (now - state.checkedAt > VISIBILITY_CHECK_MS) {
        state.checkedAt = now;
        state.isShown = bodyRef.current?.ownerSVGElement?.checkVisibility?.() ?? true;
      }
      if (state.isShown) {
        advance(now, last === null ? 0 : Math.min(now - last, 50));
        paint(now);
      }
      reportSettled();
      last = now;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  });

  useEffect(() => {
    if (!play.isStill) return;
    const state = sim.current;
    const target = targetOf(play, stepStops, standing) ?? standing;
    state.at = target;
    state.position = stopPoint(route, target);
    state.alpha = target === ABSENT ? 0 : 1;
    state.trail = [];
    paint(0);
  });

  const stillStep = play.isStill ? play.step : null;

  useLayoutEffect(() => {
    if (!play.isStill) return;
    stand({ actor: id, counts: standingArrivals({ stepStops, standing, lastStop, rest }, stillStep) });
  }, [play.isStill, stillStep, id, stepStops, standing, lastStop, rest, stand]);

  const firstTag = tagPlace(home, sideAt(standing), tagOffset, names?.[0] ?? '', canvas);

  const homeAlpha = standing === ABSENT ? 0 : 1;

  const walkLayer = (
    <InCanvas>
      <g aria-hidden='true' className={cn('pointer-events-none', FADE)} style={at(delay)}>
        <g visibility='hidden'>
          {legs.map((leg, index) => (
            <path
              key={index}
              ref={element => {
                legRefs.current[index] = element;
              }}
              d={leg}
            />
          ))}
          {route.legs.map((leg, index) =>
            leg.orbit ? (
              <path
                key={`orbit-${index}`}
                ref={element => {
                  orbitRefs.current[index] = element;
                }}
                d={orbitPath(leg.to, leg.orbit)}
              />
            ) : null,
          )}
          {exit && <path ref={exitRef} d={exit} />}
        </g>
        {tether && (
          <line
            ref={tetherRef}
            x1={tether.x}
            y1={tether.y}
            x2={home.x}
            y2={home.y}
            strokeWidth='1.25'
            strokeLinecap='round'
            className='stroke-coral'
            opacity={standing === ABSENT ? 0 : 0.55}
          />
        )}
        <g>
          {Array.from({ length: TRAIL_LENGTH }, (_, index) => (
            <line
              key={index}
              ref={element => {
                trailRefs.current[index] = element;
              }}
              strokeLinecap='round'
              className='stroke-coral'
              opacity='0'
            />
          ))}
        </g>
        <circle ref={rippleRef} r='0' fill='none' strokeWidth='1.5' className='stroke-coral' opacity='0' />
        <g ref={bodyRef} transform={`translate(${home.x} ${home.y})`} opacity={homeAlpha}>
          <AgentBody size={size} />
        </g>
      </g>
    </InCanvas>
  );

  return (
    <>
      {walkLayer}
      {names && (
        <g aria-hidden='true' className={cn('pointer-events-none', FADE)} style={at(delay)}>
          <g
            ref={tagGroupRef}
            transform={`translate(${home.x} ${home.y})`}
            opacity={homeAlpha * edgeFade(home, canvas)}
          >
            <text
              ref={tagRef}
              x={firstTag.x}
              y={firstTag.y}
              textAnchor={firstTag.anchor}
              strokeWidth='4'
              strokeLinejoin='round'
              className='fill-[color-mix(in_oklab,var(--color-coral)_82%,var(--color-ink))] stroke-surface/85 font-code text-[12px] font-medium [paint-order:stroke]'
            >
              {names[0]}
            </text>
          </g>
        </g>
      )}
    </>
  );
};
