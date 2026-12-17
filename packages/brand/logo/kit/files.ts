import type { Files } from '#logo/draw/files.ts';
import { wordmarkFiles } from '#logo/wordmark/files.ts';

import { markFiles } from './mark-files.ts';
import { projectFiles } from './project-files.ts';
import { sceneFiles } from './scene-files.ts';

export function kitFiles(): Files {
  return { ...markFiles(), ...sceneFiles(), ...projectFiles(), ...wordmarkFiles() };
}
