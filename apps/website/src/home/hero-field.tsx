'use client';

import { useEffect, useRef } from 'react';

import { FloatingMark } from '@/home/floating-mark';
import { HERO_MARKS, type HeroMark } from '@/home/hero-marks';

const CAN_FOLLOW_POINTER = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';
const VICINITY_PIXELS = 70;
const STRONGEST_PULL_PIXELS = 56;
const PULL_REACH_PIXELS = 300;
const LARGEST_SHARE_OF_DISTANCE = 0.5;

interface Point {
  x: number;
  y: number;
}

const restCentreOf = (mark: HeroMark): Point => {
  const radians = (mark.degrees * Math.PI) / 180;
  const half = mark.size / 2;

  return {
    x: mark.left + half * (Math.cos(radians) - Math.sin(radians)),
    y: mark.top + half * (Math.sin(radians) + Math.cos(radians)),
  };
};

const REST_CENTRES = HERO_MARKS.map(restCentreOf);

const pullToward = (pointer: Point, centre: Point): Point => {
  const x = pointer.x - centre.x;
  const y = pointer.y - centre.y;
  const distance = Math.hypot(x, y);
  if (distance === 0) return { x: 0, y: 0 };

  const gravity = (STRONGEST_PULL_PIXELS * PULL_REACH_PIXELS ** 2) / (distance ** 2 + PULL_REACH_PIXELS ** 2);
  const length = Math.min(gravity, distance * LARGEST_SHARE_OF_DISTANCE);

  return { x: (x / distance) * length, y: (y / distance) * length };
};

export const HeroField = () => {
  const field = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = field.current;
    if (!target || !window.matchMedia(CAN_FOLLOW_POINTER).matches) return;

    const marks = [...target.children] as HTMLElement[];
    let frame = 0;

    const handlePointerMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const origin = target.getBoundingClientRect();
        const pointer = { x: event.clientX - origin.left, y: event.clientY - origin.top };

        marks.forEach((mark, order) => {
          const centre = REST_CENTRES[order]!;
          const pull = pullToward(pointer, centre);
          const reach = HERO_MARKS[order]!.size / 2 + VICINITY_PIXELS;

          mark.style.setProperty('--pull-x', `${pull.x.toFixed(1)}px`);
          mark.style.setProperty('--pull-y', `${pull.y.toFixed(1)}px`);
          mark.toggleAttribute('data-near', Math.hypot(pointer.x - centre.x, pointer.y - centre.y) < reach);
        });
      });
    };
    const handlePointerLeave = () => {
      cancelAnimationFrame(frame);
      for (const mark of marks) {
        mark.style.removeProperty('--pull-x');
        mark.style.removeProperty('--pull-y');
        mark.removeAttribute('data-near');
      }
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
    <div ref={field} className='absolute inset-0 hidden lg:block'>
      {HERO_MARKS.map((mark, order) => (
        <FloatingMark
          key={mark.name}
          image={mark.image}
          size={mark.size}
          degrees={mark.degrees}
          order={order}
          isInkDrawing={mark.isInkDrawing}
          className='group/mark absolute translate-x-(--pull-x) translate-y-(--pull-y) transition-[translate] duration-1000 ease-settle'
          style={{ left: mark.left, top: mark.top }}
        />
      ))}
    </div>
  );
};
