import { ExternalLink } from '@rusu/ui/external-link';
import { Logo } from '@rusu/ui/logo';
import { SiteMenu } from '@rusu/ui/site-menu';
import { ThemeSwitch } from '@rusu/ui/theme-switch';
import { GITHUB_URL } from '@rusu/utils/site-links';

import { GitHubLink } from './github-link';
import { SectionLinks } from './section-links';

export const Header = () => (
  <header className='sticky top-0 z-40 h-(--site-header-height) border-b border-ink/8 bg-ground/80 backdrop-blur-xl [view-transition-name:site-header]'>
    <div className='mx-auto flex h-full w-full max-w-[1440px] items-center justify-between gap-6 px-5 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:px-10'>
      <div className='flex'>
        <Logo href='/' />
      </div>
      <nav aria-label='Sections' className='hidden items-center gap-1 text-small leading-5 sm:flex'>
        <SectionLinks isTabs />
      </nav>
      <div className='hidden items-center justify-self-end gap-5 sm:flex'>
        <GitHubLink />
        <ThemeSwitch />
      </div>
      <SiteMenu homeHref='/'>
        <SectionLinks />
        <ExternalLink href={GITHUB_URL}>GitHub</ExternalLink>
        <ThemeSwitch isLabelled />
      </SiteMenu>
    </div>
  </header>
);
