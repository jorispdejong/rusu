import Image from 'next/image';
import type { CSSProperties } from 'react';

import { cn } from '@rusu/ui/class-names';
import { after } from '@rusu/ui/motion/rise';

import { PROJECTS, lineStart } from '@/home/how-it-works/projects';

const MARK_AFTER_LINE_MILLISECONDS = 800;

const DRIFT_SECONDS = [15, 19, 13, 21, 17];

export const ProjectMarks = () => (
  <div className='flex flex-wrap items-center justify-center gap-6 xl:contents'>
    {PROJECTS.map((project, order) => (
      <span
        key={project.folder}
        className={cn(
          'block size-20 transition-[opacity,scale] duration-700 ease-spring waiting:scale-50 waiting:opacity-0 xl:absolute xl:size-(--mark-size)',
          project.place,
        )}
        style={
          {
            '--mark-size': `${project.size}px`,
            ...after(lineStart(order) + MARK_AFTER_LINE_MILLISECONDS),
          } as CSSProperties
        }
      >
        <Image
          src={project.mark}
          alt=''
          width={project.size}
          height={project.size}
          className='size-full animate-drift'
          style={
            {
              '--drift-seconds': `${DRIFT_SECONDS[order % DRIFT_SECONDS.length]}s`,
              '--drift-x': '0px',
              '--drift-y': order % 2 === 0 ? '-10px' : '10px',
              '--drift-turn': order % 2 === 0 ? '10deg' : '-10deg',
            } as CSSProperties
          }
        />
      </span>
    ))}
  </div>
);
