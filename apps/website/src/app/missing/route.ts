import { missingPage } from '@rusu/ui/not-found/missing-page';
import { DOCS_URL, WEBSITE_URL } from '@rusu/utils/site-links';

export const dynamic = 'force-static';

export function GET(): Response {
  return missingPage([
    `The website of Rusu is at ${WEBSITE_URL}.`,
    `To add Rusu to a project, read ${DOCS_URL}/for-agents.`,
  ]);
}
