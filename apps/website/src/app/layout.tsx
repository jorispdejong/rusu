import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import appleIcon from '@rusu/brand/logo/apple-icon.png';
import mark from '@rusu/brand/logo/mark-clear.svg';
import tokens from '@rusu/brand/tokens.json';
import '@rusu/ui/fonts';
import { SCRIPT_FAILURE_WATCH } from '@rusu/ui/script-failure';
import { THEME_SCRIPT } from '@rusu/ui/theme-script';
import { WEBSITE_URL } from '@rusu/utils/site-links';

import { Header } from '@/shell/header';
import { SITE_DESCRIPTION, SITE_NAME, SITE_SUMMARY } from '@/shell/site';

import './globals.css';

export const metadata: Metadata = {
  title: { default: `${SITE_NAME} | ${SITE_DESCRIPTION}`, template: `%s | ${SITE_NAME}` },
  description: SITE_SUMMARY,
  metadataBase: new URL(WEBSITE_URL),
  icons: { icon: { url: mark.src, type: 'image/svg+xml' }, apple: appleIcon.src },
  openGraph: { type: 'website', siteName: SITE_NAME, title: SITE_DESCRIPTION, description: SITE_SUMMARY, url: '/' },
  twitter: { card: 'summary_large_image' },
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
        <script dangerouslySetInnerHTML={{ __html: `${THEME_SCRIPT};${SCRIPT_FAILURE_WATCH}` }} />
      </head>
      <body className='flex min-h-dvh flex-col antialiased'>
        <Header />
        {children}
      </body>
    </html>
  );
}
