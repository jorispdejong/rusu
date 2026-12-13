import type { TagSide } from './name-tag';
import type { Point } from './point';

export type Leg = { to: Point; via?: Point; orbit?: Point; tag?: TagSide };

export type Route = { from: Point; legs: Leg[]; exit?: Point; exitVia?: Point };

export const ABSENT = -1;

const BEND_SHARE = 0.2;

const curveOf = (from: Point, via: Point, to: Point): string =>
  `M ${from.x} ${from.y} Q ${via.x} ${via.y} ${to.x} ${to.y}`;

export const softBend = (from: Point, to: Point): Point => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  return { x: (from.x + to.x) / 2 - dy * BEND_SHARE, y: (from.y + to.y) / 2 + dx * BEND_SHARE };
};

export const stopPoint = (route: Route, stop: number): Point =>
  stop === ABSENT ? route.from : (route.legs[stop]?.to ?? route.from);

export const legPaths = (route: Route): string[] =>
  route.legs.map((leg, index) => {
    const from = stopPoint(route, index - 1);
    return curveOf(from, leg.via ?? softBend(from, leg.to), leg.to);
  });

export const exitPath = (route: Route): string | null => {
  if (!route.exit) return null;
  const from = stopPoint(route, route.legs.length - 1);
  return curveOf(from, route.exitVia ?? softBend(from, route.exit), route.exit);
};

export const orbitPath = (at: Point, centre: Point): string => {
  const radius = Math.hypot(at.x - centre.x, at.y - centre.y);
  const opposite = { x: centre.x * 2 - at.x, y: centre.y * 2 - at.y };
  return `M ${at.x} ${at.y} A ${radius} ${radius} 0 1 1 ${opposite.x} ${opposite.y} A ${radius} ${radius} 0 1 1 ${at.x} ${at.y}`;
};

export const routeLine = (route: Route): string => {
  const legs = legPaths(route).map(path => path.replace(/^M [^Q]+/, ''));
  const exit = exitPath(route)?.replace(/^M [^Q]+/, '') ?? '';
  return `M ${route.from.x} ${route.from.y} ${legs.join(' ')} ${exit}`.trim();
};
