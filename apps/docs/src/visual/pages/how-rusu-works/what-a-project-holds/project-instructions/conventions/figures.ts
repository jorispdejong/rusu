import type { PageFigures } from '@/visual/registry';

import { NoneUntilNeeded } from './none-until-needed';
import { OneKindOfWork } from './one-kind-of-work';
import { OwnedByTheProject } from './owned-by-the-project';

export const CONVENTIONS_PAGE_FIGURES: PageFigures = [
  { heading: 'one-kind-of-work', figure: OneKindOfWork },
  { heading: 'none-until-it-is-needed', figure: NoneUntilNeeded },
  { heading: 'owned-by-the-project', figure: OwnedByTheProject },
];
