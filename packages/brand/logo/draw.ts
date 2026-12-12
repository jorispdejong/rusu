import { fileURLToPath } from 'node:url';

import { constructionFiles } from '#logo/construction/files.ts';
import { writeFiles } from '#logo/draw/files.ts';
import { explorationFiles } from '#logo/explorations/files.ts';
import { kitFiles } from '#logo/kit/files.ts';

const out = (set: string): string => fileURLToPath(new URL(`./files/${set}`, import.meta.url));

writeFiles(out('construction'), constructionFiles());
writeFiles(out('explorations'), explorationFiles());
writeFiles(out('kit'), kitFiles());
