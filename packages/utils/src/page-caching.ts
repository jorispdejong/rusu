export const PAGE_CACHING = [
  {
    source: '/((?!_next/).*)',
    headers: [{ key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }],
  },
];
