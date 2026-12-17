import type { PageFigures } from '@/visual/registry';

import { FourKinds } from './four-kinds';
import { FromADayOn } from './from-a-day-on';
import { HowItRepeats } from './how-it-repeats';
import { OneTime } from './one-time';
import { WhoItIsFor } from './who-it-is-for';
import { WholeModel } from './whole-model';

export const DATA_MODEL_FIGURES: PageFigures = [
  { heading: 'four-kinds-of-entry', figure: FourKinds },
  { heading: 'who-it-is-for', figure: WhoItIsFor },
  { heading: 'how-it-repeats', figure: HowItRepeats },
  { heading: 'one-time-of-it', figure: OneTime },
  { heading: 'a-change-from-a-day-on', figure: FromADayOn },
  { heading: 'the-whole-model', figure: WholeModel },
];
