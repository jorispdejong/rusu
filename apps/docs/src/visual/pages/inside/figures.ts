import type { PageFigures } from '@/visual/registry';

import { FindingTheWay } from './finding-the-way';
import { LoopOverSessions } from './loop-over-sessions';
import { ThreeLayers } from './three-layers';
import { WhatRusuHolds } from './what-rusu-holds';
import { WorkingAndMaintaining } from './working-and-maintaining';

export const INSIDE_FIGURES: PageFigures = [
  { heading: 'the-loop-over-sessions', figure: LoopOverSessions },
  { heading: 'what-rusu-holds', figure: WhatRusuHolds },
  { heading: 'three-layers-of-instructions', figure: ThreeLayers },
  { heading: 'how-an-agent-finds-its-way', figure: FindingTheWay },
  { heading: 'working-and-maintaining', figure: WorkingAndMaintaining },
];
