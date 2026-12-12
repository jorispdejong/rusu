import type { ReactNode } from 'react';

import { Logo } from '#logo/logo.tsx';

interface SiteHeaderProps {
  homeHref: string;
  children: ReactNode;
}

export const SiteHeader = ({ homeHref, children }: SiteHeaderProps) => (
  <header className='border-b border-ink/10'>
    <div className='mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-10'>
      <Logo href={homeHref} />
      <nav aria-label='Main' className='flex items-center gap-6 text-[15px] font-semibold'>
        {children}
      </nav>
    </div>
  </header>
);
