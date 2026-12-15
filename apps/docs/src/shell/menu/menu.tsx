'use client';

import { usePathname } from 'next/navigation';
import { type MouseEvent, useEffect, useRef, useState } from 'react';

import { Logo } from '@rusu/ui/logo';

import type { PartOutlines } from '@/content-tree/types';

import { MenuContent } from './menu-content';
import './menu.css';

const WIDE_SCREEN = '(width >= 64rem)';
const LINES = 'M4 8.5H20M4 15.5H20';
const CROSS = 'M5.5 5.5L18.5 18.5M18.5 5.5L5.5 18.5';
const BUTTON = '-mr-3 grid size-12 cursor-pointer place-items-center rounded-full';

interface MenuIconProps {
  path: string;
}

const MenuIcon = ({ path }: MenuIconProps) => (
  <svg
    aria-hidden='true'
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth='1.8'
    strokeLinecap='round'
    className='size-6'
  >
    <path d={path} />
  </svg>
);

interface MenuProps {
  outlines: PartOutlines;
}

export const Menu = ({ outlines }: MenuProps) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [openings, setOpenings] = useState(0);
  const pathname = usePathname();

  const handleClose = () => dialog.current?.close();

  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  useEffect(() => {
    const wideScreen = window.matchMedia(WIDE_SCREEN);
    const handleWidthChange = () => dialog.current?.close();
    wideScreen.addEventListener('change', handleWidthChange);
    return () => wideScreen.removeEventListener('change', handleWidthChange);
  }, []);

  const handleOpen = () => {
    setOpenings(openings + 1);
    dialog.current?.showModal();
    closeButton.current?.focus();
  };

  const handleMenuClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target instanceof Element && event.target.closest('a')) handleClose();
  };

  return (
    <div className='lg:hidden'>
      <button type='button' aria-label='Open the menu' aria-haspopup='dialog' onClick={handleOpen} className={BUTTON}>
        <MenuIcon path={LINES} />
      </button>
      <dialog
        ref={dialog}
        aria-label='Menu'
        onClick={handleMenuClick}
        className='docs-menu m-0 h-dvh max-h-none w-screen max-w-none flex-col bg-ground p-0 text-ink backdrop:bg-transparent open:flex'
      >
        <div className='flex h-(--site-header-height) shrink-0 items-center justify-between border-b border-ink/8 px-5 sm:px-10'>
          <Logo href='/' />
          <button ref={closeButton} type='button' aria-label='Close the menu' onClick={handleClose} className={BUTTON}>
            <MenuIcon path={CROSS} />
          </button>
        </div>
        {openings > 0 && <MenuContent key={openings} outlines={outlines} />}
      </dialog>
    </div>
  );
};
