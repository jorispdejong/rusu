import type { PageFigures } from '@/visual/registry';

import { OneCalendar } from './one-calendar';
import { WhoRemindsYou } from './who-reminds-you';

export const CALENDAR_FIGURES: PageFigures = [
  { heading: 'one-calendar', figure: OneCalendar },
  { heading: 'who-reminds-you', figure: WhoRemindsYou },
];
