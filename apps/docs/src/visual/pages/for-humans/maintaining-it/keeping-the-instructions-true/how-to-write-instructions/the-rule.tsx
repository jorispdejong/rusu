import { Fragment } from 'react';

import { Rewrite } from '@/figure/acts/rewrite';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT } from '@/figure/agent/route';
import { Ping, ReadSweep } from '@/figure/drawings/effects';
import { Pools } from '@/figure/drawings/pool';
import { Sheet } from '@/figure/drawings/sheet';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { Part } from '@/figure/player/part';
import { OnStep, StepGate } from '@/figure/player/step-gate';

import { Course } from './course';
import { PARTS } from './the-rule-parts';
import { type Layout, TALL, WIDE, courseMiddle, routeOf } from './the-rule-scene';

const LABEL =
  'A rule drawn as a wall of six courses, each closing one way a rule fails: a property of the good result, a reason that names what breaks, the wrong action quoted, a test for a judgement call, the excuse closed, and a strength that matches the stakes. The wall starts as six gaps. The least willing reader, an agent that wants to skip the rule in the middle of a task, slips through each gap with its excuse, such as "tidying up is not deleting". The part that closes that gap lands, the excuse is struck, and the rule is written out beside the wall: a deleted file stays for its full term, because a mistaken delete is for good; not "cleared old files to free space"; ask: might its owner want it back?; even when it looks like a duplicate; never empty another user\'s trash.';

const SUMMARY = 'a rule is built from parts; each part closes one way it fails';

const STEPS: FigureStep[] = PARTS.map(part => ({ agent: 'a7f2', text: part.step }));

const STEP_STOPS = [0, 1, 2, 3, 4, 5];

const HIDDEN_IN_STORY = STEP_STOPS.map(() => ABSENT);

const ACTORS = ['skipper', 'prober'];

const GAP_REACH = 0.45;

interface RuleRowProps {
  layout: Layout;
  index: number;
}

const RuleRow = ({ layout, index }: RuleRowProps) => {
  const part = PARTS[index];
  if (!part) return null;
  const row = layout.rowAt(index, courseMiddle(layout, index));

  return (
    <Part steps={[index + 1]}>
      {layout.hasNumbers && (
        <text x={row.x - 24} y={row.y} className='fill-ink/45 font-code text-[13.5px] font-semibold'>
          {index + 1}
        </text>
      )}
      <OnStep at={[index + 1]}>
        <Rewrite x={row.x} y={row.y} before={part.excuse} after={part.text} look='text' delay={350} />
      </OnStep>
      <StepGate from={index + 2}>
        <text x={row.x} y={row.y} className='fill-ink font-text text-[14px] font-medium'>
          {part.text}
        </text>
      </StepGate>
    </Part>
  );
};

const drawingOf = (layout: Layout) => {
  const { rule, wall } = layout;
  const throughGap = routeOf(layout, wall.x + wall.width * GAP_REACH);
  const alongWall = routeOf(layout, wall.x - 8);

  return (
    <>
      <Pools pools={layout.pools} />
      <FigureText x={layout.wallCaps.x} y={layout.wallCaps.y} kind='caps' className='fill-ink/60' delay={100}>
        one rule, six parts
      </FigureText>
      <Sheet {...rule} owner='project' caps='the rule' delay={200}>
        {PARTS.map((part, index) => (
          <RuleRow key={part.name} layout={layout} index={index} />
        ))}
      </Sheet>
      {PARTS.map((part, index) => (
        <Course key={part.name} layout={layout} index={index} />
      ))}
      <FigureText x={layout.readerNote.x} y={layout.readerNote.y} kind='note' delay={600}>
        the least willing reader
      </FigureText>
      {PARTS.map((part, index) => {
        const middle = courseMiddle(layout, index);
        const row = layout.rowAt(index, middle);
        return (
          <Fragment key={part.name}>
            {ACTORS.map(actor => (
              <OnArrival key={actor} actor={actor} stop={index}>
                <Ping x={wall.x + wall.width - 22} y={middle - 1} r={14} colour='holds' delay={250} />
                <ReadSweep
                  x={row.x - 12}
                  y={row.y - 19}
                  width={rule.x + rule.width - row.x - 4}
                  height={28}
                  corner={9}
                />
              </OnArrival>
            ))}
          </Fragment>
        );
      })}
      <Actor
        id='skipper'
        route={throughGap}
        stepStops={STEP_STOPS}
        restStop={ABSENT}
        rest='stay'
        names={['a7f2']}
        tag={layout.tag}
      />
      <Actor id='prober' route={alongWall} stepStops={HIDDEN_IN_STORY} names={['a7f2']} tag={layout.tag} />
    </>
  );
};

export const TheRule = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
