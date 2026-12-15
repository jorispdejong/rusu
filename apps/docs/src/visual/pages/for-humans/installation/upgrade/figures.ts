import type { PageFigures } from '@/visual/registry';

import { ANewerVersion } from './a-newer-version';
import { AnEditedEngine } from './an-edited-engine';
import { InTheWorkspace } from './in-the-workspace';

export const UPGRADE_PAGE_FIGURES: PageFigures = [
  { heading: 'a-newer-version', figure: ANewerVersion },
  { heading: 'an-edited-engine', figure: AnEditedEngine },
  { heading: 'in-the-workspace', figure: InTheWorkspace },
];
