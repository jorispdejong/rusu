import type { PageFigures } from '@/visual/registry';

import { DesigningTheBox } from './designing-the-box';
import { HomeOfAFact } from './home-of-a-fact';
import { ManualIsABox } from './manual-is-a-box';
import { StayingTrue } from './staying-true';
import { TheReader } from './the-reader';
import { TheRule } from './the-rule';
import { WhoDecides } from './who-decides';

export const HOW_TO_WRITE_INSTRUCTIONS_PAGE_FIGURES: PageFigures = [
  { heading: 'a-manual-is-a-box', figure: ManualIsABox },
  { heading: 'designing-the-box', figure: DesigningTheBox },
  { heading: 'the-reader', figure: TheReader },
  { heading: 'the-home-of-a-fact', figure: HomeOfAFact },
  { heading: 'who-decides', figure: WhoDecides },
  { heading: 'the-rule', figure: TheRule },
  { heading: 'staying-true', figure: StayingTrue },
];
