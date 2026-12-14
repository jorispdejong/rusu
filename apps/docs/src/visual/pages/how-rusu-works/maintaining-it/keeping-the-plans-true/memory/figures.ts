import type { PageFigures } from '@/visual/registry';

import { Memory } from './memory';
import { ThreeNotes } from './three-notes';

export const MEMORY_PAGE_FIGURES: PageFigures = [
  { heading: 'three-notes-three-lifetimes', figure: ThreeNotes },
  { heading: 'memory', figure: Memory },
];
