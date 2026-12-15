import { partOfPath } from '@/content-tree/parts';
import type { OutlineEntry, Part, PartOutlines } from '@/content-tree/types';

export const TABBED_PARTS = new Map<Part, string>([
  ['for-humans', 'For humans'],
  ['thoughts-in-progress', 'Thoughts in progress'],
]);

const SECTION_PAGE_LABEL = 'Overview';

export function holdsPage(entry: OutlineEntry, pathname: string): boolean {
  return entry.route === pathname || entry.children.some(child => holdsPage(child, pathname));
}

export function openSectionOf(sections: OutlineEntry[], pathname: string): OutlineEntry | null {
  return sections.find(section => holdsPage(section, pathname)) ?? null;
}

export function entriesOfSection(section: OutlineEntry): OutlineEntry[] {
  return [{ title: SECTION_PAGE_LABEL, route: section.route, children: [] }, ...section.children];
}

export function listedEntries(outlines: PartOutlines, pathname: string): OutlineEntry[] {
  const part = partOfPath(pathname);
  if (!part) return [];
  if (!TABBED_PARTS.has(part)) return outlines[part];

  const openSection = openSectionOf(outlines[part], pathname);
  return openSection ? entriesOfSection(openSection) : [];
}
