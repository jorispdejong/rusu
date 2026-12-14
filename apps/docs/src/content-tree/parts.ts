import type { Part } from './types';

const TOP_SLUG_BY_PART: Record<Exclude<Part, 'main'>, string> = {
  works: 'for-humans',
  surface: 'surface',
};

const PART_BY_TOP_SLUG = new Map<string, Part>(
  Object.entries(TOP_SLUG_BY_PART).map(([part, slug]) => [slug, part as Part]),
);

export function partOf(slugs: string[]): Part {
  return PART_BY_TOP_SLUG.get(slugs[0] ?? '') ?? 'main';
}

export function partOfPath(pathname: string): Part {
  return partOf(pathname.split('/').filter(Boolean));
}

export function routeOfPart(part: Part): string {
  return part === 'main' ? '/' : `/${TOP_SLUG_BY_PART[part]}`;
}
