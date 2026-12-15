import type { ReactNode } from 'react';

import { Navigation } from '@/navigation/navigation';

interface PartsLayoutProps {
  children: ReactNode;
}

export default function PartsLayout({ children }: PartsLayoutProps) {
  return (
    <div className='mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-5 sm:px-10 lg:flex-row'>
      <Navigation />
      <main className='flex min-w-0 flex-1'>{children}</main>
    </div>
  );
}
