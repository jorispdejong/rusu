import type { ReactNode } from 'react';

interface StressProps {
  children: ReactNode;
}

export const Stress = ({ children }: StressProps) => (
  <span className='animate-flow bg-linear-to-r from-blue via-cyan to-blue box-decoration-clone bg-size-[200%_100%] bg-clip-text text-transparent'>
    {children}
  </span>
);
