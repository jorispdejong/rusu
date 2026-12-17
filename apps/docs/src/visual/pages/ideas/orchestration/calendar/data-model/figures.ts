import type { PageFigures } from '@/visual/registry';

import { OneEntry } from './one-entry';
import { OneTime } from './one-time';
import { WhoItIsFor } from './who-it-is-for';
import { WholeModel } from './whole-model';

export const DATA_MODEL_FIGURES: PageFigures = [
  { heading: 'one-entry', figure: OneEntry },
  { heading: 'who-it-is-for', figure: WhoItIsFor },
  { heading: 'one-time-of-it', figure: OneTime },
  { heading: 'the-whole-model', figure: WholeModel },
];
