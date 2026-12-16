import type { PageFigures } from '@/visual/registry';

import { BeforeADeadline } from './before-a-deadline';
import { RuleGrows } from './rule-grows';
import { ThreeBlocks } from './three-blocks';
import { ToDoOrEvent } from './to-do-or-event';
import { TwoThings } from './two-things';
import { WhatHooksOn } from './what-hooks-on';
import { WhoItIsFor } from './who-it-is-for';
import { WholeModel } from './whole-model';

export const DATA_MODEL_FIGURES: PageFigures = [
  { heading: 'two-things-are-stored', figure: TwoThings },
  { heading: 'a-to-do-or-an-event', figure: ToDoOrEvent },
  { heading: 'who-it-is-for', figure: WhoItIsFor },
  { heading: 'three-building-blocks', figure: ThreeBlocks },
  { heading: 'a-rule-grows-part-by-part', figure: RuleGrows },
  { heading: 'before-a-deadline', figure: BeforeADeadline },
  { heading: 'the-whole-model', figure: WholeModel },
  { heading: 'what-hooks-onto-it', figure: WhatHooksOn },
];
