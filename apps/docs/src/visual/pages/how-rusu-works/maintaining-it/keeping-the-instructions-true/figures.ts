import type { PageFigures } from '@/visual/registry';

import { MessCompounds } from './mess-compounds';
import { SelfMaintenanceAtWork } from './self-maintenance-at-work';
import { WhatGoodLooksLike } from './what-good-looks-like';

export const KEEPING_THE_INSTRUCTIONS_TRUE_PAGE_FIGURES: PageFigures = [
  { heading: 'why-we-need-rusu', figure: MessCompounds },
  { heading: 'what-good-looks-like', figure: WhatGoodLooksLike },
  { heading: 'self-maintenance-at-work', figure: SelfMaintenanceAtWork },
];
