import type { PageFigures } from '@/visual/registry';

import { AStatusTravelsUp } from './a-status-travels-up';
import { TheLifeOfAPlan } from './the-life-of-a-plan';
import { TheReadme } from './the-readme';
import { WhatAPlanFolderHolds } from './what-a-plan-folder-holds';

export const A_PLAN_PAGE_FIGURES: PageFigures = [
  { heading: 'what-a-plan-folder-holds', figure: WhatAPlanFolderHolds },
  { heading: 'the-readme', figure: TheReadme },
  { heading: 'a-status-travels-up', figure: AStatusTravelsUp },
  { heading: 'the-life-of-a-plan', figure: TheLifeOfAPlan },
];
