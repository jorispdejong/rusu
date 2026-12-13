import type { PageFigures } from '@/visual/registry';

import { EverySessionReads } from './every-session-reads';
import { WhatProjectMdHolds } from './what-project-md-holds';
import { WhereAFactLives } from './where-a-fact-lives';

export const PROJECT_INSTRUCTIONS_FIGURES: PageFigures = [
  { heading: 'what-every-session-reads', figure: EverySessionReads },
  { heading: 'what-projectmd-holds', figure: WhatProjectMdHolds },
  { heading: 'where-a-fact-lives', figure: WhereAFactLives },
];
