import type { PageFigures } from '@/visual/registry';

import { OneUsersTool } from './one-users-tool';
import { SetUpOnce } from './set-up-once';
import { ThreeKinds } from './three-kinds';

export const USER_INSTRUCTIONS_PAGE_FIGURES: PageFigures = [
  { heading: 'three-kinds-of-instructions', figure: ThreeKinds },
  { heading: 'a-tool-only-one-user-has', figure: OneUsersTool },
  { heading: 'set-up-once', figure: SetUpOnce },
];
