export function markdownAddressOf(route: string): string {
  return route === '/' ? '/index.md' : `${route}.md`;
}
