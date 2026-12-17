export type EntryKind = 'user' | 'agent' | 'nobody' | 'none';

export type Entry = { kind: EntryKind; name: string; note: string };

export type Example = { says: string[]; shows: string; entries: Entry[]; isChain?: boolean };

const entryOf =
  (kind: EntryKind) =>
  (name: string, note: string): Entry => ({ kind, name, note });

export const forYou = entryOf('user');
export const forAgents = entryOf('agent');
export const forNobody = entryOf('nobody');
export const notThere = entryOf('none');

const WHO: Record<EntryKind, string> = {
  user: ', for you',
  agent: ', for agents',
  nobody: ', for nobody',
  none: '',
};

export const labelOf = (title: string, examples: Example[]): string =>
  [
    `${title}.`,
    ...examples.map(({ says, entries, isChain }) => {
      const become = entries.map(({ kind, name, note }) => `${name} (${note}${WHO[kind]})`);
      return `You say: ${says.join(' ')}. It becomes ${become.join(isChain ? ', and then ' : ' and ')}.`;
    }),
  ].join(' ');
