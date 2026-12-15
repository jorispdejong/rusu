import type { ReactNode } from 'react';

import { cn } from '@rusu/ui/class-names';

interface SectionLabelProps {
  className?: string;
  children: ReactNode;
}

export const SectionLabel = ({ className, children }: SectionLabelProps) => (
  <p className={cn('text-label font-bold text-blue uppercase', className)}>{children}</p>
);
