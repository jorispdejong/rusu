'use client';

import { useEffect, useRef } from 'react';

import type { Frame, Point, Scene } from '@/scene/scene';

const PREFERS_STILLNESS = '(prefers-reduced-motion: reduce)';
const INTERACTIVE = 'a, button, code, pre, input';
const MAX_PIXEL_RATIO = 2;
const MAX_DELTA_SECONDS = 0.05;
const STILL_STEPS = 300;
const STILL_DELTA_SECONDS = 1 / 30;

export const useScene = (createScene: () => Scene, onNote?: (text: string) => void) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const latestOnNote = useRef(onNote);

  useEffect(() => {
    latestOnNote.current = onNote;
  });

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    if (!element || !context) return;

    const scene = createScene();
    const isStill = window.matchMedia(PREFERS_STILLNESS).matches;
    const area = element.closest('section') ?? element;
    let width = 0;
    let height = 0;
    let seconds = 0;
    let lastTime = 0;
    let request = 0;
    let pointer: Point | null = null;

    const frameOf = (delta: number): Frame => ({
      context,
      width,
      height,
      seconds,
      delta,
      pointer,
      isDark: document.documentElement.dataset.theme === 'dark',
      note: text => latestOnNote.current?.(text),
    });

    const paint = (delta: number) => {
      context.clearRect(0, 0, width, height);
      scene.draw(frameOf(delta));
    };

    const tick = (time: number) => {
      const delta = Math.min(Math.max((time - lastTime) / 1000, 0), MAX_DELTA_SECONDS);
      lastTime = time;
      seconds += delta;
      paint(delta);
      request = requestAnimationFrame(tick);
    };

    const start = () => {
      if (request || isStill) return;
      lastTime = performance.now();
      request = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(request);
      request = 0;
    };

    const resize = () => {
      const box = element.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO);
      width = box.width;
      height = box.height;
      element.width = Math.round(width * ratio);
      element.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (!isStill) return;
      for (let step = 0; step < STILL_STEPS; step++) {
        seconds += STILL_DELTA_SECONDS;
        paint(STILL_DELTA_SECONDS);
      }
    };

    const placeOf = (event: PointerEvent): Point => {
      const box = element.getBoundingClientRect();

      return { x: event.clientX - box.left, y: event.clientY - box.top };
    };

    const handlePointerMove = (event: Event) => {
      pointer = placeOf(event as PointerEvent);
    };
    const handlePointerLeave = () => {
      pointer = null;
    };
    const handlePointerDown = (event: Event) => {
      if (event.target instanceof Element && event.target.closest(INTERACTIVE)) return;
      scene.press?.(placeOf(event as PointerEvent), frameOf(0));
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(element);
    const visibility = new IntersectionObserver(entries =>
      entries.some(entry => entry.isIntersecting) ? start() : stop(),
    );
    visibility.observe(element);
    area.addEventListener('pointermove', handlePointerMove, { passive: true });
    area.addEventListener('pointerleave', handlePointerLeave);
    area.addEventListener('pointerdown', handlePointerDown);

    return () => {
      stop();
      sizes.disconnect();
      visibility.disconnect();
      area.removeEventListener('pointermove', handlePointerMove);
      area.removeEventListener('pointerleave', handlePointerLeave);
      area.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [createScene]);

  return { canvas };
};
