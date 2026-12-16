'use client';

import Link from 'next/link';
import { type PointerEvent, useCallback, useState } from 'react';

import { createLostControl } from '#not-found/lost-control.ts';
import { createLostScene } from '#not-found/lost-scene.ts';
import { nextLevel, searchAt } from '#not-found/search.ts';
import { SceneCanvas } from '#scene/scene-canvas.tsx';

const PREFERS_STILLNESS = '(prefers-reduced-motion: reduce)';

const pointOf = (event: PointerEvent<HTMLElement>) => {
  const box = event.currentTarget.getBoundingClientRect();

  return { x: event.clientX - box.left, y: event.clientY - box.top };
};

interface LostPageProps {
  wayBack: string;
}

export const LostPage = ({ wayBack }: LostPageProps) => {
  const [control] = useState(createLostControl);
  const [level, setLevel] = useState(0);
  const [stillPicture, setStillPicture] = useState(0);
  const [remark, setRemark] = useState('');
  const createScene = useCallback(() => createLostScene(control, window.location.pathname), [control]);
  const { agents, headline, action } = searchAt(level);

  const searchHarder = () => {
    const next = nextLevel(level);
    control.searchAt(next);
    setLevel(next);
    if (window.matchMedia(PREFERS_STILLNESS).matches) setStillPicture(next);
  };

  return (
    <main
      className='relative isolate flex min-h-[640px] flex-1 flex-col items-center justify-end overflow-clip px-5 pb-10 text-center'
      onPointerMove={event => {
        if (event.pointerType === 'mouse') control.follow(pointOf(event));
      }}
      onPointerLeave={() => control.follow(null)}
    >
      <div className='absolute inset-0 -z-10' onPointerDown={event => control.blast(pointOf(event))}>
        <SceneCanvas
          key={stillPicture}
          createScene={createScene}
          onNote={setRemark}
          className='absolute inset-0 size-full font-code'
        />
      </div>
      <div className='pointer-events-none flex w-full animate-rise flex-col items-center gap-3.5'>
        <p className='text-label font-bold text-blue uppercase'>Page not found</p>
        <h1
          aria-live='polite'
          className='font-display text-[32px] leading-[38px] font-medium tracking-[-0.035em] text-balance sm:text-[52px] sm:leading-[60px]'
        >
          {agents.toLocaleString('en')} {headline}
        </h1>
        <p aria-hidden='true' className='h-[23px] w-full truncate font-code text-small text-ink/75'>
          {remark}
        </p>
        <div className='pointer-events-auto flex flex-wrap items-center justify-center gap-x-7 gap-y-3 pt-3.5'>
          <button
            type='button'
            onClick={searchHarder}
            className='cursor-pointer rounded-full bg-coral px-[26px] py-3 text-body font-bold text-white transition-[background-color,scale] duration-300 hover:scale-105 hover:bg-coral/85 active:scale-90'
          >
            {action}
          </button>
          <Link href='/' className='rounded-sm text-body font-bold transition-colors hover:text-blue'>
            {wayBack}
          </Link>
        </div>
      </div>
    </main>
  );
};
