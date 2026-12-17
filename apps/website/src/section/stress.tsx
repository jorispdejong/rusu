import type { ReactNode } from 'react';

interface StressProps {
  children: ReactNode;
}

export const Stress = ({ children }: StressProps) => (
  <span className='animate-flow bg-linear-to-r from-blue via-[color-mix(in_oklab,var(--color-cyan)_72%,var(--color-night))] dark:via-cyan to-blue box-decoration-clone bg-size-[200%_100%] bg-clip-text text-transparent'>
    {children}
  </span>
);
