import { PARTS, type Part } from './types';

export function partOf(slugs: string[]): Part | null {
  return PARTS.find(part => part === slugs[0]) ?? null;
}

export function partOfPath(pathname: string): Part | null {
  return partOf(pathname.split('/').filter(Boolean));
}

export function routeOfPart(part: Part): string {
  return `/${part}`;
}
