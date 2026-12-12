import type { ReactNode } from 'react';

import { cn } from '@rusu/ui/class-names';

interface SectionLabelProps {
  className?: string;
  children: ReactNode;
}

export const SectionLabel = ({ className, children }: SectionLabelProps) => (
  <p className={cn('text-[12px] leading-4 font-bold tracking-[0.14em] text-blue uppercase', className)}>{children}</p>
);
