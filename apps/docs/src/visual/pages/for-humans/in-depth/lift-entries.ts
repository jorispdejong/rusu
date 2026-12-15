import type { ListItem } from 'mdast';
import { toString } from 'mdast-util-to-string';
import remarkParse from 'remark-parse';
import { unified } from 'unified';

export type InDepthEntry = { route: string; title: string; line: string };

export type LiftedEntries = { entries: InDepthEntry[]; body: string };

const IN_DEPTH_TITLE = 'In depth';
const LINE_SEPARATOR = ': ';

const parser = unified().use(remarkParse);

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

const toEntry = (item: ListItem, route: string): InDepthEntry => {
  const [paragraph] = item.children;
  const link = paragraph?.type === 'paragraph' ? paragraph.children[0] : undefined;
  const title = link ? toString(link) : '';
  const line = toString(item).slice(title.length);

  if (link?.type !== 'link' || !line.startsWith(LINE_SEPARATOR))
    throw new Error(`An entry under ${IN_DEPTH_TITLE} of ${route} is not a link with a line: ${toString(item)}`);

  return { route: link.url, title, line: capitalize(line.slice(LINE_SEPARATOR.length).trim()) };
};

const blankLines = (markdown: string, first: number, last: number) =>
  markdown
    .split('\n')
    .map((text, index) => (index + 1 >= first && index + 1 <= last ? '' : text))
    .join('\n');

export function liftEntries(route: string, markdown: string): LiftedEntries {
  const { children } = parser.parse(markdown);
  const headingAt = children.findIndex(node => node.type === 'heading' && toString(node) === IN_DEPTH_TITLE);
  if (headingAt === -1) return { entries: [], body: markdown };

  const list = children[headingAt + 1];
  if (list?.type !== 'list' || !list.position)
    throw new Error(`The heading ${IN_DEPTH_TITLE} of ${route} has no list under it`);

  return {
    entries: list.children.map(item => toEntry(item, route)),
    body: blankLines(markdown, list.position.start.line, list.position.end.line),
  };
}
