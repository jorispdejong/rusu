import type { ReactNode } from 'react';

import { OWNER_COLOUR } from '@/figure/look/owner';

import { FaintOutside, FaintPart, FolderPanel, LitPart, MapFrame, PlaceName, ProjectPanel } from './shapes';

const WORK = { x: 90, y: 32, width: 106, height: 44 };
const FOLDER = { x: 90, y: 86, width: 106, height: 78 };
export const SOURCE_SPOT = { x: 227, y: 108, width: 72, height: 44 };
const PLAN_SPOTS = [
  { x: 110, y: 110 },
  { x: 100, y: 127 },
  { x: 122, y: 127 },
  { x: 100, y: 144 },
  { x: 122, y: 144 },
];
const STACK_OWNERS = ['user', 'project', 'engine'] as const;

interface RusuContentsProps {
  isLit: boolean;
}

const RusuContents = ({ isLit }: RusuContentsProps) => (
  <g fillOpacity={isLit ? 0.3 : 0.07}>
    {PLAN_SPOTS.map(spot => (
      <rect
        key={`${spot.x}-${spot.y}`}
        {...spot}
        width='18'
        height='13'
        rx='6.5'
        fill={OWNER_COLOUR[isLit ? 'project' : 'user']}
      />
    ))}
    {STACK_OWNERS.map((owner, index) => (
      <rect
        key={owner}
        x='150'
        y={110 + index * 17}
        width='38'
        height='13'
        rx='5'
        fill={OWNER_COLOUR[isLit ? owner : 'user']}
      />
    ))}
  </g>
);

type WorkLook = 'faint' | 'lit' | 'empty';

interface WorkProps {
  look: WorkLook;
}

const Work = ({ look }: WorkProps) => {
  if (look === 'lit') return <LitPart {...WORK} owner='project' />;
  if (look === 'empty') return <FaintOutside {...WORK} />;
  return <FaintPart {...WORK} />;
};

interface ProjectProps {
  work?: WorkLook;
}

const Project = ({ work = 'faint' }: ProjectProps) => (
  <g>
    <ProjectPanel x={78} y={0} width={130} height={184} corner={14} />
    <PlaceName x={90} y={22} kind='thing'>
      project
    </PlaceName>
    <Work look={work} />
  </g>
);

const FolderName = () => (
  <PlaceName x={100} y={103} kind='file'>
    _rusu/
  </PlaceName>
);

interface AroundProjectProps extends ProjectProps {
  children?: ReactNode;
}

export const AroundLitRusu = ({ work, children }: AroundProjectProps) => (
  <MapFrame>
    <Project work={work} />
    <FolderPanel {...FOLDER} corner={10} />
    <rect {...FOLDER} rx='10' strokeWidth='1.5' className='stroke-cyan' />
    <FolderName />
    <RusuContents isLit />
    {children}
  </MapFrame>
);

export const AroundFaintRusu = ({ work, children }: AroundProjectProps) => (
  <MapFrame>
    <Project work={work} />
    <FolderPanel {...FOLDER} corner={10} />
    <FolderName />
    <RusuContents isLit={false} />
    {children}
  </MapFrame>
);

interface AroundOpenRusuProps {
  children: ReactNode;
}

export const AroundOpenRusu = ({ children }: AroundOpenRusuProps) => (
  <MapFrame>
    <Project />
    <FolderPanel {...FOLDER} corner={10} />
    <FolderName />
    {children}
  </MapFrame>
);
