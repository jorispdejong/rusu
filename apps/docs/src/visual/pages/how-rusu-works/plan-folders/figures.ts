import type { PageFigures } from '@/visual/registry';

import { APlanSplits } from './a-plan-splits';
import { AgentReadsDown } from './agent-reads-down';
import { CodeFollowsTheSplit } from './code-follows-the-split';
import { ProjectDownToCode } from './project-down-to-code';

export const PLAN_FOLDERS_FIGURES: PageFigures = [
  { heading: 'a-plan-splits-into-its-parts', figure: APlanSplits },
  { heading: 'the-code-follows-the-split', figure: CodeFollowsTheSplit },
  { heading: 'from-the-project-down-to-the-code', figure: ProjectDownToCode },
  { heading: 'an-agent-reads-down-the-tree', figure: AgentReadsDown },
];
