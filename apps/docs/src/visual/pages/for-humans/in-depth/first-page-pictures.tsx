import type { ReactNode } from 'react';

import { Mark } from '@/figure/acts/flip';

import { AroundFaintRusu, AroundLitRusu } from './map/around-project';
import { FaintOutside, LitOutside, MapAgent, Pointer, Tail } from './map/shapes';
import { ADD_TO_PROJECT, HOLDS, INSTALLATION, MAINTAINING, ROOT, USING } from './routes';

const LIBRARY = { x: 227, y: 18, width: 72, height: 44 };
const SOURCE = { x: 227, y: 108, width: 72, height: 44 };

const Outside = () => (
  <>
    <FaintOutside {...LIBRARY} />
    <FaintOutside {...SOURCE} />
  </>
);

export const FIRST_PAGE_PICTURES: Record<string, ReactNode> = {
  [HOLDS]: (
    <AroundLitRusu>
      <Outside />
    </AroundLitRusu>
  ),
  [USING]: (
    <AroundLitRusu>
      <Outside />
      <Tail
        points={[
          { x: 8, y: 160 },
          { x: 16, y: 152 },
          { x: 25, y: 144 },
          { x: 34, y: 138 },
        ]}
      />
      <MapAgent x={48} y={130} />
      <Pointer path='M65 130 H85 m-5 -4.5 l5 4.5 l-5 4.5' owner='agent' />
    </AroundLitRusu>
  ),
  [MAINTAINING]: (
    <AroundLitRusu>
      <Outside />
      <MapAgent x={90} y={130} />
      <Mark x={196} y={86} kind='holds' />
    </AroundLitRusu>
  ),
  [`${ROOT}/a-session`]: (
    <AroundLitRusu work='lit'>
      <Outside />
      <Tail
        points={[
          { x: 8, y: 156 },
          { x: 24, y: 150 },
          { x: 42, y: 143 },
          { x: 58, y: 132 },
          { x: 68, y: 116 },
          { x: 70, y: 98 },
          { x: 64, y: 80 },
        ]}
      />
      <MapAgent x={50} y={62} />
    </AroundLitRusu>
  ),
  [`${ROOT}/library`]: (
    <AroundFaintRusu>
      <LitOutside {...LIBRARY} owner='outside' name='library' />
      <FaintOutside {...SOURCE} />
      <Pointer path='M224 46 C211 60 212 90 199 104 m1 -7 l-1 7 l7 -1' owner='outside' />
    </AroundFaintRusu>
  ),
  [INSTALLATION]: (
    <AroundFaintRusu>
      <FaintOutside {...LIBRARY} />
      <LitOutside {...SOURCE} owner='engine' name='Rusu' />
    </AroundFaintRusu>
  ),
  [ADD_TO_PROJECT]: (
    <AroundLitRusu>
      <FaintOutside {...LIBRARY} />
      <LitOutside {...SOURCE} owner='engine' name='Rusu' />
      <Pointer path='M224 130 H200 m5 -4.5 l-5 4.5 l5 4.5' owner='engine' />
    </AroundLitRusu>
  ),
};
