import { cn } from '@rusu/ui/class-names';
import { RISE, after } from '@rusu/ui/motion/rise';

import { PROJECTS, lineStart } from '@/home/how-it-works/projects';

export const Terminal = () => (
  <div
    className={cn(
      RISE,
      'relative flex w-full max-w-[500px] flex-col rounded-3xl border border-surface bg-surface/85 dark:border-ink/10 shadow-[0_24px_60px] shadow-night/12 xl:absolute xl:top-[98px] xl:left-[72px] xl:h-[544px] xl:w-[500px]',
    )}
  >
    <div className='flex h-14 shrink-0 items-center gap-2 border-b border-ink/7 px-6'>
      <span className='size-3 rounded-full bg-coral' />
      <span className='size-3 rounded-full bg-cyan' />
      <span className='size-3 rounded-full bg-mint' />
    </div>
    <div className='flex flex-col gap-7 px-6 pt-7 pb-8 font-code text-[16px] leading-8 sm:text-[22px] xl:gap-11 xl:px-9 xl:pt-9 xl:pb-10'>
      {PROJECTS.map((project, order) => (
        <p key={project.folder} className='flex h-8 items-center gap-4 whitespace-nowrap'>
          <span
            className='font-medium text-blue transition-opacity duration-200 waiting:opacity-0'
            style={after(lineStart(order))}
          >
            {project.folder}
          </span>
          <span
            className='font-semibold transition-[clip-path] duration-300 ease-[steps(9)] [clip-path:inset(0)] waiting:[clip-path:inset(0_100%_0_0)]'
            style={after(lineStart(order) + 100)}
          >
            rusu init
          </span>
        </p>
      ))}
      <p
        className='flex h-8 items-center gap-4 whitespace-nowrap transition-opacity duration-200 waiting:opacity-0'
        style={after(lineStart(PROJECTS.length))}
      >
        <span className='font-medium text-blue'>~/next</span>
        <span className='h-[26px] w-3 animate-blink rounded-xs bg-coral' />
      </p>
    </div>
  </div>
);
