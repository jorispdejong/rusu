import type { ReactNode } from 'react';

import { Mark } from '@/figure/acts/flip';

import { AroundLitRusu, AroundOpenRusu } from './map/around-project';
import { MemoryInFolder, PlanAndCode, PlanInFolder } from './map/inside-plan-folder';
import { InsideRusu, STACK_UNDER_OPEN_FILE } from './map/inside-rusu';
import { Lines, LitPart, MapAgent, Name, NamedPart, Pointer, Tail } from './map/shapes';
import { MAINTAINING } from './routes';

const OPEN_FILE = { x: 192, y: 62, width: 88, height: 76 };
const COMMITS = [100, 124, 148, 172];

export const MAINTAINING_PICTURES: Record<string, ReactNode> = {
  [`${MAINTAINING}/keeping-the-plans-true`]: (
    <InsideRusu lit={['plans']}>
      <MapAgent x={184} y={148} />
      <Mark x={184} y={72} kind='holds' />
    </InsideRusu>
  ),
  [`${MAINTAINING}/keeping-the-instructions-true`]: (
    <InsideRusu lit={['door', 'user', 'project', 'engine']}>
      <MapAgent x={188} y={116} />
      <Mark x={280} y={102} kind='holds' />
    </InsideRusu>
  ),
  [`${MAINTAINING}/questions`]: (
    <AroundOpenRusu>
      <NamedPart x={95} y={116} width={96} height={30} owner='agent' name='QUESTIONS.md' nameKind='file' />
      <circle cx='30' cy='66' r='12' className='fill-ink' />
      <Name x={30} y={46} kind='thing'>
        user
      </Name>
      <Pointer path='M90 131 C62 131 42 116 33 86 m-3 7 l3 -7 l7 4' owner='user' />
      <Tail
        points={[
          { x: 280, y: 68 },
          { x: 268, y: 60 },
          { x: 256, y: 55 },
          { x: 242, y: 53 },
        ]}
      />
      <MapAgent x={224} y={54} />
    </AroundOpenRusu>
  ),
  [`${MAINTAINING}/communication-with-the-user`]: (
    <AroundOpenRusu>
      <circle cx='30' cy='66' r='12' className='fill-ink' />
      <Name x={30} y={46} kind='thing'>
        user
      </Name>
      <Pointer path='M204 56 C150 40 96 44 50 60 m8 -6 l-8 6 l9 3' owner='agent' />
      <Pointer path='M48 78 C96 96 150 94 204 72 m-9 0 l9 0 l-4 8' owner='user' />
      <Tail
        points={[
          { x: 280, y: 68 },
          { x: 268, y: 60 },
          { x: 256, y: 55 },
          { x: 242, y: 53 },
        ]}
      />
      <MapAgent x={224} y={54} />
    </AroundOpenRusu>
  ),
  [`${MAINTAINING}/sharing-the-project`]: (
    <AroundLitRusu work='lit'>
      <Tail
        points={[
          { x: 8, y: 100 },
          { x: 18, y: 88 },
          { x: 32, y: 76 },
          { x: 48, y: 66 },
        ]}
      />
      <MapAgent x={64} y={56} />
      <Tail
        points={[
          { x: 292, y: 100 },
          { x: 282, y: 88 },
          { x: 268, y: 76 },
          { x: 252, y: 66 },
        ]}
      />
      <MapAgent x={236} y={56} />
      <path d='M86 174 H200' strokeWidth='1.7' className='stroke-ink/45' />
      {COMMITS.map(x => (
        <circle key={x} cx={x} cy='174' r='4.5' className='fill-ink' />
      ))}
      <circle cx='190' cy='174' r='5' strokeWidth='1.5' className='fill-mint stroke-ink' />
    </AroundLitRusu>
  ),
  [`${MAINTAINING}/keeping-the-plans-true/what-is-true-now`]: (
    <PlanInFolder>
      <Mark x={100} y={38} kind='holds' />
    </PlanInFolder>
  ),
  [`${MAINTAINING}/keeping-the-plans-true/memory`]: <MemoryInFolder />,
  [`${MAINTAINING}/keeping-the-plans-true/drift`]: (
    <PlanAndCode>
      <Pointer path='M213 105 H105 m5 -4.5 l-5 4.5 l5 4.5' owner='agent' />
    </PlanAndCode>
  ),
  [`${MAINTAINING}/keeping-the-instructions-true/how-to-write-instructions`]: (
    <InsideRusu lit={[]} stack={STACK_UNDER_OPEN_FILE}>
      <LitPart {...OPEN_FILE} owner='project' />
      <Name x={236} y={80} kind='file'>
        PROJECT.md
      </Name>
      <Lines x={202} y={92} width={66} className='fill-cyan/70' />
      <rect x='246' y='114' width='2.5' height='13' rx='1' className='fill-coral' />
      <Tail
        points={[
          { x: 160, y: 108 },
          { x: 167, y: 112 },
          { x: 174, y: 115 },
        ]}
      />
      <MapAgent x={188} y={118} />
    </InsideRusu>
  ),
};
