import { routeOfPart } from '@/content-tree/parts';
import type { Part } from '@/content-tree/types';

export type Section = { part: Part; label: string; route: string };

export const SECTIONS: Section[] = [
  { part: 'main', label: 'For agents', route: routeOfPart('main') },
  { part: 'works', label: 'For humans', route: routeOfPart('works') },
];
