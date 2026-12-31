import type { ReactNode } from 'react';

import { HOLDS } from '@/visual/pages/for-humans/routes';

import { InsideEngine } from './map/inside-engine';
import { InsideRusu, STACK_WITH_CONVENTION } from './map/inside-rusu';

export const HOLDS_PICTURES: Record<string, ReactNode> = {
  [`${HOLDS}/engine`]: <InsideRusu lit={['door', 'engine']} />,
  [`${HOLDS}/plan-folders`]: <InsideRusu lit={['plans']} />,
  [`${HOLDS}/project-instructions`]: <InsideRusu lit={['project']} />,
  [`${HOLDS}/user-instructions`]: <InsideRusu lit={['user']} />,
  [`${HOLDS}/engine/manuals`]: <InsideEngine lit='manuals' />,
  [`${HOLDS}/engine/hooks`]: <InsideEngine lit='hooks' />,
  [`${HOLDS}/engine/commands`]: <InsideEngine lit='commands' />,
  [`${HOLDS}/plan-folders/a-plan`]: <InsideRusu lit={['plans']} markedPlans={['payments']} />,
  [`${HOLDS}/project-instructions/conventions`]: <InsideRusu lit={['convention']} stack={STACK_WITH_CONVENTION} />,
};
