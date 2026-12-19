import type { PageFigures } from '@/visual/registry';

import { AQuestion } from './a-question';
import { InTheChatOrParked } from './in-the-chat-or-parked';
import { TheCommands } from './the-commands';
import { WhatAQuestionBlocks } from './what-a-question-blocks';
import { WhereAQuestionIsKept } from './where-a-question-is-kept';

export const COMMUNICATION_WITH_THE_USER_PAGE_FIGURES: PageFigures = [
  { heading: 'in-the-chat-or-parked', figure: InTheChatOrParked },
  { heading: 'a-question', figure: AQuestion },
  { heading: 'what-a-question-blocks', figure: WhatAQuestionBlocks },
  { heading: 'where-a-question-is-kept', figure: WhereAQuestionIsKept },
  { heading: 'the-commands', figure: TheCommands },
];
