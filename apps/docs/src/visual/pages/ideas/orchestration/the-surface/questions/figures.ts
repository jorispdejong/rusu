import type { PageFigures } from '@/visual/registry';

import { FromEveryProject } from './from-every-project';
import { WhatAQuestionBrings } from './what-a-question-brings';
import { WhatItIsBasedOn } from './what-it-is-based-on';

export const SURFACE_QUESTIONS_FIGURES: PageFigures = [
  { heading: 'from-every-project', figure: FromEveryProject },
  { heading: 'what-a-question-brings', figure: WhatAQuestionBrings },
  { heading: 'open-what-it-is-based-on', figure: WhatItIsBasedOn },
];
