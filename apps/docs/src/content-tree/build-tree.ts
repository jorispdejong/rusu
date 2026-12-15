import { partOf } from './parts';
import type { ContentFile, DocPage, DocTree, Neighbours, OutlineEntry, PageRef, Part, PartOutlines } from './types';

const INDEX_NAME = 'index';
const MARKDOWN_EXTENSION = '.md';
const ORDER_PREFIX = /^\d+-/;
const TITLE_LINE = /^# (.+)(?:\n|$)/;
const ROOT_ROUTE = '/';
const BYTE_ORDER_MARK = /^\uFEFF/;
const WINDOWS_LINE_END = /\r\n/g;
const ORDER_LOCALE = 'en';

type Placed = { page: DocPage; sortKey: string };

export function routeOf(slugs: string[]): string {
  return slugs.length === 0 ? ROOT_ROUTE : `/${slugs.join('/')}`;
}

function place(file: ContentFile): Placed {
  const names = file.path.slice(0, -MARKDOWN_EXTENSION.length).split('/');
  const located = names.at(-1) === INDEX_NAME ? names.slice(0, -1) : names;
  const source = file.source.replace(BYTE_ORDER_MARK, '').replace(WINDOWS_LINE_END, '\n');
  const title = source.match(TITLE_LINE);
  if (!title?.[1]) throw new Error(`A page starts with its title as a level-one heading: ${file.path}`);

  const slugs = located.map(name => name.replace(ORDER_PREFIX, ''));
  return {
    sortKey: located.at(-1) ?? '',
    page: {
      title: title[1].trim(),
      route: routeOf(slugs),
      slugs,
      part: partOf(slugs),
      source,
      body: source.slice(title[0].length).trim(),
      parent: null,
      children: [],
    },
  };
}

function readingOrder(page: DocPage): DocPage[] {
  return [page, ...page.children.flatMap(readingOrder)];
}

export function buildTree(files: ContentFile[]): DocTree {
  const placed = files.filter(file => file.path.endsWith(MARKDOWN_EXTENSION)).map(place);
  const byRoute = new Map<string, DocPage>();
  for (const { page } of placed) {
    if (byRoute.has(page.route)) throw new Error(`Two files make the page ${page.route}`);
    byRoute.set(page.route, page);
  }

  const root = byRoute.get(ROOT_ROUTE);
  if (!root) throw new Error('The content folder holds an index.md');

  const ordered = placed.toSorted((a, b) => a.sortKey.localeCompare(b.sortKey, ORDER_LOCALE, { numeric: true }));
  for (const { page } of ordered) {
    if (page === root) continue;
    const parent = byRoute.get(routeOf(page.slugs.slice(0, -1)));
    if (!parent) throw new Error(`The folder of ${page.route} holds an index.md`);
    page.parent = { title: parent.title, route: parent.route };
    parent.children.push(page);
  }

  return { root, pages: readingOrder(root), byRoute };
}

export function outlineOf(page: DocPage): OutlineEntry {
  return { title: page.title, route: page.route, children: page.children.map(outlineOf) };
}

function partOutline(top: DocPage, part: Part): OutlineEntry[] {
  const children = top.children.filter(child => child.part === part).map(outlineOf);
  return [{ title: top.title, route: top.route, children: [] }, ...children];
}

function groupOutline(tree: DocTree, part: Part): OutlineEntry[] {
  const top = tree.root.children.find(child => child.part === part);
  return top ? partOutline(top, part) : [];
}

export function outlinesOf(tree: DocTree): PartOutlines {
  return {
    'for-agents': partOutline(tree.root, 'for-agents'),
    'for-humans': groupOutline(tree, 'for-humans'),
    miscellaneous: groupOutline(tree, 'miscellaneous'),
  };
}

export function neighboursOf(tree: DocTree, page: DocPage): Neighbours {
  const pages = tree.pages.filter(candidate => candidate.part === page.part);
  const position = pages.findIndex(candidate => candidate.route === page.route);
  if (position === -1) return { previous: null, next: null };
  const refOf = (neighbour: DocPage | undefined): PageRef | null =>
    neighbour ? { title: neighbour.title, route: neighbour.route } : null;
  return { previous: refOf(pages[position - 1]), next: refOf(pages[position + 1]) };
}
