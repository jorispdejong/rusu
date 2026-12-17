import type { PageFigures } from '@/visual/registry';

import { FromEverywhere } from './from-everywhere';
import { HowYouAnswer } from './how-you-answer';
import { InYourOwnWords } from './in-your-own-words';
import { StartSomethingNew } from './start-something-new';
import { WhatItIsMadeOf } from './what-it-is-made-of';

export const YOUR_TURN_FIGURES: PageFigures = [
  { heading: 'one-list-from-everywhere', figure: FromEverywhere },
  { heading: 'how-you-answer', figure: HowYouAnswer },
  { heading: 'in-your-own-words', figure: InYourOwnWords },
  { heading: 'you-start-something-new', figure: StartSomethingNew },
  { heading: 'what-an-item-is-made-of', figure: WhatItIsMadeOf },
];
