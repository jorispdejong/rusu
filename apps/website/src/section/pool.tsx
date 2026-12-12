import { cn } from '@rusu/ui/class-names';

interface PoolProps {
  className: string;
}

export const Pool = ({ className }: PoolProps) => (
  <div
    aria-hidden='true'
    className={cn(
      'pointer-events-none absolute animate-breathe rounded-full bg-radial-[circle_farthest-corner_at_50%_50%] to-transparent to-66%',
      className,
    )}
  />
);
