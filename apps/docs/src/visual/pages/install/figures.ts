import type { PageFigures } from '@/visual/registry';

import { FirstInstall } from './first-install';
import { RecordAndCheck } from './record-and-check';
import { TheMerge } from './the-merge';
import { ThreePlaces } from './three-places';
import { TwoDiffs } from './two-diffs';
import { TwoSituations } from './two-situations';
import { UpgradeWorkspace } from './upgrade-workspace';

export const INSTALL_FIGURES: PageFigures = [
  { heading: 'three-places', figure: ThreePlaces },
  { heading: 'the-first-install', figure: FirstInstall },
  { heading: 'the-record-and-the-check', figure: RecordAndCheck },
  { heading: 'the-two-diffs', figure: TwoDiffs },
  { heading: 'two-situations', figure: TwoSituations },
  { heading: 'the-workspace-of-an-upgrade', figure: UpgradeWorkspace },
  { heading: 'the-merge', figure: TheMerge },
];
