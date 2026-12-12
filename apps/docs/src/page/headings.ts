import { toString } from 'mdast-util-to-string';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import { unified } from 'unified';

export type Heading = { id: string; title: string; depth: number; line: number };

const SHALLOWEST_LEVEL = 2;
const DEEPEST_LEVEL = 4;
const EMPTY_SLUG = 'section';

const parser = unified().use(remarkParse).use(remarkGfm);

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function extractHeadings(markdown: string): Heading[] {
  const found = parser
    .parse(markdown)
    .children.flatMap(node =>
      node.type === 'heading' && node.depth >= SHALLOWEST_LEVEL && node.depth <= DEEPEST_LEVEL && node.position
        ? [{ level: node.depth, title: toString(node).trim(), line: node.position.start.line }]
        : [],
    );

  const shallowest = Math.min(...found.map(heading => heading.level));
  const timesUsed = new Map<string, number>();

  return found.map(heading => {
    const slug = slugifyHeading(heading.title) || EMPTY_SLUG;
    const earlierUses = timesUsed.get(slug) ?? 0;
    timesUsed.set(slug, earlierUses + 1);
    return {
      id: earlierUses === 0 ? slug : `${slug}-${earlierUses}`,
      title: heading.title,
      depth: heading.level - shallowest,
      line: heading.line,
    };
  });
}
