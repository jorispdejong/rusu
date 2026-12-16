import type { PageFigures } from '@/visual/registry';

import { ComesBack } from './comes-back';
import { LooksFirst } from './looks-first';
import { ManyAgents } from './many-agents';
import { WhoseIdea } from './whose-idea';
import { WokenUp } from './woken-up';
import { YouSaySomething } from './you-say-something';

export const SCHEDULING_AGENTS_FIGURES: PageFigures = [
  { heading: 'you-say-something', figure: YouSaySomething },
  { heading: 'an-agent-looks-first', figure: LooksFirst },
  { heading: 'an-agent-is-woken-up', figure: WokenUp },
  { heading: 'an-agent-comes-back-later', figure: ComesBack },
  { heading: 'many-agents-one-schedule', figure: ManyAgents },
  { heading: 'whose-idea-was-it', figure: WhoseIdea },
];
