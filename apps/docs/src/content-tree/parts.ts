import { PARTS, type Part } from './types';

const PART_AT_ROOT: Part = 'for-agents';

export function partOf(slugs: string[]): Part {
  return PARTS.find(part => part === slugs[0]) ?? PART_AT_ROOT;
}

export function partOfPath(pathname: string): Part {
  return partOf(pathname.split('/').filter(Boolean));
}

export function routeOfPart(part: Part): string {
  return part === PART_AT_ROOT ? '/' : `/${part}`;
}
