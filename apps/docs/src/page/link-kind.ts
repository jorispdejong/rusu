export type LinkKind = 'in-page' | 'in-site' | 'external';

const IN_PAGE = /^#/;
const OTHER_SITE = /^([a-z][a-z0-9+.-]*:|\/\/)/i;

export function linkKind(href: string): LinkKind {
  if (IN_PAGE.test(href)) return 'in-page';
  if (OTHER_SITE.test(href)) return 'external';
  return 'in-site';
}
