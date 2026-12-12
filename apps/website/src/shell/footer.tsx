import { ExternalLink } from '@rusu/ui/external-link';
import { Logo } from '@rusu/ui/logo';
import { DOCS_URL } from '@rusu/utils/site-links';

import { GithubLink } from '@/shell/github-link';
import { BAR_LINK } from '@/shell/link-styles';
import { NavLink } from '@/shell/nav-link';
import { INSTALL_ROUTE, SITE_DESCRIPTION } from '@/shell/site';

export const Footer = () => (
  <footer className='mx-auto flex w-full max-w-[1440px] flex-col gap-9 px-5 pt-16 pb-14 sm:px-10 lg:px-16'>
    <div
      aria-hidden='true'
      className='h-1 shrink-0 animate-flow rounded-full bg-(image:--gradient-brand) bg-size-[200%_100%]'
    />
    <div className='flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between'>
      <div className='flex flex-wrap items-center gap-x-5 gap-y-2'>
        <Logo href='/' />
        <p className='text-[15px] leading-5 text-ink/65'>{SITE_DESCRIPTION}</p>
      </div>
      <nav aria-label='Footer' className='flex items-center gap-9 text-[15px] leading-5 font-semibold'>
        <NavLink href={INSTALL_ROUTE} className={BAR_LINK}>
          Install
        </NavLink>
        <ExternalLink href={DOCS_URL} className={BAR_LINK}>
          Docs
        </ExternalLink>
        <GithubLink />
      </nav>
    </div>
  </footer>
);
