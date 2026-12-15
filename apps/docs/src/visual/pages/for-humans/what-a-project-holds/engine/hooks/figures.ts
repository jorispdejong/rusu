import type { PageFigures } from '@/visual/registry';

import { CommitHooks } from './commit-hooks';
import { SessionHooks } from './session-hooks';

export const HOOKS_PAGE_FIGURES: PageFigures = [
  { heading: 'the-hooks-of-a-session', figure: SessionHooks },
  { heading: 'the-hooks-of-a-commit', figure: CommitHooks },
];
