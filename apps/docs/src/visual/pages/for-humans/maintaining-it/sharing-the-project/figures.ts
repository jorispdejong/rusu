import type { PageFigures } from '@/visual/registry';

import { MergeCommits } from './merge-commits';
import { NamedPaths } from './named-paths';
import { NeverRestore } from './never-restore';
import { PlanConflict } from './plan-conflict';

export const SHARING_THE_PROJECT_PAGE_FIGURES: PageFigures = [
  { heading: 'each-agent-commits-only-what-it-names', figure: NamedPaths },
  { heading: 'never-restore', figure: NeverRestore },
  { heading: 'merge-commits-only', figure: MergeCommits },
  { heading: 'a-conflict-in-a-plan', figure: PlanConflict },
];
