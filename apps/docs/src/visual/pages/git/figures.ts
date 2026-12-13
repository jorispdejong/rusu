import type { PageFigures } from '@/visual/registry';

import { Flows } from './flows';
import { HistoryKept } from './history-kept';
import { Hooks } from './hooks';
import { NamedPaths } from './named-paths';
import { PlanConflict } from './plan-conflict';
import { ProjectDecides } from './project-decides';
import { Reconciling } from './reconciling';

export const GIT_FIGURES: PageFigures = [
  { heading: 'history-is-kept', figure: HistoryKept },
  { heading: 'a-commit-names-its-paths', figure: NamedPaths },
  { heading: 'a-conflict-in-a-plan-is-a-signal', figure: PlanConflict },
  { heading: 'merging-is-reconciling', figure: Reconciling },
  { heading: 'the-hooks', figure: Hooks },
  { heading: 'flows-that-fit', figure: Flows },
  { heading: 'what-the-project-decides', figure: ProjectDecides },
];
