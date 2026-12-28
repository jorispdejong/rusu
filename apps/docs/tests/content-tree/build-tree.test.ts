import { describe, expect, test } from 'bun:test';

import { buildTree, neighboursOf, outlineOf, outlinesOf } from '@/content-tree/build-tree';

const FILES = [
  { path: '01-for-agents/02-reference/index.md', source: '# Reference\n\nEvery command.\n' },
  { path: 'index.md', source: '# Home\n' },
  { path: '01-for-agents/index.md', source: '# Field guide\n\nWelcome.\n' },
  { path: '01-for-agents/02-reference/02-upgrade.md', source: '# Upgrade\n' },
  { path: '01-for-agents/01-install.md', source: '# Install\n\n## Steps\n\nRun it.\n' },
  { path: '01-for-agents/02-reference/01-init.md', source: '# Init\n' },
  { path: 'notes.txt', source: 'not a page' },
];

describe('buildTree', () => {
  test('orders the pages by the number before each name, depth first', () => {
    const tree = buildTree(FILES);

    expect(tree.pages.map(page => page.route)).toEqual([
      '/',
      '/for-agents',
      '/for-agents/install',
      '/for-agents/reference',
      '/for-agents/reference/init',
      '/for-agents/reference/upgrade',
    ]);
  });

  test('takes the title from the first line and leaves it out of the body', () => {
    const install = buildTree(FILES).byRoute.get('/for-agents/install');

    expect(install?.title).toBe('Install');
    expect(install?.body).toBe('## Steps\n\nRun it.');
    expect(install?.source).toBe('# Install\n\n## Steps\n\nRun it.\n');
  });

  test('links each page to its parent and its children', () => {
    const tree = buildTree(FILES);

    expect(tree.byRoute.get('/for-agents/reference/init')?.parent).toEqual({
      title: 'Reference',
      route: '/for-agents/reference',
    });
    expect(tree.byRoute.get('/for-agents')?.parent).toEqual({ title: 'Home', route: '/' });
    expect(tree.root.parent).toBeNull();
    expect(tree.root.children.map(outlineOf)).toEqual([
      {
        title: 'Field guide',
        route: '/for-agents',
        children: [
          { title: 'Install', route: '/for-agents/install', children: [] },
          {
            title: 'Reference',
            route: '/for-agents/reference',
            children: [
              { title: 'Init', route: '/for-agents/reference/init', children: [] },
              { title: 'Upgrade', route: '/for-agents/reference/upgrade', children: [] },
            ],
          },
        ],
      },
    ]);
  });

  test('orders a page numbered ten after a page numbered two', () => {
    const files = [
      { path: 'index.md', source: '# Home\n' },
      { path: 'for-agents/index.md', source: '# Top\n' },
      { path: 'for-agents/10-last.md', source: '# Last\n' },
      { path: 'for-agents/2-second.md', source: '# Second\n' },
      { path: 'for-agents/01-first.md', source: '# First\n' },
    ];

    expect(buildTree(files).pages.map(page => page.route)).toEqual([
      '/',
      '/for-agents',
      '/for-agents/first',
      '/for-agents/second',
      '/for-agents/last',
    ]);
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

  test('refuses a page whose folder has no page, and names both files that can be one', () => {
    const files = [
      { path: 'index.md', source: '# Home\n' },
      { path: 'for-agents/reference/init.md', source: '# Init\n' },
    ];

    expect(() => buildTree(files)).toThrow(
      'The folder of /for-agents/reference/init has an index.md inside it or a file with its name beside it',
    );
  });

  test('refuses a page without a title for humans too', () => {
    const files = [
      { path: 'index.md', source: '# Home\n' },
      { path: '80-for-humans/index.md', source: 'Figures.\n' },
    ];

    expect(() => buildTree(files)).toThrow('80-for-humans/index.md');
  });

  test('refuses two files that make one page', () => {
    const files = [
      { path: 'index.md', source: '# Home\n' },
      { path: '01-install.md', source: '# Install\n' },
      { path: '02-install.md', source: '# Install again\n' },
    ];

    expect(() => buildTree(files)).toThrow('/install');
  });

  test('refuses a page that stands in no part', () => {
    const files = [
      { path: 'index.md', source: '# Home\n' },
      { path: '01-install.md', source: '# Install\n' },
    ];

    expect(() => buildTree(files)).toThrow('/install');
  });

  test('refuses a page whose name only starts with the name of a part', () => {
    const files = [
      { path: 'index.md', source: '# Home\n' },
      { path: '01-for-humans-and-agents.md', source: '# Workshop\n' },
    ];

    expect(() => buildTree(files)).toThrow('/for-humans-and-agents');
  });
});

const PARTED_FILES = [
  { path: 'index.md', source: '# Home\n' },
  { path: '01-for-agents/index.md', source: '# Field guide\n' },
  { path: '01-for-agents/01-install.md', source: '# Install\n' },
  { path: '01-for-agents/02-reference/index.md', source: '# Reference\n' },
  { path: '01-for-agents/02-reference/01-init.md', source: '# Init\n' },
  { path: '80-for-humans/index.md', source: '# How Rusu works\n' },
  { path: '80-for-humans/01-planning/index.md', source: '# Planning\n' },
  { path: '80-for-humans/01-planning/01-session.md', source: '# Session\n' },
  { path: '80-for-humans/02-installation.md', source: '# Installation\n' },
  { path: '01-for-agents/90-changelog.md', source: '# Changelog\n' },
];

const routesOf = (refs: Array<{ route: string } | null>) => refs.map(ref => ref?.route ?? null);

describe('the parts of the docs', () => {
  test('puts each page in the part its address starts with, and the first page in none', () => {
    const tree = buildTree(PARTED_FILES);

    expect(tree.pages.map(page => [page.route, page.part])).toEqual([
      ['/', null],
      ['/for-agents', 'for-agents'],
      ['/for-agents/install', 'for-agents'],
      ['/for-agents/reference', 'for-agents'],
      ['/for-agents/reference/init', 'for-agents'],
      ['/for-agents/changelog', 'for-agents'],
      ['/for-humans', 'for-humans'],
      ['/for-humans/planning', 'for-humans'],
      ['/for-humans/planning/session', 'for-humans'],
      ['/for-humans/installation', 'for-humans'],
    ]);
  });

  test('never leads from a page for agents to one for humans', () => {
    const tree = buildTree(PARTED_FILES);
    const top = tree.byRoute.get('/for-agents');
    const last = tree.byRoute.get('/for-agents/changelog');
    if (!top || !last) throw new Error('missing page');

    expect(routesOf(Object.values(neighboursOf(tree, top)))).toEqual([null, '/for-agents/install']);
    expect(routesOf(Object.values(neighboursOf(tree, last)))).toEqual(['/for-agents/reference/init', null]);
  });

  test('never leads from the first page for humans back to one for agents', () => {
    const tree = buildTree(PARTED_FILES);
    const top = tree.byRoute.get('/for-humans');
    if (!top) throw new Error('missing page');

    expect(routesOf(Object.values(neighboursOf(tree, top)))).toEqual([null, '/for-humans/planning']);
  });

  test('walks the pages for humans depth first', () => {
    const tree = buildTree(PARTED_FILES);
    const session = tree.byRoute.get('/for-humans/planning/session');
    if (!session) throw new Error('missing page');

    expect(neighboursOf(tree, session)).toEqual({
      previous: { title: 'Planning', route: '/for-humans/planning' },
      next: { title: 'Installation', route: '/for-humans/installation' },
    });
  });

  test('never leads from the last page for humans on to one for agents', () => {
    const tree = buildTree(PARTED_FILES);
    const last = tree.byRoute.get('/for-humans/installation');
    if (!last) throw new Error('missing page');

    expect(routesOf(Object.values(neighboursOf(tree, last)))).toEqual(['/for-humans/planning/session', null]);
  });

  test('outlines each part as its top page followed by the children of that page', () => {
    expect(outlinesOf(buildTree(PARTED_FILES))).toEqual({
      'for-agents': [
        { title: 'Field guide', route: '/for-agents', children: [] },
        { title: 'Install', route: '/for-agents/install', children: [] },
        {
          title: 'Reference',
          route: '/for-agents/reference',
          children: [{ title: 'Init', route: '/for-agents/reference/init', children: [] }],
        },
        { title: 'Changelog', route: '/for-agents/changelog', children: [] },
      ],
      'for-humans': [
        { title: 'How Rusu works', route: '/for-humans', children: [] },
        {
          title: 'Planning',
          route: '/for-humans/planning',
          children: [{ title: 'Session', route: '/for-humans/planning/session', children: [] }],
        },
        { title: 'Installation', route: '/for-humans/installation', children: [] },
      ],
      ideas: [],
    });
  });

  test('starts a part without a top page at the first page under its address', () => {
    const tree = buildTree([
      { path: '90-ideas/02-garden.md', source: '# Garden\n' },
      { path: '90-ideas/01-orchestration.md', source: '# Orchestration\n' },
      { path: '90-ideas/01-orchestration/01-calendar.md', source: '# Calendar\n' },
      ...PARTED_FILES,
    ]);
    const first = tree.byRoute.get('/ideas/orchestration');
    if (!first) throw new Error('missing page');

    expect(first.part).toBe('ideas');
    expect(first.parent).toEqual({ title: 'Home', route: '/' });
    expect(tree.byRoute.has('/ideas')).toBe(false);
    expect(outlinesOf(tree).ideas).toEqual([
      {
        title: 'Orchestration',
        route: '/ideas/orchestration',
        children: [{ title: 'Calendar', route: '/ideas/orchestration/calendar', children: [] }],
      },
      { title: 'Garden', route: '/ideas/garden', children: [] },
    ]);
    expect(routesOf(Object.values(neighboursOf(tree, first)))).toEqual([null, '/ideas/orchestration/calendar']);
    expect(tree.pages.slice(-3).map(page => page.route)).toEqual([
      '/ideas/orchestration',
      '/ideas/orchestration/calendar',
      '/ideas/garden',
    ]);
  });

  test('outlines no pages for humans while the docs hold no page for humans', () => {
    expect(outlinesOf(buildTree(FILES))['for-humans']).toEqual([]);
  });
});
