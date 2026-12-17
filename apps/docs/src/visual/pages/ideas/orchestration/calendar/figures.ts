import type { PageFigures } from '@/visual/registry';

import { OneCalendar } from './one-calendar';
import { ReminderRound } from './reminder-round';
import { WhoRemindsYou } from './who-reminds-you';

export const CALENDAR_FIGURES: PageFigures = [
  { heading: 'one-calendar', figure: OneCalendar },
  { heading: 'from-reminder-to-done', figure: ReminderRound },
  { heading: 'who-reminds-you', figure: WhoRemindsYou },
];
