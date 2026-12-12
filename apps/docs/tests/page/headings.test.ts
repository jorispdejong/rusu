import { describe, expect, test } from 'bun:test';

import { extractHeadings, slugifyHeading } from '@/page/headings';

describe('slugifyHeading', () => {
  test('lowercases, drops punctuation and joins words with one dash', () => {
    expect(slugifyHeading('Put Rusu in a project!')).toBe('put-rusu-in-a-project');
    expect(slugifyHeading('  rusu init -- twice  ')).toBe('rusu-init-twice');
  });
});

describe('extractHeadings', () => {
  test('lists the headings below the title with their depth from the shallowest', () => {
    const markdown = ['Intro.', '', '## Install the command', '', '### On `Windows`', '', '## Upgrade'].join('\n');

    expect(extractHeadings(markdown)).toEqual([
      { id: 'install-the-command', title: 'Install the command', depth: 0 },
      { id: 'on-windows', title: 'On Windows', depth: 1 },
      { id: 'upgrade', title: 'Upgrade', depth: 0 },
    ]);
  });

  test('skips a heading line inside a code fence', () => {
    const markdown = ['## Real', '', '```', '## Not a heading', '```'].join('\n');

    expect(extractHeadings(markdown).map(heading => heading.title)).toEqual(['Real']);
  });

  test('returns nothing for a page without headings', () => {
    expect(extractHeadings('Only a paragraph.')).toEqual([]);
  });
});
