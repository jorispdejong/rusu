import { describe, expect, test } from 'bun:test';

import { assertVisualRoutes, bindFigures } from '@/visual/bind-figures';

describe('bindFigures', () => {
  test('binds each figure to the id of its heading', () => {
    const bound = bindFigures(
      '/inside',
      ['the-parts', 'the-loop', 'notes'],
      [
        { heading: 'the-loop', figure: 'loop figure' },
        { heading: 'the-parts', figure: 'parts figure' },
      ],
    );

    expect([...bound.entries()]).toEqual([
      ['the-loop', 'loop figure'],
      ['the-parts', 'parts figure'],
    ]);
  });

  test('binds nothing for a page whose figures list is empty', () => {
    expect(bindFigures('/inside', ['the-parts'], []).size).toBe(0);
  });

  test('refuses a figure that names a heading the page lacks, with the route and the id', () => {
    expect(() => bindFigures('/inside/git', ['commits'], [{ heading: 'branches', figure: 'x' }])).toThrow(
      'A figure of /inside/git names the heading #branches, which the page lacks',
    );
  });

  test('refuses a figure bound to a heading whose id gained a number because its text repeats', () => {
    expect(() => bindFigures('/inside', ['steps', 'steps-1'], [{ heading: 'steps-2', figure: 'x' }])).toThrow(
      '#steps-2',
    );
  });

  test('refuses two figures on one heading', () => {
    const bindings = [
      { heading: 'the-parts', figure: 'a' },
      { heading: 'the-parts', figure: 'b' },
    ];

    expect(() => bindFigures('/inside', ['the-parts'], bindings)).toThrow('Two figures of /inside');
  });
});

describe('assertVisualRoutes', () => {
  test('accepts a registry whose every route is a page', () => {
    expect(() => assertVisualRoutes(['/inside'], ['/', '/inside', '/install'])).not.toThrow();
  });

  test('refuses a registry that names a page the docs lack', () => {
    expect(() => assertVisualRoutes(['/inside', '/inside/gone'], ['/', '/inside'])).toThrow('/inside/gone');
  });
});
