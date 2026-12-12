import Link from 'next/link';

import { ExternalLink } from '@rusu/ui/external-link';
import { DOCS_URL } from '@rusu/utils/site-links';

import { INSTALL_ROUTE, SITE_DESCRIPTION } from '@/shell/site';

export const Home = () => (
  <section className='mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center gap-8 px-5 py-24 text-center sm:px-10'>
    <h1 className='font-display text-[40px] leading-[1.05] tracking-[-0.04em] sm:text-[64px]'>{SITE_DESCRIPTION}</h1>
    <div className='flex items-center gap-6 text-[15px] font-semibold'>
      <Link href={INSTALL_ROUTE}>Install</Link>
      <ExternalLink href={DOCS_URL}>Docs</ExternalLink>
    </div>
  </section>
);
