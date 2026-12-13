import type { PageFigures } from '@/visual/registry';

import { Memory } from './memory';
import { Questions } from './questions';
import { ThreeNotes } from './three-notes';

export const MEMORY_AND_QUESTIONS_PAGE_FIGURES: PageFigures = [
  { heading: 'three-notes-three-lifetimes', figure: ThreeNotes },
  { heading: 'memory', figure: Memory },
  { heading: 'questions', figure: Questions },
];
