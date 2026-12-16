import { after } from '@rusu/ui/motion/rise';

import { PROJECTS, lineStart } from '@/home/how-it-works/projects';

const THREAD_ORIGIN = 572;
const THREAD_AFTER_LINE_MILLISECONDS = 300;

export const Threads = () => (
  <svg
    aria-hidden='true'
    viewBox='0 0 1376 740'
    className='pointer-events-none absolute top-0 left-0 hidden h-[740px] w-[1376px] xl:block'
  >
    <defs>
      <linearGradient id='thread' x1={THREAD_ORIGIN} y1='0' x2='1160' y2='0' gradientUnits='userSpaceOnUse'>
        <stop offset='0' stopColor='var(--color-blue)' stopOpacity='0.6' />
        <stop offset='1' stopColor='var(--color-cyan)' stopOpacity='0.95' />
      </linearGradient>
    </defs>
    {PROJECTS.map((project, order) => (
      <path
        key={project.folder}
        d={project.thread}
        pathLength='1'
        fill='none'
        stroke='url(#thread)'
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeDasharray='1'
        className='transition-[stroke-dashoffset] duration-700 ease-out waiting:[stroke-dashoffset:1]'
        style={after(lineStart(order) + THREAD_AFTER_LINE_MILLISECONDS)}
      />
    ))}
    {PROJECTS.map((project, order) => (
      <circle
        key={project.folder}
        cx={THREAD_ORIGIN}
        cy={project.threadStart}
        r='4'
        fill='var(--color-surface)'
        stroke='var(--color-blue)'
        strokeWidth='1.5'
        className='transition-opacity duration-300 waiting:opacity-0'
        style={after(lineStart(order) + THREAD_AFTER_LINE_MILLISECONDS)}
      />
    ))}
  </svg>
);
