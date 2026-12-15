import { describe, expect, test } from 'bun:test';

import { liftEntries } from '@/visual/pages/how-rusu-works/in-depth/lift-entries';

describe('liftEntries', () => {
  test('reads each entry in order, with its address, its title and its line', () => {
    const { entries } = liftEntries(
      '/for-humans/engine',
      '## In depth\n\n- [The manuals](/engine/manuals): how they lead on.\n- [The hooks](/engine/hooks): what runs: and when.\n',
    );

    expect(entries).toEqual([
      { route: '/engine/manuals', title: 'The manuals', line: 'How they lead on.' },
      { route: '/engine/hooks', title: 'The hooks', line: 'What runs: and when.' },
    ]);
  });

  test('takes the list out of the body and keeps every other line where it stood', () => {
    const { body } = liftEntries(
      '/for-humans',
      'Opening.\n\n## In depth\n\n- [A plan](/a-plan): one plan.\n\nA closing sentence.\n\n## After\n',
    );

    expect(body.split('\n')).toEqual([
      'Opening.',
      '',
      '## In depth',
      '',
      '',
      '',
      'A closing sentence.',
      '',
      '## After',
      '',
    ]);
  });

  test('leaves a page without the section as it is, its other lists included', () => {
    const markdown = '## What it holds\n\n- [A plan](/a-plan): one plan.\n';

    expect(liftEntries('/for-humans', markdown)).toEqual({ entries: [], body: markdown });
  });

  test('refuses a section without a list, with the address of the page', () => {
    expect(() => liftEntries('/for-humans/engine', '## In depth\n\nOnly a sentence.\n')).toThrow(
      'The heading In depth of /for-humans/engine has no list under it',
    );
  });

  test('refuses an entry that is no link, and one without a line', () => {
    expect(() => liftEntries('/for-humans', '## In depth\n\n- The manuals: how they lead on.\n')).toThrow(
      'is not a link with a line: The manuals: how they lead on.',
    );
    expect(() => liftEntries('/for-humans', '## In depth\n\n- [The manuals](/manuals)\n')).toThrow(
      'is not a link with a line: The manuals',
    );
  });
});
