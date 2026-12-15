import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';

const TOKEN_NAMESPACES = /^--(color|font|text)-/;

const declared = (css: string): string[] => [...css.matchAll(/^\s*(--[a-z0-9-]+):/gm)].map(match => match[1]!);

test('the theme registers every colour, typeface and text size of the brand tokens', () => {
  const tokens = readFileSync(new URL(import.meta.resolve('@rusu/brand/tokens.css')), 'utf8');
  const theme = readFileSync(new URL(import.meta.resolve('@rusu/ui/styles/theme.css')), 'utf8');

  const brandNames = [...new Set(declared(tokens))].filter(name => TOKEN_NAMESPACES.test(name));
  const themeNames = declared(theme).filter(name => TOKEN_NAMESPACES.test(name));

  expect(brandNames.length).toBeGreaterThan(0);
  expect(themeNames.sort()).toEqual(brandNames.sort());
});
