import { Actor } from '@/figure/agent/actor';
import { ABSENT } from '@/figure/agent/route';
import { Pool } from '@/figure/drawings/pool';
import { Sheet, type SheetLine } from '@/figure/drawings/sheet';
import { SHEET_CORNER, sheetBox } from '@/figure/drawings/sheet-layout';
import { FigureText } from '@/figure/look/figure-text';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/for-humans/added';

import type { Need } from './need';

const QUESTION = 'How do users sign in?';

const THINKING: SheetLine[] = [
  { text: QUESTION, kind: 'name' },
  { text: 'one form for both', kind: 'note', state: 'struck', steps: [2] },
  { text: 'a magic link by email', kind: 'note', state: 'struck', steps: [2] },
  { text: 'sign-in first, then account', kind: 'note', steps: [2] },
];

const WRITTEN: SheetLine[] = [
  { text: QUESTION, kind: 'name' },
  { text: 'one form for both', kind: 'note', state: 'struck' },
  { text: 'a magic link by email', kind: 'note', state: 'struck' },
  { text: 'sign-in first, then account', kind: 'note' },
];

const THINK = {
  height: 214,
  writer: { x: 54, y: 124 },
  session: { x: 14, y: 34, width: 372, height: 166 },
  thought: { x: 120, y: 48 },
  plan: { x: 100, y: 34 },
  sheetWidth: 256,
};

const TRAIL: Array<{ share: number; r: number }> = [
  { share: 0.3, r: 2.5 },
  { share: 0.58, r: 3.5 },
  { share: 0.86, r: 4.5 },
];

const ThinkDrawing = () => {
  const thought = sheetBox({ ...THINK.thought, width: THINK.sheetWidth, isNote: true }, THINKING);
  const plan = sheetBox({ ...THINK.plan, width: THINK.sheetWidth }, WRITTEN);
  return (
    <>
      <Pool cx={200} cy={110} r={200} colour='cyan' />
      <Part steps={[1]} until={3}>
        <rect
          {...THINK.session}
          rx='24'
          strokeWidth='1.6'
          strokeDasharray='5 6'
          className='fill-coral/[0.04] stroke-coral/55'
        />
        <FigureText x={THINK.session.x + 18} y={THINK.session.y - 10} kind='caps' className='fill-coral/80'>
          one session
        </FigureText>
        {TRAIL.map(dot => (
          <circle
            key={dot.share}
            cx={THINK.writer.x + (thought.x - 8 - THINK.writer.x) * dot.share}
            cy={THINK.writer.y + (thought.y + thought.height / 2 - THINK.writer.y) * dot.share}
            r={dot.r}
            className='fill-coral/55'
          />
        ))}
        <Sheet {...thought} owner='agent' lines={THINKING} delay={200} />
      </Part>
      <Part steps={[3]} until={4}>
        <rect
          {...thought}
          rx={SHEET_CORNER}
          strokeWidth='1.4'
          strokeDasharray='5 6'
          className='fill-none stroke-ink/25'
        />
        <FigureText
          x={thought.x + thought.width / 2}
          y={thought.y + thought.height / 2 + 5}
          kind='note'
          anchor='middle'
        >
          gone with the session
        </FigureText>
      </Part>
      <Part steps={[4]}>
        <Added step={4} box={plan} corner={SHEET_CORNER}>
          <Sheet {...plan} owner='project' name='sign-in' note='plan' lines={WRITTEN} />
        </Added>
      </Part>
      <Actor
        id='writer'
        route={{
          from: { x: -30, y: THINK.writer.y },
          legs: [
            { to: THINK.writer, tag: 'below' },
            { to: { x: THINK.writer.x + 2, y: THINK.writer.y }, tag: 'below' },
          ],
          exit: { x: -30, y: THINK.writer.y },
        }}
        stepStops={[0, 0, ABSENT, 1]}
        rest='stay'
        restStop={ABSENT}
        names={['a7f2']}
      />
    </>
  );
};

export const A_PLACE_TO_PLAN: Need = {
  name: 'A place to plan',
  label:
    'A place to plan. Agent a7f2 starts on a question, how do users sign in, inside one session. It thinks it through: one form for both is tried and struck, a magic link by email is tried and struck, and sign-in first, then account holds. The session ends, and the thinking is gone with it. With a place to plan, the same thinking is written down in a plan, sign-in, and the plan stays after the agent has left.',
  summary: 'every agent needs a place to plan, one that outlives the session',
  steps: [
    { agent: 'a7f2', text: 'starts on a question, inside one session' },
    { agent: 'a7f2', text: 'thinks it through: ideas tried, two dropped, one holds' },
    { text: 'the session ends, and the thinking is gone with it' },
    { agent: 'a7f2', text: 'writes the thinking down in a plan, and the plan stays' },
  ],
  height: THINK.height,
  Drawing: ThinkDrawing,
};
