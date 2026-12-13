import type { ReactNode } from 'react';

import { cn } from '@rusu/ui/class-names';

import { FADE, at } from './motion';

const KINDS = {
  title: 'font-display text-[17px] font-semibold tracking-[-0.02em] fill-ink',
  name: 'font-text text-[15px] font-semibold fill-ink',
  note: 'font-text text-[14px] font-medium fill-ink/65',
  mono: 'font-code text-[14px] fill-ink',
  caps: 'font-text text-[13.5px] font-bold uppercase tracking-[0.13em] fill-ink',
  path: 'font-code text-[14px] font-semibold fill-ink/70',
} as const;

export type TextKind = keyof typeof KINDS;

interface FigureTextProps {
  x: number;
  y: number;
  kind?: TextKind;
  anchor?: 'start' | 'middle' | 'end';
  className?: string;
  delay?: number;
  children: ReactNode;
}

export const FigureText = ({ x, y, kind = 'name', anchor = 'start', className, delay, children }: FigureTextProps) => (
  <text x={x} y={y} textAnchor={anchor} className={cn(KINDS[kind], FADE, className)} style={at(delay)}>
    {children}
  </text>
);
