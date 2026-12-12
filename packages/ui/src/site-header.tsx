import type { ReactNode } from 'react';

import { Logo } from '#logo.tsx';

interface SiteHeaderProps {
  homeHref: string;
  children: ReactNode;
}

export const SiteHeader = ({ homeHref, children }: SiteHeaderProps) => (
  <header>
    <div className='mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-5 py-5 sm:px-10 lg:px-16 lg:py-7'>
      <Logo href={homeHref} />
      <nav aria-label='Main' className='flex items-center gap-6 text-[15px] leading-5 font-semibold sm:gap-10'>
        {children}
      </nav>
    </div>
  </header>
);
