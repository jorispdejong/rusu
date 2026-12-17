'use client';

import { useEffect, useRef } from 'react';

import type { Frame, Scene } from '#scene/scene.ts';

const PREFERS_STILLNESS = '(prefers-reduced-motion: reduce)';
const MAX_PIXEL_RATIO = 2;
const STRAINED_PIXEL_RATIO = 1.25;
const STRAINED_FRAME_SECONDS = 1 / 45;
const STRAINED_FRAMES = 60;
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
    let width = 0;
    let height = 0;
    let seconds = 0;
    let lastTime = 0;
    let request = 0;
    let slowFrames = 0;
    let maxPixelRatio = MAX_PIXEL_RATIO;

    const frameOf = (delta: number): Frame => ({
      context,
      width,
      height,
      seconds,
      delta,
      isDark: document.documentElement.dataset.theme === 'dark',
      isStill,
      note: text => latestOnNote.current?.(text),
    });

    const paint = (delta: number) => {
      context.clearRect(0, 0, width, height);
      scene.draw(frameOf(delta));
    };

    const easeStrain = (delta: number) => {
      if (maxPixelRatio === STRAINED_PIXEL_RATIO) return;
      slowFrames = delta > STRAINED_FRAME_SECONDS ? slowFrames + 1 : 0;
      if (slowFrames < STRAINED_FRAMES) return;
      maxPixelRatio = STRAINED_PIXEL_RATIO;
      resize();
    };

    const tick = (time: number) => {
      const delta = Math.min(Math.max((time - lastTime) / 1000, 0), MAX_DELTA_SECONDS);
      lastTime = time;
      seconds += delta;
      paint(delta);
      easeStrain(delta);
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
      const ratio = Math.min(window.devicePixelRatio, maxPixelRatio);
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

    const sizes = new ResizeObserver(resize);
    sizes.observe(element);
    const visibility = new IntersectionObserver(entries =>
      entries.some(entry => entry.isIntersecting) ? start() : stop(),
    );
    visibility.observe(element);

    return () => {
      stop();
      sizes.disconnect();
      visibility.disconnect();
    };
  }, [createScene]);

  return { canvas };
};
