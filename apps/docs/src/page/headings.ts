import { toString } from 'mdast-util-to-string';

import { parseMarkdown } from './parse-markdown';

export type Heading = { id: string; title: string; depth: number; line: number };

const SHALLOWEST_LEVEL = 2;
const DEEPEST_LEVEL = 4;
const EMPTY_SLUG = 'section';

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function freeId(slug: string, taken: ReadonlySet<string>): string {
  let id = slug;
  for (let repeat = 1; taken.has(id); repeat += 1) id = `${slug}-${repeat}`;
  return id;
}

export function extractHeadings(markdown: string): Heading[] {
  const found = parseMarkdown(markdown).children.flatMap(node =>
    node.type === 'heading' && node.depth >= SHALLOWEST_LEVEL && node.depth <= DEEPEST_LEVEL && node.position
      ? [{ level: node.depth, title: toString(node).trim(), line: node.position.start.line }]
      : [],
  );

  const shallowest = Math.min(...found.map(heading => heading.level));
  const taken = new Set<string>();

  return found.map(heading => {
    const id = freeId(slugifyHeading(heading.title) || EMPTY_SLUG, taken);
    taken.add(id);
    return {
      id,
      title: heading.title,
      depth: heading.level - shallowest,
      line: heading.line,
    };
  });
}
