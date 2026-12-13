import { cn } from '@rusu/ui/class-names';

import { AgentBody } from './agent-body';
import { DRAW, FADE, at, drawable } from './motion';
import { Part } from './part';
import type { Point } from './point';

const THREAD_DELAY = 300;

interface SubagentProps {
  x: number;
  y: number;
  spawnedBy: Point;
  delay?: number;
  steps?: number[];
}

export const Subagent = ({ x, y, spawnedBy, delay = 0, steps }: SubagentProps) => {
  const middle = (spawnedBy.x + x) / 2;
  const thread = `M ${spawnedBy.x} ${spawnedBy.y} C ${middle} ${spawnedBy.y}, ${middle} ${y}, ${x} ${y}`;

  return (
    <Part steps={steps}>
      <path
        d={thread}
        {...drawable}
        fill='none'
        strokeWidth='1.25'
        strokeLinecap='round'
        className={cn('stroke-coral/60', DRAW)}
        style={at(delay)}
      />
      <g transform={`translate(${x} ${y})`}>
        <g className={FADE} style={at(delay + THREAD_DELAY)}>
          <AgentBody size='subagent' />
        </g>
      </g>
    </Part>
  );
};
