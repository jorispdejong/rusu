export const AGENT_REQUESTS = [
  { type: 'header' as const, key: 'accept', value: '.*text/markdown.*' },
  { type: 'header' as const, key: 'user-agent', value: '(?:curl|Wget)/.*' },
];
