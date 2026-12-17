import type { PageFigures } from '@/visual/registry';

import { AskPlanDone } from './ask-plan-done';
import { ComesBack } from './comes-back';
import { LooksFirst } from './looks-first';
import { ManyAgents } from './many-agents';
import { ReminderDue } from './reminder-due';
import { WhoseIdea } from './whose-idea';
import { YouSaySomething } from './you-say-something';

export const CALENDAR_AGENTS_FIGURES: PageFigures = [
  { heading: 'ask-plan-done', figure: AskPlanDone },
  { heading: 'you-say-something', figure: YouSaySomething },
  { heading: 'an-agent-looks-first', figure: LooksFirst },
  { heading: 'two-agents-want-the-same-time', figure: ManyAgents },
  { heading: 'a-reminder-is-due', figure: ReminderDue },
  { heading: 'an-agent-comes-back-later', figure: ComesBack },
  { heading: 'whose-idea-was-it', figure: WhoseIdea },
];
