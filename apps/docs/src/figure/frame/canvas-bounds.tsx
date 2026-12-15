'use client';

import type { ReactNode } from 'react';

import { CanvasContext } from '@/figure/player/player-context';

interface CanvasBoundsProps {
  width: number;
  height: number;
  children: ReactNode;
}

export const CanvasBounds = ({ width, height, children }: CanvasBoundsProps) => (
  <CanvasContext value={{ width, height }}>{children}</CanvasContext>
);
