import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';

import { cn } from '#class-names.ts';

const tokens = JSON.parse(readFileSync(new URL(import.meta.resolve('@rusu/brand/tokens.json')), 'utf8')) as {
  sizes: Record<string, unknown>;
};

test.each(Object.keys(tokens.sizes))('a colour leaves the text size %s in place', name => {
  expect(cn(`text-${name}`, 'text-ink')).toBe(`text-${name} text-ink`);
});

test.each(Object.keys(tokens.sizes))('the text size %s wins over an earlier size', name => {
  expect(cn('text-[20px]', `text-${name}`)).toBe(`text-${name}`);
});
