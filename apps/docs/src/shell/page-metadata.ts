import type { Metadata } from 'next';

import { routeOfPart } from '@/content-tree/parts';
import type { DocPage } from '@/content-tree/types';
import { summaryOf } from '@/page/summary';

import { addressMetadata } from './address-metadata';
import { HIDDEN_SECTION, SECTIONS } from './sections';
import { SITE_DESCRIPTION } from './site';

const titleOf = (page: DocPage): string => {
  const section = [...SECTIONS, HIDDEN_SECTION].find(({ part }) => part === page.part);
  if (!section) return page.title;
  return page.route === routeOfPart(section.part) ? section.label : `${page.title} | ${section.label}`;
};

export const pageMetadata = (page: DocPage): Metadata => ({
  title: titleOf(page),
  description: summaryOf(page.body) ?? SITE_DESCRIPTION,
  ...addressMetadata(page.route),
});
