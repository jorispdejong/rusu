import { describe, expect, test } from 'bun:test';

import { buildTree, outlineOf } from '@/content-tree/build-tree';

const FILES = [
  { path: '02-reference/index.md', source: '# Reference\n\nEvery command.\n' },
  { path: 'index.md', source: '# Field guide\n\nWelcome.\n' },
  { path: '02-reference/02-upgrade.md', source: '# Upgrade\n' },
  { path: '01-install.md', source: '# Install\n\n## Steps\n\nRun it.\n' },
  { path: '02-reference/01-init.md', source: '# Init\n' },
  { path: 'notes.txt', source: 'not a page' },
];

describe('buildTree', () => {
  test('orders the pages by the number before each name, depth first', () => {
    const tree = buildTree(FILES);

    expect(tree.pages.map(page => page.route)).toEqual([
      '/',
      '/install',
      '/reference',
      '/reference/init',
      '/reference/upgrade',
    ]);
  });

  test('takes the title from the first line and leaves it out of the body', () => {
    const install = buildTree(FILES).byRoute.get('/install');

    expect(install?.title).toBe('Install');
    expect(install?.body).toBe('## Steps\n\nRun it.');
    expect(install?.source).toBe('# Install\n\n## Steps\n\nRun it.\n');
  });

  test('links each page to its parent and its children', () => {
    const tree = buildTree(FILES);

    expect(tree.byRoute.get('/reference/init')?.parent).toEqual({ title: 'Reference', route: '/reference' });
    expect(tree.byRoute.get('/install')?.parent).toEqual({ title: 'Field guide', route: '/' });
    expect(tree.root.parent).toBeNull();
    expect(outlineOf(tree.root)).toEqual({
      title: 'Field guide',
      route: '/',
      children: [
        { title: 'Install', route: '/install', children: [] },
        {
          title: 'Reference',
          route: '/reference',
          children: [
            { title: 'Init', route: '/reference/init', children: [] },
            { title: 'Upgrade', route: '/reference/upgrade', children: [] },
          ],
        },
      ],
    });
  });

  test('orders a page numbered ten after a page numbered two', () => {
    const files = [
      { path: 'index.md', source: '# Home\n' },
      { path: '10-last.md', source: '# Last\n' },
      { path: '2-second.md', source: '# Second\n' },
      { path: '01-first.md', source: '# First\n' },
    ];

    expect(buildTree(files).pages.map(page => page.route)).toEqual(['/', '/first', '/second', '/last']);
  });

  test('reads a file saved with a byte-order mark and Windows line ends', () => {
    const root = buildTree([{ path: 'index.md', source: '\uFEFF# Home\r\n\r\nWelcome.\r\n' }]).root;

    expect(root.title).toBe('Home');
    expect(root.body).toBe('Welcome.');
    expect(root.source).toBe('# Home\n\nWelcome.\n');
  });

  test('refuses a page without a title', () => {
    expect(() => buildTree([{ path: 'index.md', source: 'No heading here.\n' }])).toThrow('index.md');
  });

  test('refuses a content folder without an index', () => {
    expect(() => buildTree([{ path: 'install.md', source: '# Install\n' }])).toThrow('index.md');
  });

  test('refuses a page whose folder has no index', () => {
    const files = [
      { path: 'index.md', source: '# Home\n' },
      { path: 'reference/init.md', source: '# Init\n' },
    ];

    expect(() => buildTree(files)).toThrow('/reference/init');
  });

  test('refuses two files that make one page', () => {
    const files = [
      { path: 'index.md', source: '# Home\n' },
      { path: '01-install.md', source: '# Install\n' },
      { path: '02-install.md', source: '# Install again\n' },
    ];

    expect(() => buildTree(files)).toThrow('/install');
  });
});
