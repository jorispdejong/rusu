import type { ReactNode } from 'react';

import { AroundFaintRusu, AroundLitRusu } from './map/around-project';
import { ADD_TO_PROJECT } from './routes';

export const ADD_TO_PROJECT_PICTURES: Record<string, ReactNode> = {
  [`${ADD_TO_PROJECT}/new-project`]: <AroundLitRusu work='empty' />,
  [`${ADD_TO_PROJECT}/existing-project`]: <AroundFaintRusu work='lit' />,
};
