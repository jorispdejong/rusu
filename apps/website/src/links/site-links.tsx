import { ExternalLink } from '@rusu/ui/external-link';
import { DOCS_URL } from '@rusu/utils/site-links';

import { ArrowLink } from '@/links/arrow-link';
import { INSTALL_ROUTE } from '@/shell/site';

interface SiteLinksProps {
  linkClassName: string;
}

export const SiteLinks = ({ linkClassName }: SiteLinksProps) => (
  <div className='flex items-center gap-7 pl-6 text-[16px] leading-[22px]'>
    <ArrowLink href={INSTALL_ROUTE} className={linkClassName}>
      Install
    </ArrowLink>
    <ExternalLink href={DOCS_URL} className={linkClassName}>
      Docs
    </ExternalLink>
  </div>
);
