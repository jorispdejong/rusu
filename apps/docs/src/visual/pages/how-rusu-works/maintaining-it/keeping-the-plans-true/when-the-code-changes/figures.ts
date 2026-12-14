import type { PageFigures } from '@/visual/registry';

import { AChangeReachesThePlan } from './a-change-reaches-the-plan';
import { AFileNoPlanCovers } from './a-file-no-plan-covers';
import { Coverage } from './coverage';

export const PLANS_BOUND_TO_CODE_PAGE_FIGURES: PageFigures = [
  { heading: 'bound-through-coverage', figure: Coverage },
  { heading: 'a-change-reaches-the-plan', figure: AChangeReachesThePlan },
  { heading: 'a-file-no-plan-covers', figure: AFileNoPlanCovers },
];
