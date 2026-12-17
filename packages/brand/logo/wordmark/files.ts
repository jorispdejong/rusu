import type { Files } from '#logo/draw/files.ts';
import { COLOURS } from '#logo/kit/palette.ts';

import { WORDMARK } from './letters.ts';

export function wordmarkFiles(): Files {
  const { width, height, weight, path } = WORDMARK;
  return Object.fromEntries(
    COLOURS.map(([name, colour]) => [
      `wordmark-${name}.svg`,
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><path d="${path}" fill="none" stroke="${colour}" stroke-width="${weight}"/></svg>`,
    ]),
  );
}
