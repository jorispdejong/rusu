import { expect, test } from 'bun:test';

import { markdownAddressOf, pageAddressOf } from '@/content-tree/markdown-address';

test('names the address that serves the Markdown of a page', () => {
  expect(markdownAddressOf('/')).toBe('/index.md');
  expect(markdownAddressOf('/for-agents')).toBe('/for-agents.md');
  expect(markdownAddressOf('/for-agents/install')).toBe('/for-agents/install.md');
});

test('leads from the Markdown of a page to the page', () => {
  expect(pageAddressOf('/index.md')).toBe('/');
  expect(pageAddressOf('/for-agents/install.md')).toBe('/for-agents/install');
  expect(pageAddressOf('/for-agents/install.md#install-it')).toBe('/for-agents/install#install-it');
});

test('keeps an address that names no Markdown', () => {
  expect(pageAddressOf('/for-agents/install')).toBe('/for-agents/install');
  expect(pageAddressOf('/for-humans/add-to-project#every-file')).toBe('/for-humans/add-to-project#every-file');
});
