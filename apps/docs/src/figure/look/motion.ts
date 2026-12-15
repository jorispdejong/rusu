import type { CSSProperties } from 'react';

import { after } from '@rusu/ui/motion/rise';

export const DRAW = 'transition-[stroke-dashoffset] duration-1000 ease-settle waiting:[stroke-dashoffset:1]';

export const APPEAR = 'transition-[opacity,translate] duration-700 ease-settle waiting:translate-y-2 waiting:opacity-0';

export const FADE = 'transition-opacity duration-700 ease-settle waiting:opacity-0';

export const at = (milliseconds = 0): CSSProperties => after(milliseconds);

export const drawable = { pathLength: 1, strokeDasharray: 1 } as const;
