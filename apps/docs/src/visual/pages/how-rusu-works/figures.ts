import type { PageFigures } from '@/visual/registry';

import { InstructionStack } from './instruction-stack';
import { KeptTrue } from './kept-true';
import { PlansMirror } from './plans-mirror';
import { ProjectGrows } from './project-grows';
import { ReachingOutside } from './reaching-outside';

export const HOW_RUSU_WORKS_FIGURES: PageFigures = [
  { heading: 'a-project-that-grows', figure: ProjectGrows },
  { heading: 'the-instructions-stack-up', figure: InstructionStack },
  { heading: 'the-plans-mirror-the-project', figure: PlansMirror },
  { heading: 'some-instructions-reach-outside', figure: ReachingOutside },
  { heading: 'self-maintenance-keeps-the-instructions-true', figure: KeptTrue },
];
