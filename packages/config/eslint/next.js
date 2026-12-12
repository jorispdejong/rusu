import next from '@next/eslint-plugin-next';
import globals from 'globals';

import { reactLibrary } from './react.js';

export const nextApp = [
  ...reactLibrary,
  { languageOptions: { globals: { ...globals.node } } },
  {
    plugins: { '@next/next': next },
    rules: { ...next.configs.recommended.rules, ...next.configs['core-web-vitals'].rules },
  },
];
