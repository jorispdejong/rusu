import { OnArrival } from '@/figure/agent/arrivals';
import { type Route, stopPoint } from '@/figure/agent/route';
import { Commit, Landing, Rail } from '@/figure/drawings/history';
import { Part } from '@/figure/player/part';

import type { Lane } from './plan-conflict-scene';

interface LaneDrawingProps {
  lane: Lane;
  step: number;
  agent: string;
  route: Route;
  stop: number;
}

export const LaneDrawing = ({ lane, step, agent, route, stop }: LaneDrawingProps) => (
  <Part steps={[step]}>
    <Rail d={lane.d} comets={1} periodMs={6500} delay={100} />
    <Commit x={lane.work.at.x} y={lane.work.at.y} label={lane.label} side={lane.work.side} delay={700} />
    <Commit x={lane.stamp.at.x} y={lane.stamp.at.y} kind='stamp' label='stamp' side={lane.stamp.side} delay={1100} />
    <OnArrival actor={agent} stop={stop}>
      <Landing from={stopPoint(route, stop)} to={lane.work.at} />
      <Landing from={stopPoint(route, stop)} to={lane.stamp.at} isStamp />
    </OnArrival>
  </Part>
);
