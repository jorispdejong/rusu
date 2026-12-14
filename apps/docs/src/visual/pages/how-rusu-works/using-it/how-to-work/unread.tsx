import type { ReactNode } from 'react';

import { StepGate } from '@/figure/step-gate';

const UNREAD_OPACITY = 0.3;

interface UnreadProps {
  from: number;
  children: ReactNode;
}

export const Unread = ({ from, children }: UnreadProps) => (
  <StepGate from={from} otherwise={children}>
    <g opacity={UNREAD_OPACITY}>{children}</g>
  </StepGate>
);
