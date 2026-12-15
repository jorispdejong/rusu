import { cache } from 'react';

import { buildTree, neighboursOf, outlinesOf, routeOf } from './build-tree';
import { readContent } from './read-content';
import type { DocPage, Neighbours, PartOutlines } from './types';

const getTree = cache(() => buildTree(readContent()));

export function getPages(): DocPage[] {
  return getTree().pages;
}

export function getPage(slugs: string[]): DocPage | null {
  return getTree().byRoute.get(routeOf(slugs)) ?? null;
}

export function getOutlines(): PartOutlines {
  return outlinesOf(getTree());
}

export function getNeighbours(page: DocPage): Neighbours {
  return neighboursOf(getTree(), page);
}
