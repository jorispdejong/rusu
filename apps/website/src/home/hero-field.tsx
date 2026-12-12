'use client';

import { type CSSProperties, useEffect, useRef } from 'react';

import { FloatingMark } from '@/home/floating-mark';
import { HERO_MARKS } from '@/home/hero-marks';

const CAN_FOLLOW_POINTER = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';
const BASE_DEPTH_PIXELS = 8;
const DEPTH_PER_PIXEL_OF_SIZE = 0.1;

const VICINITY_PIXELS = 70;

const isNear = (mark: HTMLElement, pointer: PointerEvent): boolean => {
  const box = mark.getBoundingClientRect();
  const distance = Math.hypot(
    pointer.clientX - (box.left + box.width / 2),
    pointer.clientY - (box.top + box.height / 2),
  );

  return distance < mark.offsetWidth / 2 + VICINITY_PIXELS;
};

const depthOf = (size: number): number => BASE_DEPTH_PIXELS + size * DEPTH_PER_PIXEL_OF_SIZE;

export const HeroField = () => {
  const field = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = field.current;
    if (!target || !window.matchMedia(CAN_FOLLOW_POINTER).matches) return;

    const marks = target.querySelectorAll<HTMLElement>('[data-turns]');
    let frame = 0;
    const handlePointerMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        target.style.setProperty('--pointer-x', String((event.clientX / window.innerWidth) * 2 - 1));
        target.style.setProperty('--pointer-y', String((event.clientY / window.innerHeight) * 2 - 1));
        for (const mark of marks) mark.toggleAttribute('data-near', isNear(mark, event));
      });
    };
    const handlePointerLeave = () => {
      cancelAnimationFrame(frame);
      for (const mark of marks) mark.removeAttribute('data-near');
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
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
