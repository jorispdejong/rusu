import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import mark from '@rusu/brand/logo/mark.svg';
import tokens from '@rusu/brand/tokens.json';
import '@rusu/ui/fonts';
import { THEME_SCRIPT } from '@rusu/ui/theme-script';
import { DOCS_URL } from '@rusu/utils/site-links';

import { Navigation } from '@/navigation/navigation';
import { OPEN_GRAPH } from '@/shell/address-metadata';
import { Header } from '@/shell/header';
import { SITE_DESCRIPTION, SITE_NAME } from '@/shell/site';

import './globals.css';

export const metadata: Metadata = {
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  metadataBase: new URL(DOCS_URL),
  icons: { icon: { url: mark.src, type: 'image/svg+xml' } },
  openGraph: OPEN_GRAPH,
  twitter: { card: 'summary' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: tokens.colours.ground },
    { media: '(prefers-color-scheme: dark)', color: tokens.dark.ground },
  ],
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang='en' suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className='flex min-h-dvh flex-col'>
        <Header />
        <div className='mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-5 sm:px-10 lg:flex-row'>
          <Navigation />
          <main className='flex min-w-0 flex-1'>{children}</main>
        </div>
      </body>
    </html>
  );
}
