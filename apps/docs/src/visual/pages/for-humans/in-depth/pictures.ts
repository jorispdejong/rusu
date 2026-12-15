import type { ReactNode } from 'react';

import { ADD_TO_PROJECT_PICTURES } from './add-to-project-pictures';
import { FIRST_PAGE_PICTURES } from './first-page-pictures';
import { INSTALLATION_PICTURES } from './installation-pictures';
import { MAINTAINING_PICTURES } from './maintaining-it-pictures';
import { USING_PICTURES } from './using-it-pictures';
import { HOLDS_PICTURES } from './what-a-project-holds-pictures';

const PICTURE_BY_ROUTE: Record<string, ReactNode> = {
  ...FIRST_PAGE_PICTURES,
  ...HOLDS_PICTURES,
  ...USING_PICTURES,
  ...MAINTAINING_PICTURES,
  ...INSTALLATION_PICTURES,
  ...ADD_TO_PROJECT_PICTURES,
};

export function pictureOf(route: string): ReactNode {
  const picture = PICTURE_BY_ROUTE[route];
  if (!picture) throw new Error(`An In depth list names ${route}, which has no picture`);
  return picture;
}

export function picturedRoutes(): string[] {
  return Object.keys(PICTURE_BY_ROUTE);
}
