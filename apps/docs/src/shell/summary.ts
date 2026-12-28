import { toString } from 'mdast-util-to-string';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import { unified } from 'unified';

const MOST_CHARACTERS = 200;
const SENTENCE_START = /(?<=[.?!:]) /;

const parser = unified().use(remarkParse).use(remarkGfm);

export function summaryOf(markdown: string): string | null {
  const opening = parser.parse(markdown).children.find(node => node.type === 'paragraph');
  if (!opening) return null;

  const [first = '', ...others] = toString(opening).replace(/\s+/g, ' ').trim().split(SENTENCE_START);
  let summary = first;
  for (const sentence of others) {
    if (summary.length + sentence.length + 1 > MOST_CHARACTERS) break;
    summary = `${summary} ${sentence}`;
  }
  return summary.replace(/:$/, '.');
}
