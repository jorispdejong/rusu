import type { PageFigures } from '@/visual/registry';

import { BecomingAware } from './becoming-aware';
import { ChangingIt } from './changing-it';
import { MessCompounds } from './mess-compounds';
import { WhatGoodLooksLike } from './what-good-looks-like';

export const SELF_MAINTENANCE_FIGURES: PageFigures = [
  { heading: 'why-we-need-rusu', figure: MessCompounds },
  { heading: 'what-good-looks-like', figure: WhatGoodLooksLike },
  { heading: 'an-agent-becomes-aware', figure: BecomingAware },
  { heading: 'changing-it', figure: ChangingIt },
];
