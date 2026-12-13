import type { PageFigures } from '@/visual/registry';

import { AFileNoPlanCovers } from './a-file-no-plan-covers';
import { APlanGoesStale } from './a-plan-goes-stale';
import { Coverage } from './coverage';
import { Drift } from './drift';
import { Reconciling } from './reconciling';

export const PLANS_BOUND_TO_CODE_PAGE_FIGURES: PageFigures = [
  { heading: 'a-plan-goes-stale', figure: APlanGoesStale },
  { heading: 'coverage', figure: Coverage },
  { heading: 'drift', figure: Drift },
  { heading: 'reconciling', figure: Reconciling },
  { heading: 'a-file-no-plan-covers', figure: AFileNoPlanCovers },
];
