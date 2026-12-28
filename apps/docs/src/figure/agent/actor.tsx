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
  PlayContext,
  SettlingContext,
  StandContext,
} from '@/figure/player/player-context';

import { TETHER_OPACITY, TRAIL_LENGTH, paintActor } from './actor-paint';
import { advance, startState, targetOf } from './actor-walk';
import { AGENT_SIZES, AgentBody, type AgentSize } from './agent-body';
import { type TagSide, tagPlace } from './name-tag';
import { ABSENT, type Route, exitPath, legPaths, orbitPath, stopPoint } from './route';
import { standingArrivals } from './route-walk';

const ENTRANCE_MS = 1000;
const VISIBILITY_CHECK_MS = 400;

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
  const walkerId = useId();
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
  const walker = { stepStops, standing, lastStop, rest };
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
  const sim = useRef(startState(route, walker));

  useEffect(() => {
    playRef.current = play;
    arriveRef.current = arrive;
    settlingRef.current = settling;
  });

  useEffect(() => {
    if (!isStepped) return;
    return settling.join(walkerId);
  }, [isStepped, settling, walkerId]);

  const look = { size, names, tether, canvas, sideAt };

  const paint = (now: number) =>
    paintActor(
      {
        body: bodyRef.current,
        tagGroup: tagGroupRef.current,
        tag: tagRef.current,
        tether: tetherRef.current,
        ripple: rippleRef.current,
        trail: trailRefs.current,
      },
      sim.current,
      look,
      now,
    );

  const walkOn = (now: number, delta: number) => {
    const paths = { legs: legRefs.current, orbits: orbitRefs.current, exit: exitRef.current };
    const current = { id, route, walker, play: playRef.current, paths, arrive: arriveRef.current };
    advance(sim.current, current, now, delta);
  };

  const reportSettled = () => {
    const state = sim.current;
    const { request } = playRef.current;
    if (!isStepped || state.settledRequest === request) return;
    if (state.isShown && (state.walk || state.queue.length > 0)) return;
    state.settledRequest = request;
    settlingRef.current.settle(walkerId, request);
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
        walkOn(now, last === null ? 0 : Math.min(now - last, 50));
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
    const target = targetOf(play, walker) ?? standing;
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
            opacity={standing === ABSENT ? 0 : TETHER_OPACITY}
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
