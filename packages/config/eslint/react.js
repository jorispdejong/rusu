import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

import { base } from './base.js';

export const reactLibrary = [
  ...base,
  { languageOptions: { globals: { ...globals.browser } } },
  reactHooks.configs.flat.recommended,
];
