import { missingPage } from '@rusu/ui/not-found/missing-page';
import { DOCS_URL } from '@rusu/utils/site-links';

import { getPage, getPages } from '@/content-tree/tree';

interface RawRouteContext {
  params: Promise<{ path?: string[] }>;
}

export const dynamic = 'force-static';
export const dynamicParams = true;

export function generateStaticParams() {
  return getPages().map(page => ({ path: page.slugs }));
}

export async function GET(_request: Request, { params }: RawRouteContext): Promise<Response> {
  const { path = [] } = await params;
  const page = getPage(path);

  if (!page)
    return missingPage([
      `The docs of Rusu start at ${DOCS_URL}/index.md.`,
      `The pages for agents start at ${DOCS_URL}/for-agents.md.`,
    ]);

  return new Response(page.source, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'X-Robots-Tag': 'noindex' },
  });
}
