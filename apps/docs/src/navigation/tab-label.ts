import type { PageRef } from '@/content-tree/types';

const SHORT_LABELS = new Map([
  ['/for-humans/what-a-project-holds', 'Components'],
  ['/for-humans/using-it', 'Usage'],
  ['/for-humans/maintaining-it', 'Maintenance'],
  ['/for-humans/a-session', 'Session'],
  ['/for-humans/library', 'Library'],
  ['/ideas', 'Overview'],
]);

export function tabLabelOf(section: PageRef): string {
  return SHORT_LABELS.get(section.route) ?? section.title;
}
