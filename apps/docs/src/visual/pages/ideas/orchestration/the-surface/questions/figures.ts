import type { PageFigures } from '@/visual/registry';

import { FromEveryProject } from './from-every-project';
import { ThreeSlots } from './three-slots';
import { WhatAQuestionBrings } from './what-a-question-brings';

export const SURFACE_QUESTIONS_FIGURES: PageFigures = [
  { heading: 'from-every-project', figure: FromEveryProject },
  { heading: 'what-a-question-brings', figure: WhatAQuestionBrings },
  { heading: 'background-files-and-attachments', figure: ThreeSlots },
];
