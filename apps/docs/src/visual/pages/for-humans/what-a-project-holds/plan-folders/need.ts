import type { ReactNode } from 'react';

import type { FigureStep } from '@/figure/frame/step-rail';

export const NEED_WIDTH = 400;

export type Need = {
  name: string;
  label: string;
  summary: string;
  steps: FigureStep[];
  height: number;
  Drawing: () => ReactNode;
};
