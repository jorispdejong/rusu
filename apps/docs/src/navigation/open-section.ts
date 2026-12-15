import { partOfPath } from '@/content-tree/parts';
import type { OutlineEntry, Part, PartOutlines } from '@/content-tree/types';

export const TABBED_PART: Part = 'for-humans';

const SECTION_PAGE_LABEL = 'Overview';

function holdsPage(entry: OutlineEntry, pathname: string): boolean {
  return entry.route === pathname || entry.children.some(child => holdsPage(child, pathname));
}

export function openSectionOf(sections: OutlineEntry[], pathname: string): OutlineEntry | null {
  return sections.find(section => holdsPage(section, pathname)) ?? null;
}

function entriesOfSection(section: OutlineEntry): OutlineEntry[] {
  return [{ title: SECTION_PAGE_LABEL, route: section.route, children: [] }, ...section.children];
}

export function listedEntries(outlines: PartOutlines, pathname: string): OutlineEntry[] {
  const part = partOfPath(pathname);
  if (!part) return [];
  if (part !== TABBED_PART) return outlines[part];

  const openSection = openSectionOf(outlines[part], pathname);
  return openSection ? entriesOfSection(openSection) : [];
}

export function isLonePage(entries: OutlineEntry[]): boolean {
  return entries.length === 1 && entries[0]?.children.length === 0;
}
