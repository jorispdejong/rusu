import type { PageFigures } from '@/visual/registry';

import { OneAppointment } from './one-appointment';
import { ThreeDays } from './three-days';
import { WhatIsStored } from './what-is-stored';

export const BRIEFING_FIGURES: PageFigures = [
  { heading: 'a-briefing-tells-an-action-stays', figure: ThreeDays },
  { heading: 'linked-to-your-calendar', figure: OneAppointment },
  { heading: 'what-is-stored', figure: WhatIsStored },
];
