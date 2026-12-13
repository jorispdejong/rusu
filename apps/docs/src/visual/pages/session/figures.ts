import type { PageFigures } from '@/visual/registry';

import { DriftComesFirst } from './drift-comes-first';
import { EnterWorkLeave } from './enter-work-leave';
import { FindingThePlans } from './finding-the-plans';
import { LeavingTheTreeTrue } from './leaving-the-tree-true';
import { RequestNoPlanHolds } from './request-no-plan-holds';
import { StampComesLast } from './stamp-comes-last';

export const SESSION_FIGURES: PageFigures = [
  { heading: 'enter-work-leave', figure: EnterWorkLeave },
  { heading: 'drift-comes-first', figure: DriftComesFirst },
  { heading: 'finding-the-plans', figure: FindingThePlans },
  { heading: 'a-request-no-plan-holds', figure: RequestNoPlanHolds },
  { heading: 'leaving-the-tree-true', figure: LeavingTheTreeTrue },
  { heading: 'the-stamp-comes-last', figure: StampComesLast },
];
