import type { PageFigures } from '@/visual/registry';

import { BackAndForth } from './back-and-forth';
import { StartSomethingNew } from './start-something-new';
import { StartsCold } from './starts-cold';

export const QUEUE_FIGURES: PageFigures = [
  { heading: 'back-and-forth', figure: BackAndForth },
  { heading: 'an-agent-starts-cold', figure: StartsCold },
  { heading: 'you-start-something-new', figure: StartSomethingNew },
];
