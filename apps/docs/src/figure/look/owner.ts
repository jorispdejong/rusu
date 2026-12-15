export const OWNERS = ['agent', 'engine', 'project', 'user', 'outside'] as const;

export type Owner = (typeof OWNERS)[number];

export const OWNER_COLOUR: Record<Owner, string> = {
  agent: 'var(--color-coral)',
  engine: 'var(--color-blue)',
  project: 'var(--color-cyan)',
  user: 'var(--color-ink)',
  outside: 'var(--color-ink)',
};

export const OUTSIDE_DASH = '6 6';

export const isOutside = (owner: Owner): boolean => owner === 'outside';
