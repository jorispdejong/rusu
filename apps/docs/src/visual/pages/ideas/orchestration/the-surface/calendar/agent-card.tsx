import type { ReactNode } from 'react';

import type { Box } from '@/figure/look/point';
import { AgentIcon } from '@/visual/pages/ideas/orchestration/the-surface/agent-icon';
import { Card } from '@/visual/pages/ideas/orchestration/the-surface/card';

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
    <AgentIcon x={box.x + box.width - BODY_INSET} y={box.y + BODY_DROP} steps={steps} delay={delay + 200} />
  </>
);
