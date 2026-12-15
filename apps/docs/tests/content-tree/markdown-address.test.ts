import { expect, test } from 'bun:test';

import { markdownAddressOf } from '@/content-tree/markdown-address';

test('names the address that serves the Markdown of a page', () => {
  expect(markdownAddressOf('/')).toBe('/index.md');
  expect(markdownAddressOf('/for-agents')).toBe('/for-agents.md');
  expect(markdownAddressOf('/for-agents/install')).toBe('/for-agents/install.md');
});
