import type { Part } from '@/content-tree/types';

export type Section = { part: Part; label: string };

export const SECTIONS: Section[] = [
  { part: 'for-agents', label: 'For agents' },
  { part: 'for-humans', label: 'For humans' },
];

export const HIDDEN_SECTION: Section = { part: 'ideas', label: 'Ideas' };
