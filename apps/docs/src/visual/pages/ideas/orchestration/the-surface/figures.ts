import type { PageFigures } from '@/visual/registry';

import { AnswerFromAnywhere } from './answer-from-anywhere';
import { OneConversation } from './one-conversation';
import { WithinReach } from './within-reach';

export const THE_SURFACE_FIGURES: PageFigures = [
  { heading: 'your-machine-within-reach', figure: WithinReach },
  { heading: 'you-answer-from-anywhere', figure: AnswerFromAnywhere },
  { heading: 'one-conversation-three-lists', figure: OneConversation },
];
