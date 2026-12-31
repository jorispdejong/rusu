import { TypedLine } from '@/figure/acts/typed-line';
import { FigureText } from '@/figure/look/figure-text';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';

import { APPROACH_STEP, CURSOR_STEP, PLANS_STEP, THREADS_STEP, WHAT_STEP } from './readme-steps';
import { LINE_INSET, SECTION_INSET } from './scene';

const ENTRY = '[~] refunds.md';

type Sections = {
  whatWhy: number;
  approach: number;
  intentRule: number;
  plans: number;
  entry: number;
  plansRule: number;
  cursor: number;
  cursorRule: number;
  threads: number;
};

const SECTIONS: Sections = {
  whatWhy: 76,
  approach: 102,
  intentRule: 116,
  plans: 138,
  entry: 162,
  plansRule: 176,
  cursor: 198,
  cursorRule: 212,
  threads: 234,
};

interface ReadmeSectionsProps {
  sheet: Box;
}

export const ReadmeSections = ({ sheet }: ReadmeSectionsProps) => {
  const left = sheet.x + SECTION_INSET;
  const right = sheet.x + sheet.width - SECTION_INSET;
  const row = (key: keyof Sections) => sheet.y + SECTIONS[key];
  const rule = (key: keyof Sections) => (
    <line
      x1={left}
      x2={right}
      y1={row(key)}
      y2={row(key)}
      strokeDasharray='2 5'
      strokeLinecap='round'
      className='stroke-ink/15'
    />
  );

  return (
    <>
      <Part steps={[WHAT_STEP]}>
        <FigureText x={left} y={row('whatWhy')}>
          What &amp; why
        </FigureText>
        <FigureText x={right} y={row('whatWhy')} kind='note' anchor='end'>
          the problem
        </FigureText>
      </Part>
      <Part steps={[APPROACH_STEP]}>
        <FigureText x={left} y={row('approach')}>
          Approach
        </FigureText>
        <TypedLine x={right - 26} y={row('approach')} text='TBD' delay={300} className='fill-ink/60' />
      </Part>
      {rule('intentRule')}
      <Part steps={[PLANS_STEP]}>
        <FigureText x={left} y={row('plans')}>
          Plans
        </FigureText>
        <TypedLine x={sheet.x + LINE_INSET} y={row('entry')} text={ENTRY} delay={300} />
      </Part>
      {rule('plansRule')}
      <Part steps={[CURSOR_STEP]}>
        <FigureText x={left} y={row('cursor')}>
          Cursor
        </FigureText>
        <FigureText x={right} y={row('cursor')} kind='mono' anchor='end' className='fill-coral font-semibold'>
          refunds.md
        </FigureText>
      </Part>
      {rule('cursorRule')}
      <Part steps={[THREADS_STEP]}>
        <FigureText x={left} y={row('threads')}>
          Open threads
        </FigureText>
        <FigureText x={right} y={row('threads')} kind='note' anchor='end'>
          the unknowns
        </FigureText>
      </Part>
    </>
  );
};
