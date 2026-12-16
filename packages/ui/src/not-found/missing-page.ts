export const missingPage = (waysOn: string[]): Response =>
  new Response(['# Page not found', 'This address does not exist.', ...waysOn].join('\n\n') + '\n', {
    status: 404,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'X-Robots-Tag': 'noindex',
      Vary: 'Accept',
      'Cache-Control': 'no-store',
    },
  });
