import type { PageFigures } from '@/visual/registry';

import { OnePathDown } from './one-path-down';
import { SplitAndCode } from './split-and-code';
import { WhatPlanFoldersAre } from './what-plan-folders-are';
import { WhyPlanFolders } from './why-plan-folders';

export const PLAN_FOLDERS_FIGURES: PageFigures = [
  { heading: 'why-plan-folders-exist', figure: WhyPlanFolders },
  { heading: 'what-the-plan-folders-are', figure: WhatPlanFoldersAre },
  { heading: 'one-path-down', figure: OnePathDown },
  { heading: 'the-code-and-the-split-shape-each-other', figure: SplitAndCode },
];
