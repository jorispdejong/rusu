import type { ReactNode } from 'react';

interface StressProps {
  children: ReactNode;
}

export const Stress = ({ children }: StressProps) => (
  <span className='bg-linear-to-r from-blue to-cyan box-decoration-clone bg-clip-text text-transparent'>
    {children}
  </span>
);
