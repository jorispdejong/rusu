import { cache } from 'react';

import { buildTree, outlineOf } from './build-tree';
import { readContent } from './read-content';
import type { DocPage, OutlineEntry, PageRef } from './types';

const getTree = cache(() => buildTree(readContent()));

export function getPages(): DocPage[] {
  return getTree().pages;
}

export function getPage(slugs: string[]): DocPage | null {
  return getTree().byRoute.get(slugs.length === 0 ? '/' : `/${slugs.join('/')}`) ?? null;
}

export function getOutline(): OutlineEntry {
  return outlineOf(getTree().root);
}

export function getNeighbours(page: DocPage): { previous: PageRef | null; next: PageRef | null } {
  const pages = getPages();
  const position = pages.findIndex(candidate => candidate.route === page.route);
  const refOf = (neighbour: DocPage | undefined): PageRef | null =>
    neighbour ? { title: neighbour.title, route: neighbour.route } : null;
  return { previous: refOf(pages[position - 1]), next: refOf(pages[position + 1]) };
}
