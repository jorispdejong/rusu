import type { PageFigures } from '@/visual/registry';

import { BoundToCode } from './bound-to-code';
import { CleanupRun } from './cleanup-run';
import { Detector } from './detector';
import { OnePlace } from './one-place';
import { PlanFolder } from './plan-folder';
import { TimelessPresent } from './timeless-present';
import { TreeOfPlans } from './tree-of-plans';

export const RECURSIVE_PLANNING_FIGURES: PageFigures = [
  { heading: 'a-tree-of-plans', figure: TreeOfPlans },
  { heading: 'what-a-plan-folder-holds', figure: PlanFolder },
  { heading: 'a-plan-bound-to-its-code', figure: BoundToCode },
  { heading: 'what-the-detector-sees', figure: Detector },
  { heading: 'the-timeless-present', figure: TimelessPresent },
  { heading: 'one-place-per-fact', figure: OnePlace },
  { heading: 'a-cleanup-run', figure: CleanupRun },
];
