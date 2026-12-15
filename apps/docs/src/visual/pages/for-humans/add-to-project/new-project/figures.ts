import type { PageFigures } from '@/visual/registry';

import { EverythingIsPlaced } from './everything-is-placed';
import { OneMessage } from './one-message';
import { TheSetup } from './the-setup';

export const NEW_PROJECT_PAGE_FIGURES: PageFigures = [
  { heading: 'one-message', figure: OneMessage },
  { heading: 'everything-is-placed', figure: EverythingIsPlaced },
  { heading: 'the-setup', figure: TheSetup },
];
