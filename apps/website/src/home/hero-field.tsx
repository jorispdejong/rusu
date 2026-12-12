'use client';

import { type CSSProperties, useEffect, useRef } from 'react';

import { FloatingMark } from '@/home/floating-mark';
import { HERO_MARKS } from '@/home/hero-marks';

const CAN_FOLLOW_POINTER = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';
const BASE_DEPTH_PIXELS = 8;
const DEPTH_PER_PIXEL_OF_SIZE = 0.1;

const depthOf = (size: number): number => BASE_DEPTH_PIXELS + size * DEPTH_PER_PIXEL_OF_SIZE;

export const HeroField = () => {
  const field = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = field.current;
    if (!target || !window.matchMedia(CAN_FOLLOW_POINTER).matches) return;

    let frame = 0;
    const handlePointerMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        target.style.setProperty('--pointer-x', String((event.clientX / window.innerWidth) * 2 - 1));
        target.style.setProperty('--pointer-y', String((event.clientY / window.innerHeight) * 2 - 1));
      });
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <div ref={field} className='hidden lg:block'>
      {HERO_MARKS.map((mark, order) => (
        <FloatingMark
          key={mark.name}
          image={mark.image}
          size={mark.size}
          degrees={mark.degrees}
          order={order}
          className='absolute transition-[translate] duration-1000 ease-out'
          style={
            {
              left: mark.left,
              top: mark.top,
              translate: `calc(var(--pointer-x, 0) * ${-depthOf(mark.size)}px) calc(var(--pointer-y, 0) * ${-depthOf(mark.size)}px)`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
};
