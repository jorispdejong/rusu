import type { PageFigures } from '@/visual/registry';

import { EveryLine } from './every-line';
import { ProjectMdHolds } from './project-md-holds';

export const PROJECT_INSTRUCTIONS_PAGE_FIGURES: PageFigures = [
  { heading: 'what-projectmd-holds', figure: ProjectMdHolds },
  { heading: 'every-agent-reads-every-line', figure: EveryLine },
];
