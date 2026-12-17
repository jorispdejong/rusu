import type { PageFigures } from '@/visual/registry';

import { BackAndForth } from './back-and-forth';
import { StartSomethingNew } from './start-something-new';

export const QUEUE_FIGURES: PageFigures = [
  { heading: 'back-and-forth', figure: BackAndForth },
  { heading: 'you-start-something-new', figure: StartSomethingNew },
];
