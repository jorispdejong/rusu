import { ExternalLink } from '@rusu/ui/external-link';
import { SiteHeader } from '@rusu/ui/site-header';
import { ThemeSwitch } from '@rusu/ui/theme-switch';
import { GITHUB_URL, WEBSITE_URL } from '@rusu/utils/site-links';

const SiteLinks = () => (
  <>
    <ExternalLink href={WEBSITE_URL}>Website</ExternalLink>
    <ExternalLink href={GITHUB_URL}>GitHub</ExternalLink>
  </>
);

export const Header = () => (
  <SiteHeader
    homeHref='/'
    menu={
      <>
        <SiteLinks />
        <ThemeSwitch isLabelled />
      </>
    }
  >
    <SiteLinks />
    <ThemeSwitch />
  </SiteHeader>
);
