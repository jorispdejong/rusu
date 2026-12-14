import type { PageFigures } from '@/visual/registry';

import { AChangeReachesThePlan } from './a-change-reaches-the-plan';
import { AFileNoPlanCovers } from './a-file-no-plan-covers';
import { Coverage } from './coverage';
import { EveryChangeIsFlagged } from './every-change-is-flagged';

export const DRIFT_PAGE_FIGURES: PageFigures = [
  { heading: 'every-change-is-flagged', figure: EveryChangeIsFlagged },
  { heading: 'bound-through-coverage', figure: Coverage },
  { heading: 'a-change-reaches-the-plan', figure: AChangeReachesThePlan },
  { heading: 'a-file-no-plan-covers', figure: AFileNoPlanCovers },
];
