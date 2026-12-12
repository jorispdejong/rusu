import Link from 'next/link';

import { ExternalLink } from '@rusu/ui/external-link';
import { SiteHeader } from '@rusu/ui/site-header';
import { DOCS_URL } from '@rusu/utils/site-links';

import { INSTALL_ROUTE } from '@/shell/site';

export const Header = () => (
  <SiteHeader homeHref='/'>
    <Link href={INSTALL_ROUTE}>Install</Link>
    <ExternalLink href={DOCS_URL}>Docs</ExternalLink>
  </SiteHeader>
);
