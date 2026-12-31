import type { ReactNode } from 'react';

import { USING } from '@/visual/pages/for-humans/routes';

import { InsideRusu } from './map/inside-rusu';
import { MapAgent, Pointer, Tail } from './map/shapes';

export const USING_PICTURES: Record<string, ReactNode> = {
  [`${USING}/where-to-start`]: (
    <InsideRusu lit={['door']}>
      <Tail
        points={[
          { x: 12, y: 172 },
          { x: 17, y: 166 },
          { x: 23, y: 160 },
          { x: 29, y: 155 },
        ]}
      />
      <MapAgent x={42} y={149} />
      <Pointer path='M80 120 h10 m-4 -4 l4 4 l-4 4' owner='engine' />
    </InsideRusu>
  ),
  [`${USING}/where-to-work`]: (
    <InsideRusu lit={['plans']} markedPlans={['root', 'payments', 'refunds']}>
      <Tail
        points={[
          { x: 165, y: 92 },
          { x: 174, y: 99 },
          { x: 181, y: 109 },
          { x: 185, y: 121 },
          { x: 186, y: 132 },
        ]}
      />
      <MapAgent x={184} y={148} />
    </InsideRusu>
  ),
  [`${USING}/how-to-work`]: (
    <InsideRusu lit={['user', 'project']}>
      <Tail
        points={[
          { x: 158, y: 142 },
          { x: 166, y: 136 },
          { x: 172, y: 128 },
          { x: 177, y: 118 },
        ]}
      />
      <MapAgent x={184} y={100} />
    </InsideRusu>
  ),
};
