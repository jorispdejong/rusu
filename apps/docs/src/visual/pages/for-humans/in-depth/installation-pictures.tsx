import type { ReactNode } from 'react';

import { AroundFaintRusu } from './map/around-project';
import { FaintOutside, LitOutside, Pointer } from './map/shapes';
import { INSTALLATION } from './routes';

const SOURCE = { x: 227, y: 108, width: 72, height: 44 };
const NEWER = { x: 227, y: 56, width: 72, height: 44 };

const NEWER_COMES_IN = 'M224 78 C208 80 212 102 199 112 m1 -7 l-1 7 l7 -1';

export const INSTALLATION_PICTURES: Record<string, ReactNode> = {
  [`${INSTALLATION}/upgrade`]: (
    <AroundFaintRusu>
      <FaintOutside {...SOURCE} />
      <LitOutside {...NEWER} owner='engine' name='newer' />
      <Pointer path={NEWER_COMES_IN} owner='engine' />
    </AroundFaintRusu>
  ),
};
