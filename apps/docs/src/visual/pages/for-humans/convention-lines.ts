import type { SheetLine } from '@/figure/drawings/sheet';

export const CONVENTION_MOMENTS = {
  testing: { moment: 'testing a flow', file: 'testing.md' },
  issues: { moment: 'tracking work', file: 'issues.md' },
  release: { moment: 'releasing', file: 'release.md' },
} as const;

const linkOf = (convention: keyof typeof CONVENTION_MOMENTS): SheetLine => {
  const { moment, file } = CONVENTION_MOMENTS[convention];
  return { kind: 'link', text: `when ${moment}, read ${file}` };
};

export const CONVENTIONS_HEADING: SheetLine = { kind: 'name', text: 'Conventions' };

export const TESTING_LINK = linkOf('testing');

export const ISSUES_LINK = linkOf('issues');

export const RELEASE_LINK = linkOf('release');
