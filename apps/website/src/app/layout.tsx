import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import mark from '@rusu/brand/logo/mark-clear.svg';
import tokens from '@rusu/brand/tokens.json';
import '@rusu/ui/fonts';
import { THEME_SCRIPT } from '@rusu/ui/theme-script';
import { WEBSITE_URL } from '@rusu/utils/site-links';

import { Header } from '@/shell/header';
import { SITE_DESCRIPTION, SITE_NAME, SITE_SUMMARY } from '@/shell/site';

import './globals.css';

export const metadata: Metadata = {
  title: { default: `${SITE_NAME}, ${SITE_DESCRIPTION.toLowerCase()}`, template: `%s | ${SITE_NAME}` },
  description: SITE_SUMMARY,
  metadataBase: new URL(WEBSITE_URL),
  alternates: { canonical: '/' },
  icons: { icon: { url: mark.src, type: 'image/svg+xml' } },
  openGraph: { type: 'website', siteName: SITE_NAME, title: SITE_DESCRIPTION, description: SITE_SUMMARY, url: '/' },
  twitter: { card: 'summary_large_image', title: SITE_DESCRIPTION, description: SITE_SUMMARY },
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
      <body className='flex min-h-dvh flex-col antialiased'>
        <Header />
        {children}
      </body>
    </html>
  );
}
