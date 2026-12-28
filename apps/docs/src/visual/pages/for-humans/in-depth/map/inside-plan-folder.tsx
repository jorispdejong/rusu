import type { ReactNode } from 'react';

import { FaintPart, Lines, LitPart, MapFrame, Name, NamedPart, PlaceName } from './shapes';

const PLAN = { x: 12, y: 38, width: 88, height: 134 };
const MEMORY = { x: 108, y: 38, width: 80, height: 60 };
const COVERAGE = { x: 108, y: 112, width: 80, height: 60 };
const CODE = { x: 216, y: 38, width: 83, height: 134 };

interface FolderProps {
  children: ReactNode;
}

const FolderFrame = ({ children }: FolderProps) => (
  <MapFrame>
    <rect width='196' height='184' rx='14' className='fill-surface' />
    <PlaceName x={14} y={24} kind='file'>
      payments/
    </PlaceName>
    <FaintPart {...COVERAGE} />
    <rect {...CODE} rx='12' className='fill-surface/78' />
    {children}
  </MapFrame>
);

const LitPlan = () => (
  <g>
    <LitPart {...PLAN} owner='project' corner={9} />
    <Name x={56} y={57} kind='file'>
      refunds.md
    </Name>
    <Lines x={22} y={74} width={68} className='fill-cyan/55' />
  </g>
);

const FaintCodeLines = () => <Lines x={228} y={88} width={60} className='fill-ink/8' />;

export const PlanInFolder = ({ children }: FolderProps) => (
  <FolderFrame>
    <LitPlan />
    <FaintPart {...MEMORY} />
    <FaintCodeLines />
    {children}
  </FolderFrame>
);

export const MemoryInFolder = () => (
  <FolderFrame>
    <FaintPart {...PLAN} corner={9} />
    <Lines x={22} y={74} width={68} className='fill-ink/8' />
    <NamedPart {...MEMORY} owner='project' name='MEMORY.md' nameKind='file' />
    <FaintCodeLines />
  </FolderFrame>
);

export const PlanAndCode = ({ children }: FolderProps) => (
  <FolderFrame>
    <LitPlan />
    <FaintPart {...MEMORY} />
    <rect {...CODE} rx='12' strokeWidth='1.5' className='stroke-cyan' />
    <Name x={257.5} y={57} kind='thing'>
      the code
    </Name>
    <Lines x={228} y={88} width={60} className='fill-ink/30' />
    <rect x='228' y='100.5' width='60' height='6' rx='3' className='fill-coral' />
    {children}
  </FolderFrame>
);
