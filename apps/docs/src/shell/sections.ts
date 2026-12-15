import { routeOfPart } from '@/content-tree/parts';
import type { Part } from '@/content-tree/types';

export type Section = { part: Part; label: string; route: string };

export const SECTIONS: Section[] = [
  { part: 'for-agents', label: 'For agents', route: routeOfPart('for-agents') },
  { part: 'for-humans', label: 'For humans', route: routeOfPart('for-humans') },
];

export const HIDDEN_SECTION: Section = {
  part: 'thoughts-in-progress',
  label: 'Thoughts in progress',
  route: routeOfPart('thoughts-in-progress'),
};
