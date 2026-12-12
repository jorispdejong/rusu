'use client';

import { cn } from '#class-names.ts';
import { THEME_STORAGE_KEY } from '#theme-script.ts';

const PREFERS_STILLNESS = '(prefers-reduced-motion: reduce)';

const switchTheme = () => {
  const root = document.documentElement;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch (error) {
    console.error(error);
  }
};

interface ThemeSwitchProps {
  isLabelled?: boolean;
  className?: string;
}

export const ThemeSwitch = ({ isLabelled = false, className }: ThemeSwitchProps) => {
  const handleSwitch = () => {
    if (!('startViewTransition' in document) || window.matchMedia(PREFERS_STILLNESS).matches) {
      switchTheme();
      return;
    }
    document.startViewTransition(switchTheme);
  };

  return (
    <button
      type='button'
      onClick={handleSwitch}
      aria-label={isLabelled ? undefined : 'Switch between the light and the dark theme'}
      className={cn(
        'group/theme inline-flex cursor-pointer items-center gap-[0.4em] rounded-full transition-colors duration-200 hover:text-blue',
        !isLabelled && '-m-2.5 p-2.5',
        className,
      )}
    >
      {isLabelled && (
        <>
          <span className='dark:hidden'>Dark theme</span>
          <span className='hidden dark:inline'>Light theme</span>
        </>
      )}
      <span className={cn('relative block shrink-0', isLabelled ? 'size-[0.7em]' : 'size-5')}>
        <svg
          aria-hidden='true'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
          className='absolute inset-0 size-full transition-[rotate,scale,opacity] duration-500 ease-out group-hover/theme:rotate-45 dark:scale-0 dark:-rotate-90 dark:opacity-0'
        >
          <circle cx='12' cy='12' r='4.2' />
          <path d='M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7' />
        </svg>
        <svg
          aria-hidden='true'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
          strokeLinejoin='round'
          className='absolute inset-0 size-full scale-0 rotate-90 opacity-0 transition-[rotate,scale,opacity] duration-500 ease-out group-hover/theme:-rotate-12 dark:scale-100 dark:rotate-0 dark:opacity-100'
        >
          <path d='M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z' />
        </svg>
      </span>
    </button>
  );
};
