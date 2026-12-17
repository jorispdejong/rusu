import { GitHubLink } from '@rusu/ui/github-link';
import { Logo } from '@rusu/ui/logo';
import { ThemeSwitch } from '@rusu/ui/theme-switch';
import { GITHUB_URL } from '@rusu/utils/site-links';

import { getOutlines } from '@/content-tree/tree';

import { Menu } from './menu/menu';
import { SectionLinks } from './section-links';

export const Header = () => {
  const outlines = getOutlines();

  return (
    <header className='sticky top-0 z-40 h-(--site-header-height) border-b border-ink/8 bg-ground [view-transition-name:site-header]'>
      <div className='mx-auto flex h-full w-full max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr]'>
        <div className='flex'>
          <Logo href='/' />
        </div>
        <nav aria-label='Sections' className='hidden items-center gap-1 text-small leading-5 lg:flex'>
          <SectionLinks outlines={outlines} />
        </nav>
        <div className='hidden items-center justify-self-end gap-5 lg:flex'>
          <GitHubLink href={GITHUB_URL} />
          <ThemeSwitch />
        </div>
        <Menu outlines={outlines} />
      </div>
    </header>
  );
};
