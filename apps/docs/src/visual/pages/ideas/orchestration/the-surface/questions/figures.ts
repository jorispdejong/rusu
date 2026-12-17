import type { PageFigures } from '@/visual/registry';

import { FromEveryProject } from './from-every-project';
import { StartSomethingNew } from './start-something-new';
import { WhatAQuestionBrings } from './what-a-question-brings';

export const SURFACE_QUESTIONS_FIGURES: PageFigures = [
  { heading: 'from-every-project', figure: FromEveryProject },
  { heading: 'what-a-question-brings', figure: WhatAQuestionBrings },
  { heading: 'you-start-something-new', figure: StartSomethingNew },
];
