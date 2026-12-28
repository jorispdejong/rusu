import { AgentBody } from '@/figure/agent/agent-body';
import { FADE, at } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';

interface AgentIconProps extends Point {
  steps: number[];
  delay: number;
}

export const AgentIcon = ({ x, y, steps, delay }: AgentIconProps) => (
  <Part steps={steps}>
    <g className={FADE} style={at(delay)}>
      <g transform={`translate(${x} ${y})`}>
        <AgentBody size='agent' />
      </g>
    </g>
  </Part>
);
