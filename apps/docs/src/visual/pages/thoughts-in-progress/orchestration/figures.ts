import type { PageFigures } from '@/visual/registry';

import { AgentsDoTheWork } from './agents-do-the-work';
import { BecomesAProject } from './becomes-a-project';
import { EveryThoughtAPlace } from './every-thought-a-place';
import { OneAssistant } from './one-assistant';
import { OnlyWhatNeedsYou } from './only-what-needs-you';
import { WhatIsInside } from './what-is-inside';

export const ORCHESTRATION_FIGURES: PageFigures = [
  { heading: 'one-assistant-for-everything-in-your-life', figure: OneAssistant },
  { heading: 'one-folder-holds-it-all', figure: WhatIsInside },
  { heading: 'every-thought-finds-its-place', figure: EveryThoughtAPlace },
  { heading: 'agents-do-the-work', figure: AgentsDoTheWork },
  { heading: 'only-what-needs-you-reaches-you', figure: OnlyWhatNeedsYou },
  { heading: 'a-one-off-becomes-a-project', figure: BecomesAProject },
];
