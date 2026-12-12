export const WEBSITE_URL = 'https://rusu.app';

export const DOCS_URL = 'https://docs.rusu.app';

export const GITHUB_URL = 'https://github.com/jorispdejong/rusu';

export const absoluteUrl = (siteUrl: string, path: string): string => (path === '/' ? siteUrl : `${siteUrl}${path}`);
