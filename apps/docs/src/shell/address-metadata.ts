import type { Metadata } from 'next';

import { DOCS_URL, absoluteUrl } from '@rusu/utils/site-links';

import { markdownAddressOf } from '@/content-tree/markdown-address';

import sharePicture from './share-picture.jpg';
import { SITE_NAME } from './site';

const SHARE_PICTURE_TEXT = 'The name "rusu" above the words "Docs for agents and humans", beside the mark of Rusu.';

export const OPEN_GRAPH = {
  type: 'website',
  siteName: SITE_NAME,
  images: [{ url: sharePicture.src, width: sharePicture.width, height: sharePicture.height, alt: SHARE_PICTURE_TEXT }],
} satisfies Metadata['openGraph'];

export function addressMetadata(route: string): Pick<Metadata, 'alternates' | 'openGraph'> {
  const url = absoluteUrl(DOCS_URL, route);
  return {
    alternates: { canonical: url, types: { 'text/markdown': absoluteUrl(DOCS_URL, markdownAddressOf(route)) } },
    openGraph: { ...OPEN_GRAPH, url },
  };
}
