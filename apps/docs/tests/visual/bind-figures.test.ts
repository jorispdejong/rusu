import { describe, expect, test } from 'bun:test';

import { assertVisualRoutes, bindFigures } from '@/visual/bind-figures';

describe('bindFigures', () => {
  test('binds each figure to the id of its heading', () => {
    const bound = bindFigures(
      '/for-humans',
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
    expect(bindFigures('/for-humans', ['the-parts'], []).size).toBe(0);
  });

  test('refuses a figure that names a heading the page lacks, with the route and the id', () => {
    expect(() => bindFigures('/for-humans/a-session', ['commits'], [{ heading: 'branches', figure: 'x' }])).toThrow(
      'A figure of /for-humans/a-session names the heading #branches, which the page lacks',
    );
  });

  test('refuses a figure bound to a heading whose id gained a number because its text repeats', () => {
    expect(() => bindFigures('/for-humans', ['steps', 'steps-1'], [{ heading: 'steps-2', figure: 'x' }])).toThrow(
      '#steps-2',
    );
  });

  test('refuses two figures on one heading', () => {
    const bindings = [
      { heading: 'the-parts', figure: 'a' },
      { heading: 'the-parts', figure: 'b' },
    ];

    expect(() => bindFigures('/for-humans', ['the-parts'], bindings)).toThrow('Two figures of /for-humans');
  });
});

describe('assertVisualRoutes', () => {
  test('accepts a registry whose every route is a page', () => {
    expect(() => assertVisualRoutes(['/for-humans'], ['/', '/for-humans', '/install'])).not.toThrow();
  });

  test('refuses a registry that names a page the docs lack', () => {
    expect(() => assertVisualRoutes(['/for-humans', '/for-humans/gone'], ['/', '/for-humans'])).toThrow(
      '/for-humans/gone',
    );
  });
});
