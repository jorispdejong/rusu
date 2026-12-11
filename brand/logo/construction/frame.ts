import { SETTINGS } from '#logo/mark/settings.ts';

export function frame(inner: string): string {
  const v = SETTINGS.view;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="${-v} ${-v} ${2 * v} ${2 * v}">${inner}</svg>`;
}
