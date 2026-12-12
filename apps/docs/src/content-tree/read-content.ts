import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

import type { ContentFile } from './types';

const CONTENT_FOLDER = 'content';

export function readContent(): ContentFile[] {
  const folder = path.join(process.cwd(), CONTENT_FOLDER);
  return readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(entry => {
      const file = path.join(entry.parentPath, entry.name);
      return { path: path.relative(folder, file).split(path.sep).join('/'), source: readFileSync(file, 'utf8') };
    });
}
