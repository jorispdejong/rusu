import type { PageFigures } from '@/visual/registry';

import { AgentInBetween } from './agent-in-between';
import { OnARepetition } from './on-a-repetition';
import { Once } from './once';
import { SomethingChanges } from './something-changes';

export const EXAMPLES_FIGURES: PageFigures = [
  { heading: 'once', figure: Once },
  { heading: 'on-a-repetition', figure: OnARepetition },
  { heading: 'with-an-agent-in-between', figure: AgentInBetween },
  { heading: 'when-something-changes', figure: SomethingChanges },
];
