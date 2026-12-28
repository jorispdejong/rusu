import { describe, expect, test } from 'bun:test';

import { extractHeadings, slugifyHeading } from '@/page/headings';

describe('slugifyHeading', () => {
  test('lowercases, drops punctuation and joins words with one dash', () => {
    expect(slugifyHeading('Put Rusu in a project!')).toBe('put-rusu-in-a-project');
    expect(slugifyHeading('  rusu init -- twice  ')).toBe('rusu-init-twice');
  });
});

describe('extractHeadings', () => {
  test('lists the headings below the title with their depth, their line and an id', () => {
    const markdown = ['Intro.', '', '## Install the command', '', '### On `Windows`', '', '## Upgrade'].join('\n');

    expect(extractHeadings(markdown)).toEqual([
      { id: 'install-the-command', title: 'Install the command', depth: 0, line: 3 },
      { id: 'on-windows', title: 'On Windows', depth: 1, line: 5 },
      { id: 'upgrade', title: 'Upgrade', depth: 0, line: 7 },
    ]);
  });

  test('gives a repeated heading an id of its own', () => {
    const markdown = ['## Usage', '', '## Usage', '', '## Usage'].join('\n');

    expect(extractHeadings(markdown).map(heading => heading.id)).toEqual(['usage', 'usage-1', 'usage-2']);
  });

  test('counts on until the id is free when a heading matches a numbered one', () => {
    const idsOf = (...titles: string[]) =>
      extractHeadings(titles.map(title => `## ${title}\n`).join('\n')).map(heading => heading.id);

    expect(idsOf('Steps', 'Steps', 'Steps 1')).toEqual(['steps', 'steps-1', 'steps-1-1']);
    expect(idsOf('Steps 1', 'Steps', 'Steps', 'Steps')).toEqual(['steps-1', 'steps', 'steps-2', 'steps-3']);
  });

  test('takes the text a reader sees, without the link, the emphasis or the closing hashes', () => {
    const markdown = ['## See [the docs](/reference) *now*', '', '## Closed ##'].join('\n');

    expect(extractHeadings(markdown).map(heading => [heading.id, heading.title])).toEqual([
      ['see-the-docs-now', 'See the docs now'],
      ['closed', 'Closed'],
    ]);
  });

  test('skips a heading line inside a code fence of either kind', () => {
    const markdown = ['## Real', '', '```', '## Backticks', '```', '', '~~~', '## Tildes', '~~~'].join('\n');

    expect(extractHeadings(markdown).map(heading => heading.title)).toEqual(['Real']);
  });

  test('reads a heading written with an underline', () => {
    expect(extractHeadings('Underlined\n----------\n').map(heading => heading.title)).toEqual(['Underlined']);
  });

  test('leaves out the first and the fifth level', () => {
    const markdown = ['# One', '', '## Two', '', '##### Five'].join('\n');

    expect(extractHeadings(markdown).map(heading => heading.title)).toEqual(['Two']);
  });

  test('names a heading without a letter or a digit', () => {
    expect(extractHeadings('## ???').map(heading => heading.id)).toEqual(['section']);
  });

  test('returns nothing for a page without headings', () => {
    expect(extractHeadings('Only a paragraph.')).toEqual([]);
  });
});
