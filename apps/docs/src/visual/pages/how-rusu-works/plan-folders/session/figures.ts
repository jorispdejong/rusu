import type { PageFigures } from '@/visual/registry';

import { ARequestNoPlanHolds } from './a-request-no-plan-holds';
import { DriftFirst } from './drift-first';
import { FindingThePlans } from './finding-the-plans';
import { LeavingTheTreeTrue } from './leaving-the-tree-true';
import { TheWorkAndTheTreeReshaped } from './the-work';

export const SESSION_PAGE_FIGURES: PageFigures = [
  { heading: 'drift-first', figure: DriftFirst },
  { heading: 'finding-the-plans', figure: FindingThePlans },
  { heading: 'a-request-no-plan-holds-yet', figure: ARequestNoPlanHolds },
  { heading: 'the-work-and-the-tree-reshaped', figure: TheWorkAndTheTreeReshaped },
  { heading: 'leaving-the-tree-true', figure: LeavingTheTreeTrue },
];
