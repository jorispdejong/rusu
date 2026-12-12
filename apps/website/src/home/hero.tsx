import { FloatingMark } from '@/home/floating-mark';
import { HeroField } from '@/home/hero-field';
import { NARROW_HERO_MARKS } from '@/home/hero-marks';
import { PromptActions } from '@/prompt/prompt-actions';
import { Pool } from '@/section/pool';
import { Stress } from '@/section/stress';

const HEADLINE_LINES = [
  { text: 'The project', isStressed: false },
  { text: 'engine', isStressed: false },
  { text: 'for agents', isStressed: true },
];

const LINE_STEP_MILLISECONDS = 90;
const ACTIONS_DELAY_MILLISECONDS = 380;

export const Hero = () => (
  <section className='relative -mt-(--site-header-height) flex min-h-[max(100svh,640px)] items-center justify-center overflow-clip bg-linear-to-b from-ground via-cyan/5 via-60% to-ground py-(--site-header-height)'>
    <div
      aria-hidden='true'
      className='pointer-events-none absolute top-[calc(50%+20px)] left-1/2 h-[960px] w-[1440px] -translate-1/2'
    >
      <Pool className='top-5 left-[300px] size-[840px] from-mint/70' />
      <Pool className='-top-[120px] left-[1000px] size-[700px] from-blue/12' />
      <HeroField />
    </div>
    <div aria-hidden='true' className='pointer-events-none absolute inset-0 lg:hidden'>
      {NARROW_HERO_MARKS.map((mark, order) => (
        <FloatingMark
          key={mark.name}
          image={mark.image}
          size={mark.size}
          degrees={mark.degrees}
          order={order}
          isInkDrawing={mark.isInkDrawing}
          className='absolute'
          style={{ left: `${mark.leftPercent}%`, top: `${mark.topPercent}%` }}
        />
      ))}
    </div>
    <div className='relative flex w-full max-w-[800px] flex-col items-center gap-9 px-5 lg:gap-11'>
      <h1 className='text-center font-display text-[46px] leading-[1] font-semibold tracking-[-0.045em] sm:text-[72px] lg:text-[100px]'>
        {HEADLINE_LINES.map((line, order) => (
          <span
            key={line.text}
            className='block animate-rise'
            style={{ animationDelay: `${order * LINE_STEP_MILLISECONDS}ms` }}
          >
            {line.isStressed ? <Stress>{line.text}</Stress> : line.text}
          </span>
        ))}
      </h1>
      <PromptActions
        className='flex max-w-full animate-rise flex-col items-center gap-[22px]'
        style={{ animationDelay: `${ACTIONS_DELAY_MILLISECONDS}ms` }}
        linkClassName='rounded-sm font-bold transition-colors hover:text-blue'
      />
    </div>
  </section>
);
