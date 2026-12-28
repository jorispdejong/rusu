import type { Metadata } from 'next';

import { PART_LABELS, routeOfPart } from '@/content-tree/parts';
import type { DocPage } from '@/content-tree/types';

import { addressMetadata } from './address-metadata';
import { SITE_DESCRIPTION } from './site';
import { summaryOf } from './summary';

const titleOf = (page: DocPage): string => {
  if (!page.part) return page.title;
  const label = PART_LABELS[page.part];
  return page.route === routeOfPart(page.part) ? label : `${page.title} | ${label}`;
};

export const pageMetadata = (page: DocPage): Metadata => ({
  title: titleOf(page),
  description: summaryOf(page.body) ?? SITE_DESCRIPTION,
  ...addressMetadata(page.route),
});
