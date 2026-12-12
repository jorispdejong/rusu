import { cn } from '@rusu/ui/class-names';

import { PromptActions } from '@/prompt/prompt-actions';
import { Stress } from '@/section/stress';

const LINE_STEP_MILLISECONDS = 90;
const ACTIONS_DELAY_MILLISECONDS = 380;

interface HeroCopyProps {
  lines: string[];
  stressed: string;
  align: 'start' | 'center';
  headlineClassName: string;
  className?: string;
}

export const HeroCopy = ({ lines, stressed, align, headlineClassName, className }: HeroCopyProps) => (
  <div className={cn('relative flex flex-col gap-9', align === 'center' ? 'items-center' : 'items-start', className)}>
    <h1
      className={cn(
        headlineClassName,
        'font-display leading-[1] font-semibold tracking-[-0.045em]',
        align === 'center' && 'text-center',
      )}
    >
      {[...lines, stressed].map((line, order) => (
        <span
          key={line}
          className='block animate-rise'
          style={{ animationDelay: `${order * LINE_STEP_MILLISECONDS}ms` }}
        >
          {line === stressed ? <Stress>{line}</Stress> : line}
        </span>
      ))}
    </h1>
    <PromptActions
      className={cn(
        'flex max-w-full animate-rise flex-col gap-[22px]',
        align === 'center' ? 'items-center' : 'items-start',
      )}
      style={{ animationDelay: `${ACTIONS_DELAY_MILLISECONDS}ms` }}
      linkClassName='rounded-sm font-bold transition-colors hover:text-blue'
    />
  </div>
);
