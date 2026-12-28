import type { ReactNode } from 'react';

import type { Owner } from '@/figure/look/owner';

import { FaintPlanTree, LitPlanTree, type MapPlan } from './plan-tree';
import { FaintPart, FolderPanel, MapFrame, type NameKind, NamedPart, PlaceName, ProjectPanel } from './shapes';

type RusuPart = 'door' | 'plans' | 'user' | 'convention' | 'project' | 'engine';

type StackBlock = { part: RusuPart; name: string; nameKind: NameKind; owner: Owner; y: number; height: number };

const USER = { part: 'user', name: 'USER.md', nameKind: 'file', owner: 'user' } as const;
const CONVENTION = { part: 'convention', name: 'testing.md', nameKind: 'file', owner: 'project' } as const;
const PROJECT = { part: 'project', name: 'PROJECT.md', nameKind: 'file', owner: 'project' } as const;
const ENGINE = { part: 'engine', name: 'Rusu engine', nameKind: 'thing', owner: 'engine' } as const;

const STACK: StackBlock[] = [
  { ...USER, y: 70, height: 28 },
  { ...PROJECT, y: 102, height: 28 },
  { ...ENGINE, y: 134, height: 30 },
];

export const STACK_WITH_CONVENTION: StackBlock[] = [
  { ...USER, y: 60, height: 22 },
  { ...CONVENTION, y: 86, height: 26 },
  { ...PROJECT, y: 116, height: 22 },
  { ...ENGINE, y: 142, height: 22 },
];

export const STACK_UNDER_OPEN_FILE: StackBlock[] = [{ ...ENGINE, y: 142, height: 22 }];

const COLUMN = { x: 192, width: 88 };
const DOOR = { x: 6, y: 106, width: 72, height: 28 };

interface InsideRusuProps {
  lit: RusuPart[];
  markedPlans?: MapPlan[];
  stack?: StackBlock[];
  children?: ReactNode;
}

export const InsideRusu = ({ lit, markedPlans = [], stack = STACK, children }: InsideRusuProps) => (
  <MapFrame>
    <ProjectPanel x={0} y={0} width={300} height={184} corner={14} />
    <PlaceName x={14} y={27} kind='thing'>
      project
    </PlaceName>
    <FaintPart x={84} y={10} width={120} height={26} />
    <FaintPart x={210} y={10} width={78} height={26} />
    {lit.includes('door') ? (
      <NamedPart {...DOOR} owner='engine' name='AGENTS.md' nameKind='file' />
    ) : (
      <FaintPart {...DOOR} />
    )}
    <FolderPanel x={84} y={46} width={204} height={126} corner={12} />
    <PlaceName x={94} y={63} kind='file'>
      _rusu/
    </PlaceName>
    {lit.includes('plans') ? <LitPlanTree marked={markedPlans} /> : <FaintPlanTree />}
    {stack.map(({ part, ...block }) =>
      lit.includes(part) ? (
        <NamedPart key={part} {...COLUMN} {...block} />
      ) : (
        <FaintPart key={part} {...COLUMN} y={block.y} height={block.height} />
      ),
    )}
    {children}
  </MapFrame>
);
