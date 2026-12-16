import type { PageFigures } from '@/visual/registry';

import { OneInsideAnother } from './one-inside-another';
import { SixWays } from './six-ways';
import { WhenItCanBeDone } from './when-it-can-be-done';
import { WhenItIsMissed } from './when-it-is-missed';
import { WhenYouAreLate } from './when-you-are-late';

export const SCHEDULING_FIGURES: PageFigures = [
  { heading: 'six-ways-to-know-when', figure: SixWays },
  { heading: 'when-you-are-late', figure: WhenYouAreLate },
  { heading: 'one-schedule-inside-another', figure: OneInsideAnother },
  { heading: 'when-it-can-be-done', figure: WhenItCanBeDone },
  { heading: 'when-it-is-missed', figure: WhenItIsMissed },
];
