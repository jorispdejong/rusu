'use client';

import { usePathname } from 'next/navigation';
import { type MouseEvent, type ReactNode, useEffect, useRef } from 'react';

import { Logo } from '#logo.tsx';

interface SiteMenuProps {
  homeHref: string;
  children: ReactNode;
}

export const SiteMenu = ({ homeHref, children }: SiteMenuProps) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  const handleOpen = () => dialog.current?.showModal();

  const handleClose = () => dialog.current?.close();

  const handleMenuClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target instanceof Element && event.target.closest('a')) handleClose();
  };

  return (
    <>
      <button
        type='button'
        aria-label='Open the menu'
        aria-haspopup='dialog'
        onClick={handleOpen}
        className='-mr-3 flex size-12 cursor-pointer items-center justify-center rounded-full sm:hidden'
      >
        <svg aria-hidden='true' width='26' height='16' viewBox='0 0 26 16' fill='none'>
          <path d='M1 1.5H25M1 8H25M1 14.5H25' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' />
        </svg>
      </button>
      <dialog
        ref={dialog}
        aria-label='Menu'
        onClick={handleMenuClick}
        className='site-menu m-0 h-dvh max-h-none w-screen max-w-none flex-col bg-ground p-0 text-ink backdrop:bg-transparent open:flex'
      >
        <div className='flex h-(--site-header-height) shrink-0 items-center justify-between px-5'>
          <Logo href={homeHref} />
          <button
            type='button'
            aria-label='Close the menu'
            onClick={handleClose}
            className='-mr-3 flex size-12 cursor-pointer items-center justify-center rounded-full'
          >
            <svg aria-hidden='true' width='22' height='22' viewBox='0 0 22 22' fill='none'>
              <path d='M3 3L19 19M19 3L3 19' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' />
            </svg>
          </button>
        </div>
        <nav
          aria-label='Menu'
          className='site-menu-links flex min-h-0 flex-1 flex-col items-start gap-1 overflow-y-auto overscroll-contain px-5 pt-8 pb-10 font-display text-[40px] leading-[1.3] font-semibold tracking-[-0.035em]'
        >
          {children}
        </nav>
      </dialog>
    </>
  );
};
