import type { ReactNode } from 'react';

import { ADD_TO_PROJECT } from '@/visual/pages/for-humans/routes';

import { AroundFaintRusu, AroundLitRusu, SOURCE_SPOT } from './map/around-project';
import { FaintOutside, LitOutside, Pointer } from './map/shapes';

const NEWER = { x: 227, y: 56, width: 72, height: 44 };

const NEWER_COMES_IN = 'M224 78 C208 80 212 102 199 112 m1 -7 l-1 7 l7 -1';

export const ADD_TO_PROJECT_PICTURES: Record<string, ReactNode> = {
  [`${ADD_TO_PROJECT}/new-project`]: <AroundLitRusu work='empty' />,
  [`${ADD_TO_PROJECT}/existing-project`]: <AroundFaintRusu work='lit' />,
  [`${ADD_TO_PROJECT}/upgrade`]: (
    <AroundFaintRusu>
      <FaintOutside {...SOURCE_SPOT} />
      <LitOutside {...NEWER} owner='engine' name='newer' />
      <Pointer path={NEWER_COMES_IN} owner='engine' />
    </AroundFaintRusu>
  ),
};
