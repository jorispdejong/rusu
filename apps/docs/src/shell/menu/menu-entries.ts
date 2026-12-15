import { partOfPath } from '@/content-tree/parts';
import type { OutlineEntry, Part } from '@/content-tree/types';
import { entriesOfSection } from '@/navigation/open-section';
import { tabLabelOf } from '@/navigation/tab-label';

const PART_OUTSIDE_PARTS: Part = 'for-humans';

export function firstPartOf(pathname: string): Part {
  return partOfPath(pathname) ?? PART_OUTSIDE_PARTS;
}

export function menuEntriesOf(outline: OutlineEntry[]): OutlineEntry[] {
  return outline.map(entry => ({
    title: tabLabelOf(entry),
    route: entry.route,
    children: entry.children.length > 0 ? entriesOfSection(entry) : [],
  }));
}
