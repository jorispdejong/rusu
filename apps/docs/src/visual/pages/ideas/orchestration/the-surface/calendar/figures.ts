import type { PageFigures } from '@/visual/registry';

import { OneCalendar } from './one-calendar';
import { ReminderRound } from './reminder-round';

export const CALENDAR_FIGURES: PageFigures = [
  { heading: 'one-calendar', figure: OneCalendar },
  { heading: 'from-reminder-to-done', figure: ReminderRound },
];
