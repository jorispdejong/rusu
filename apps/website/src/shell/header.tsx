import { ExternalLink } from '@rusu/ui/external-link';
import { SiteHeader } from '@rusu/ui/site-header';
import { ThemeSwitch } from '@rusu/ui/theme-switch';
import { DOCS_URL, GITHUB_URL } from '@rusu/utils/site-links';

import { BAR_LINK, MENU_LINK } from '@/shell/link-styles';
import { NavLink } from '@/shell/nav-link';
import { INSTALL_ROUTE } from '@/shell/site';

const Menu = () => (
  <>
    <NavLink href='/' className={MENU_LINK}>
      Home
    </NavLink>
    <NavLink href={INSTALL_ROUTE} className={MENU_LINK}>
      Install
    </NavLink>
    <ExternalLink href={DOCS_URL} className={MENU_LINK}>
      Docs
    </ExternalLink>
    <ExternalLink href={GITHUB_URL} className={MENU_LINK}>
      GitHub
    </ExternalLink>
    <ThemeSwitch isLabelled className={MENU_LINK} />
  </>
);

export const Header = () => (
  <SiteHeader homeHref='/' menu={<Menu />}>
    <NavLink href={INSTALL_ROUTE} className={BAR_LINK}>
      Install
    </NavLink>
    <ExternalLink href={DOCS_URL} className={BAR_LINK}>
      Docs
    </ExternalLink>
    <ThemeSwitch />
  </SiteHeader>
);
