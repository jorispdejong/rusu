'use client';

import { type ReactNode, useContext, useId } from 'react';

import { CanvasContext } from '@/figure/player/player-context';

import { type Canvas, SOFT_EDGE } from './canvas-edge';

const OUTSIDE = 400;

interface FadeMaskProps {
  id: string;
  canvas: Canvas;
  isAcross: boolean;
}

const FadeMask = ({ id, canvas, isAcross }: FadeMaskProps) => {
  const length = isAcross ? canvas.width : canvas.height;
  const edge = Math.min(SOFT_EDGE / length, 0.25);
  const area = isAcross
    ? { x: 0, y: -OUTSIDE, width: canvas.width, height: canvas.height + OUTSIDE * 2 }
    : { x: -OUTSIDE, y: 0, width: canvas.width + OUTSIDE * 2, height: canvas.height };

  return (
    <mask id={id} maskUnits='userSpaceOnUse' maskContentUnits='userSpaceOnUse' {...area}>
      <linearGradient id={`${id}-fade`} x1='0' y1='0' x2={isAcross ? 1 : 0} y2={isAcross ? 0 : 1}>
        <stop offset='0' stopColor='var(--color-white)' stopOpacity='0' />
        <stop offset={edge} stopColor='var(--color-white)' />
        <stop offset={1 - edge} stopColor='var(--color-white)' />
        <stop offset='1' stopColor='var(--color-white)' stopOpacity='0' />
      </linearGradient>
      <rect {...area} fill={`url(#${id}-fade)`} />
    </mask>
  );
};

interface InCanvasProps {
  children: ReactNode;
}

export const InCanvas = ({ children }: InCanvasProps) => {
  const maskId = useId();
  const canvas = useContext(CanvasContext);

  if (!canvas) return <>{children}</>;

  const across = `${maskId}-across`;
  const down = `${maskId}-down`;

  return (
    <>
      <FadeMask id={across} canvas={canvas} isAcross />
      <FadeMask id={down} canvas={canvas} isAcross={false} />
      <g mask={`url(#${across})`}>
        <g mask={`url(#${down})`}>{children}</g>
      </g>
    </>
  );
};
