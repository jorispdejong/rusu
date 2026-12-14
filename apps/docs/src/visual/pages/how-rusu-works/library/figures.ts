import type { PageFigures } from '@/visual/registry';

import { OutsideEveryProject } from './outside-every-project';
import { OwnedByTheProject } from './owned-by-the-project';
import { TakingATemplate } from './taking-a-template';

export const LIBRARY_PAGE_FIGURES: PageFigures = [
  { heading: 'outside-every-project', figure: OutsideEveryProject },
  { heading: 'taking-a-template', figure: TakingATemplate },
  { heading: 'owned-by-the-project', figure: OwnedByTheProject },
];
