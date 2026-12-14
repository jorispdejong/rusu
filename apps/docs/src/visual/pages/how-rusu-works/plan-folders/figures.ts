import type { PageFigures } from '@/visual/registry';

import { AgentReadsDown } from './agent-reads-down';
import { CodeFollowsTheSplit } from './code-follows-the-split';
import { ProjectDownToCode } from './project-down-to-code';
import { WhyPlanFolders } from './why-plan-folders';

export const PLAN_FOLDERS_FIGURES: PageFigures = [
  { heading: 'why-plan-folders-exist', figure: WhyPlanFolders },
  { heading: 'the-code-follows-the-split', figure: CodeFollowsTheSplit },
  { heading: 'from-the-project-down-to-the-code', figure: ProjectDownToCode },
  { heading: 'an-agent-reads-down-the-tree', figure: AgentReadsDown },
];
