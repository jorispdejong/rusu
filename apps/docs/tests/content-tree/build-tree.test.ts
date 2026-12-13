import { describe, expect, test } from 'bun:test';

import { buildTree, neighboursOf, outlineOf, outlinesOf } from '@/content-tree/build-tree';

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

  test('refuses a page without a title in Inside Rusu too', () => {
    const files = [
      { path: 'index.md', source: '# Home\n' },
      { path: '90-inside/index.md', source: 'Figures.\n' },
    ];

    expect(() => buildTree(files)).toThrow('90-inside/index.md');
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

const PARTED_FILES = [
  { path: 'index.md', source: '# Field guide\n' },
  { path: '01-install.md', source: '# Install\n' },
  { path: '02-reference/index.md', source: '# Reference\n' },
  { path: '02-reference/01-init.md', source: '# Init\n' },
  { path: '80-how-rusu-works/index.md', source: '# How Rusu works\n' },
  { path: '80-how-rusu-works/01-a-plan.md', source: '# A plan\n' },
  { path: '90-inside/index.md', source: '# Inside Rusu\n' },
  { path: '90-inside/01-planning/index.md', source: '# Planning\n' },
  { path: '90-inside/01-planning/01-session.md', source: '# Session\n' },
  { path: '90-inside/02-install.md', source: '# The install\n' },
];

const routesOf = (refs: Array<{ route: string } | null>) => refs.map(ref => ref?.route ?? null);

describe('the parts of the docs', () => {
  test('puts the pages at /inside and under it in Inside Rusu, and every other page in the main part', () => {
    const tree = buildTree(PARTED_FILES);

    expect(tree.pages.map(page => [page.route, page.part])).toEqual([
      ['/', 'main'],
      ['/install', 'main'],
      ['/reference', 'main'],
      ['/reference/init', 'main'],
      ['/how-rusu-works', 'works'],
      ['/how-rusu-works/a-plan', 'works'],
      ['/inside', 'inside'],
      ['/inside/planning', 'inside'],
      ['/inside/planning/session', 'inside'],
      ['/inside/install', 'inside'],
    ]);
  });

  test('keeps a main page whose name only starts with inside in the main part', () => {
    const tree = buildTree([
      { path: 'index.md', source: '# Home\n' },
      { path: '01-insider.md', source: '# Insider\n' },
    ]);

    expect(tree.byRoute.get('/insider')?.part).toBe('main');
  });

  test('never leads from the last main page into Inside Rusu', () => {
    const tree = buildTree(PARTED_FILES);
    const lastMain = tree.byRoute.get('/reference/init');
    if (!lastMain) throw new Error('missing page');

    expect(routesOf(Object.values(neighboursOf(tree, lastMain)))).toEqual(['/reference', null]);
  });

  test('never leads from the first page of Inside Rusu back to a main page', () => {
    const tree = buildTree(PARTED_FILES);
    const inside = tree.byRoute.get('/inside');
    if (!inside) throw new Error('missing page');

    expect(routesOf(Object.values(neighboursOf(tree, inside)))).toEqual([null, '/inside/planning']);
  });

  test('walks Inside Rusu depth first', () => {
    const tree = buildTree(PARTED_FILES);
    const session = tree.byRoute.get('/inside/planning/session');
    if (!session) throw new Error('missing page');

    expect(neighboursOf(tree, session)).toEqual({
      previous: { title: 'Planning', route: '/inside/planning' },
      next: { title: 'The install', route: '/inside/install' },
    });
  });

  test('outlines each part as its top page followed by the children of that page', () => {
    expect(outlinesOf(buildTree(PARTED_FILES))).toEqual({
      main: [
        { title: 'Field guide', route: '/', children: [] },
        { title: 'Install', route: '/install', children: [] },
        {
          title: 'Reference',
          route: '/reference',
          children: [{ title: 'Init', route: '/reference/init', children: [] }],
        },
      ],
      works: [
        { title: 'Overview', route: '/how-rusu-works', children: [] },
        { title: 'A plan', route: '/how-rusu-works/a-plan', children: [] },
      ],
      inside: [
        { title: 'Overview', route: '/inside', children: [] },
        {
          title: 'Planning',
          route: '/inside/planning',
          children: [{ title: 'Session', route: '/inside/planning/session', children: [] }],
        },
        { title: 'The install', route: '/inside/install', children: [] },
      ],
    });
  });

  test('outlines no Inside Rusu while the docs hold no page at /inside', () => {
    expect(outlinesOf(buildTree(FILES)).inside).toEqual([]);
  });

  test('outlines no How Rusu Works while the docs hold no page at /how-rusu-works', () => {
    expect(outlinesOf(buildTree(FILES)).works).toEqual([]);
  });

  test('keeps previous and next of How Rusu Works inside it', () => {
    const tree = buildTree(PARTED_FILES);
    const last = tree.byRoute.get('/how-rusu-works/a-plan');
    if (!last) throw new Error('missing page');

    expect(routesOf(Object.values(neighboursOf(tree, last)))).toEqual(['/how-rusu-works', null]);
  });
});
