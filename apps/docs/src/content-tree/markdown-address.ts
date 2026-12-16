export function markdownAddressOf(route: string): string {
  return route === '/' ? '/index.md' : `${route}.md`;
}

export function pageAddressOf(address: string): string {
  return address.replace(/^\/index\.md(?=#|$)/, '/').replace(/\.md(?=#|$)/, '');
}
