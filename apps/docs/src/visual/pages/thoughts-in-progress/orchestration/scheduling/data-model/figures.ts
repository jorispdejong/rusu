import type { PageFigures } from '@/visual/registry';

import { RuleGrows } from './rule-grows';
import { ThreeBlocks } from './three-blocks';
import { TwoThings } from './two-things';
import { WhatHooksOn } from './what-hooks-on';
import { WholeModel } from './whole-model';

export const DATA_MODEL_FIGURES: PageFigures = [
  { heading: 'two-things-are-stored', figure: TwoThings },
  { heading: 'three-building-blocks', figure: ThreeBlocks },
  { heading: 'a-rule-grows-part-by-part', figure: RuleGrows },
  { heading: 'the-whole-model', figure: WholeModel },
  { heading: 'what-hooks-onto-it', figure: WhatHooksOn },
];
