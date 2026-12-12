import { getPage, getPages } from '@/content-tree/tree';

interface RawRouteContext {
  params: Promise<{ path?: string[] }>;
}

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return getPages().map(page => ({ path: page.slugs }));
}

export async function GET(_request: Request, { params }: RawRouteContext): Promise<Response> {
  const { path = [] } = await params;
  const page = getPage(path);

  return new Response(page?.source ?? 'Not found', {
    status: page ? 200 : 404,
    headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'X-Robots-Tag': 'noindex' },
  });
}
