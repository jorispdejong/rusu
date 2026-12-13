import type { PageFigures } from '@/visual/registry';

import { ALivingSet } from './a-living-set';
import { FindingAConvention } from './finding-a-convention';
import { StackGone } from './stack-gone';
import { WhenNoLine } from './when-no-line';
import { WhereItComesFrom } from './where-it-comes-from';

export const CONVENTIONS_FIGURES: PageFigures = [
  { heading: 'finding-a-convention', figure: FindingAConvention },
  { heading: 'where-a-convention-comes-from', figure: WhereItComesFrom },
  { heading: 'a-living-set', figure: ALivingSet },
  { heading: 'when-no-line-names-the-code', figure: WhenNoLine },
  { heading: 'when-a-part-of-the-stack-is-gone', figure: StackGone },
];
