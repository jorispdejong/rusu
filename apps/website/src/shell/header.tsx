import { ExternalLink } from '@rusu/ui/external-link';
import { SiteHeader } from '@rusu/ui/site-header';
import { DOCS_URL } from '@rusu/utils/site-links';

import { NavLink } from '@/shell/nav-link';
import { INSTALL_ROUTE } from '@/shell/site';
import { ThemeIcon } from '@/shell/theme-icon';

export const Header = () => (
  <SiteHeader homeHref='/'>
    <NavLink href={INSTALL_ROUTE}>Install</NavLink>
    <ExternalLink href={DOCS_URL} className='rounded-sm transition-colors hover:text-blue'>
      Docs
    </ExternalLink>
    <ThemeIcon />
  </SiteHeader>
);
