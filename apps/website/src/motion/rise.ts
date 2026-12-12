import type { CSSProperties } from 'react';

const STAGGER_MILLISECONDS = 90;

export const RISE = 'transition-[opacity,translate] duration-700 ease-settle waiting:translate-y-7 waiting:opacity-0';

export const LIFT = 'transition-[translate,box-shadow] duration-300 ease-settle hover:-translate-y-1';

export const after = (milliseconds: number): CSSProperties => ({ transitionDelay: `${milliseconds}ms` });

export const staggered = (order: number): CSSProperties => after(order * STAGGER_MILLISECONDS);
