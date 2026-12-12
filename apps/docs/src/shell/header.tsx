import { ExternalLink } from '@rusu/ui/external-link';
import { SiteHeader } from '@rusu/ui/site-header';
import { GITHUB_URL, WEBSITE_URL } from '@rusu/utils/site-links';

export const Header = () => (
  <SiteHeader homeHref='/'>
    <ExternalLink href={WEBSITE_URL}>Website</ExternalLink>
    <ExternalLink href={GITHUB_URL}>GitHub</ExternalLink>
  </SiteHeader>
);
