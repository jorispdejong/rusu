'use client';

import type { ReactNode } from 'react';

import { cn } from '#class-names.ts';
import { Logo } from '#logo.tsx';
import { SiteMenu } from '#site-menu.tsx';
import { useIsScrolled } from '#use-is-scrolled.ts';

interface SiteHeaderProps {
  homeHref: string;
  menu: ReactNode;
  children: ReactNode;
}

export const SiteHeader = ({ homeHref, menu, children }: SiteHeaderProps) => {
  const { isScrolled } = useIsScrolled();

  return (
    <header className='pointer-events-none sticky top-0 z-40 h-(--site-header-height)'>
      <div
        className={cn(
          'pointer-events-auto relative h-full transition-[height] duration-300 ease-out',
          isScrolled && 'lg:h-[68px]',
        )}
      >
        <div
          aria-hidden='true'
          className={cn(
            'absolute inset-0 border-b border-ink/8 bg-ground/80 backdrop-blur-xl transition-opacity duration-300',
            isScrolled ? 'opacity-100' : 'opacity-0',
          )}
        />
        <div className='relative mx-auto flex h-full w-full max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-10 lg:px-16'>
          <Logo href={homeHref} />
          <nav aria-label='Main' className='hidden items-center gap-10 text-[15px] leading-5 font-semibold sm:flex'>
            {children}
          </nav>
          <SiteMenu homeHref={homeHref}>{menu}</SiteMenu>
        </div>
      </div>
    </header>
  );
};
