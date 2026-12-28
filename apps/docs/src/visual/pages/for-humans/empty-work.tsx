import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';

import { WorkBox } from './work-box';

interface EmptyWorkProps {
  box: Box;
  step: number;
}

export const EmptyWork = ({ box, step }: EmptyWorkProps) => (
  <Part steps={[step]}>
    <WorkBox box={box} />
  </Part>
);
