import { describe, expect, test } from 'bun:test';

import { linkKind } from '@/page/link-kind';

describe('linkKind', () => {
  test('keeps a path and a relative address inside the site', () => {
    expect(linkKind('/install')).toBe('in-site');
    expect(linkKind('install')).toBe('in-site');
    expect(linkKind('./reference/init')).toBe('in-site');
    expect(linkKind('/install#by-hand')).toBe('in-site');
  });

  test('keeps a fragment inside the page', () => {
    expect(linkKind('#by-hand')).toBe('in-page');
  });

  test('sends an address with a scheme or two leading slashes to another site', () => {
    expect(linkKind('https://rusu.app')).toBe('external');
    expect(linkKind('HTTP://example.com')).toBe('external');
    expect(linkKind('mailto:someone@example.com')).toBe('external');
    expect(linkKind('//example.com/path')).toBe('external');
  });
});
