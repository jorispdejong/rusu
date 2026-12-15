import type { Route } from '@/figure/agent/route';
import type { Point } from '@/figure/look/point';

export type Box = { x: number; y: number; width: number; height: number };

export type Row = { x: number; y: number; width: number };

export type Reach = { from: Point; to: Point };

export const SURFACE_NAME = 'the surface';
export const USER_LABEL = 'user';

const ROW_INSET = 16;
const SURFACE_FIRST_ROW = 62;
const SURFACE_ROW_STEP = 56;
const AGENT_INSET = 32;
const AGENT_DROP = 30;
const ORBIT_DROP = 9;
const ENTRY_GAP = 60;

export const rowIn = (place: Box, drop: number): Row => ({
  x: place.x + ROW_INSET,
  y: place.y + drop,
  width: place.width - ROW_INSET * 2,
});

export const surfaceRow = (surface: Box, index: number): Row =>
  rowIn(surface, SURFACE_FIRST_ROW + index * SURFACE_ROW_STEP);

export const agentSpot = (project: Box): Point => ({
  x: project.x + project.width - AGENT_INSET,
  y: project.y + AGENT_DROP,
});

export const routeInto = (project: Box, work?: Point): Route => {
  const spot = agentSpot(project);
  const orbit = (at: Point): Point => ({ x: at.x, y: at.y + ORBIT_DROP });
  return {
    from: { x: project.x - ENTRY_GAP, y: spot.y },
    legs: [
      { to: spot, orbit: orbit(spot), tag: 'left' },
      ...(work ? [{ to: work, orbit: orbit(work), tag: 'left' as const }] : []),
    ],
  };
};
