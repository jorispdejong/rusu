import type { Files } from '#logo/draw/files.ts';
import { flat } from '#logo/draw/flat.ts';
import { lines } from '#logo/draw/lines.ts';
import { svg } from '#logo/draw/part.ts';

import { angleFiles } from './angles.ts';
import { apartFiles } from './apart.ts';
import { colourFiles } from './colour.ts';
import { familyFiles } from './family.ts';
import { lineFiles } from './line.ts';
import { INK, LIGHT, home } from './looks.ts';
import { motionFiles } from './motion.ts';
import { patternFiles } from './pattern.ts';
import { recursionFiles } from './recursion.ts';

export function explorationFiles(): Files {
  return {
    ...colourFiles(),
    ...angleFiles(),
    ...apartFiles(),
    ...familyFiles(),
    ...lineFiles(),
    ...patternFiles(),
    ...recursionFiles(),
    ...motionFiles(),
    'u-mono-light.svg': svg(flat(home, LIGHT, 0.05, INK)),
    'u-line-light.svg': svg(lines(home, LIGHT, 0.04)),
    'u-line.svg': svg(lines(home, INK, 0.04)),
  };
}
