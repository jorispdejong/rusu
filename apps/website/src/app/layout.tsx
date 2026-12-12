import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import '@rusu/ui/fonts';
import { WEBSITE_URL } from '@rusu/utils/site-links';

import { Header } from '@/shell/header';
import { SITE_DESCRIPTION, SITE_NAME } from '@/shell/site';

import './globals.css';

export const metadata: Metadata = {
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  metadataBase: new URL(WEBSITE_URL),
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang='en'>
      <body className='flex min-h-dvh flex-col'>
        <Header />
        <main className='flex flex-1 flex-col'>{children}</main>
      </body>
    </html>
  );
}
