import type { PageFigures } from '@/visual/registry';

import { ANewerVersion } from './a-newer-version';
import { AnEditedEngine } from './an-edited-engine';
import { RusuComesIn } from './rusu-comes-in';

export const INSTALLATION_PAGE_FIGURES: PageFigures = [
  { heading: 'rusu-comes-in', figure: RusuComesIn },
  { heading: 'a-newer-version', figure: ANewerVersion },
  { heading: 'an-edited-engine', figure: AnEditedEngine },
];
