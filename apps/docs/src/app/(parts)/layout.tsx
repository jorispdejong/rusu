import type { ReactNode } from 'react';

import { getOutlines } from '@/content-tree/tree';
import { Navigation } from '@/shell/navigation/navigation';
import { SectionTabs } from '@/shell/navigation/section-tabs';
import { PageFade } from '@/shell/page-fade';

interface PartsLayoutProps {
  children: ReactNode;
}

export default function PartsLayout({ children }: PartsLayoutProps) {
  const outlines = getOutlines();

  return (
    <PageFade>
      <SectionTabs outlines={outlines} />
      <div className='mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-5 sm:px-10 lg:flex-row'>
        <Navigation outlines={outlines} />
        <main className='flex min-w-0 flex-1'>{children}</main>
      </div>
    </PageFade>
  );
}
