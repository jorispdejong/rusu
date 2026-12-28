import type { ReactNode } from 'react';

import { AgentBody } from '@/figure/agent/agent-body';
import { FADE, at } from '@/figure/look/motion';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';

import { Card } from './data-model/card';

const BODY_INSET = 28;
const BODY_DROP = 23;

interface AgentCardProps {
  box: Box;
  name: string;
  note: string;
  steps: number[];
  delay?: number;
  children?: ReactNode;
}

export const AgentCard = ({ box, name, note, steps, delay = 0, children }: AgentCardProps) => (
  <>
    <Card box={box} name={name} note={note} steps={steps} delay={delay}>
      {children}
    </Card>
    <Part steps={steps}>
      <g className={FADE} style={at(delay + 200)}>
        <g transform={`translate(${box.x + box.width - BODY_INSET} ${box.y + BODY_DROP})`}>
          <AgentBody size='agent' />
        </g>
      </g>
    </Part>
  </>
);
