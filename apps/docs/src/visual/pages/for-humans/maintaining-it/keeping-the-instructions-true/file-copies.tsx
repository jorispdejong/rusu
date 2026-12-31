import { Mark } from '@/figure/acts/flip';
import { Travel } from '@/figure/acts/travel';
import { PopCheck } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { Sheet } from '@/figure/drawings/sheet';
import { SHEET_CORNER } from '@/figure/drawings/sheet-layout';
import type { Point } from '@/figure/look/point';

import { type Layout, type ProjectFile, SHEET_HEIGHT, copiesOf } from './mess-compounds-scene';

const FLOW_STAGGER = 400;

const LANDING_STAGGER = 160;

const landingDelay = (order: number): number => (order % 2) * LANDING_STAGGER;

interface FileSheetProps {
  at: Point;
  width: number;
  file: ProjectFile;
  mark: Point;
  isCareful: boolean;
}

const FileSheet = ({ at, width, file, mark, isCareful }: FileSheetProps) => (
  <Sheet
    x={at.x}
    y={at.y}
    width={width}
    owner='project'
    name={file.name}
    lines={[{ text: isCareful ? file.careful : file.careless, kind: 'mono' }]}
  >
    <Mark {...mark} kind={isCareful ? 'holds' : 'stale'} />
  </Sheet>
);

interface GenerationProps {
  layout: Layout;
  generation: number;
  isCareful: boolean;
  delay?: number;
}

export const Generation = ({ layout, generation, isCareful, delay = 0 }: GenerationProps) => (
  <>
    {copiesOf(layout, generation).map(({ file, at, parent, flow, mark, order }) => (
      <g key={file.name}>
        <Flow {...flow} owner='project' phase={order * FLOW_STAGGER} delay={delay + 200} />
        <Travel from={parent} to={at} delay={delay + landingDelay(order)}>
          <FileSheet at={at} width={layout.sheetWidth} file={file} mark={mark} isCareful={isCareful} />
        </Travel>
      </g>
    ))}
  </>
);

interface GhostCopiesProps {
  layout: Layout;
  generation: number;
}

export const GhostCopies = ({ layout, generation }: GhostCopiesProps) => (
  <>
    {copiesOf(layout, generation).map(({ file, at, parent, mark, order }) => (
      <g key={file.name} aria-hidden='true'>
        <g style={{ animation: 'figure-flash 1700ms ease-out both' }}>
          <Travel from={parent} to={at} delay={landingDelay(order)}>
            <rect
              x={at.x}
              y={at.y}
              width={layout.sheetWidth}
              height={SHEET_HEIGHT}
              rx={SHEET_CORNER}
              strokeWidth='2'
              className='fill-mint/12 stroke-mint'
            />
          </Travel>
        </g>
        <PopCheck x={mark.x} y={mark.y} delay={1100 + landingDelay(order)} />
      </g>
    ))}
  </>
);
