import type { PageFigures } from '@/visual/registry';

import { AnswerFromAnywhere } from './answer-from-anywhere';
import { KeptTheSameWay } from './kept-the-same-way';
import { WithinReach } from './within-reach';

export const THE_SURFACE_FIGURES: PageFigures = [
  { heading: 'your-machine-within-reach', figure: WithinReach },
  { heading: 'you-answer-from-anywhere', figure: AnswerFromAnywhere },
  { heading: 'actions-and-questions-are-kept-the-same-way', figure: KeptTheSameWay },
];
