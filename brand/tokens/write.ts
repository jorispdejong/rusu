import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { css } from './css.ts';

writeFileSync(fileURLToPath(new URL('./tokens.css', import.meta.url)), css());
