import type { PageFigures } from '@/visual/registry';

import { CatchingUp } from './catching-up';
import { OneEntryADay } from './one-entry-a-day';

export const LEDGER_FIGURES: PageFigures = [
  { heading: 'one-entry-for-each-day', figure: OneEntryADay },
  { heading: 'catching-up', figure: CatchingUp },
];
