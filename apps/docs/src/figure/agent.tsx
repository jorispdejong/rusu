import { AgentBody } from './agent-body';
import { FADE, at } from './motion';
import { Part } from './part';

interface AgentProps {
  x: number;
  y: number;
  delay?: number;
  steps?: number[];
}

export const Agent = ({ x, y, delay = 0, steps }: AgentProps) => (
  <Part steps={steps}>
    <g transform={`translate(${x} ${y})`}>
      <g className={FADE} style={at(delay)}>
        <AgentBody size='agent' />
      </g>
    </g>
  </Part>
);
