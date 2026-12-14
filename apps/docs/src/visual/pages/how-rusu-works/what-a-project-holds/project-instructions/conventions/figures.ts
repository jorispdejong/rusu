import type { PageFigures } from '@/visual/registry';

import { NoneUntilNeeded } from './none-until-needed';
import { OneKindOfWork } from './one-kind-of-work';

export const CONVENTIONS_PAGE_FIGURES: PageFigures = [
  { heading: 'one-kind-of-work', figure: OneKindOfWork },
  { heading: 'none-until-it-is-needed', figure: NoneUntilNeeded },
];
