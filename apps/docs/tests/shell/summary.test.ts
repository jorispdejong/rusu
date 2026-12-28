import { describe, expect, test } from 'bun:test';

import { summaryOf } from '@/shell/summary';

describe('summaryOf', () => {
  test('reads the first paragraph as plain text', () => {
    expect(summaryOf('The `rusu` command is [one program](/a).\n\n## Next\n\nMore.')).toBe(
      'The rusu command is one program.',
    );
  });

  test('keeps whole sentences within 200 characters', () => {
    const long = `${'word '.repeat(30)}end.`;
    expect(summaryOf(`Short start. ${long} ${long}`)).toBe(`Short start. ${long}`);
  });

  test('keeps a first sentence that is longer than the limit', () => {
    const long = `${'word '.repeat(60)}end.`;
    expect(summaryOf(`${long} Short end.`)).toBe(long);
  });

  test('finds nothing on a page without a paragraph', () => {
    expect(summaryOf('## Only a heading')).toBeNull();
  });
});
