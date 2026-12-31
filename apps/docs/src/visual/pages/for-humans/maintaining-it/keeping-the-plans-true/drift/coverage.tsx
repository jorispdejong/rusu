import { Mark } from '@/figure/acts/flip';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT } from '@/figure/agent/route';
import { CommandChip } from '@/figure/drawings/command-chip';
import { Flash, Ping } from '@/figure/drawings/effects';
import { FileCard } from '@/figure/drawings/file-card';
import { Flow } from '@/figure/drawings/flow';
import { BEAD, Commit, Pointer, Rail } from '@/figure/drawings/history';
import { Place } from '@/figure/drawings/place';
import { Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import { FigureText } from '@/figure/look/figure-text';
import { APPEAR, at } from '@/figure/look/motion';
import { midpoint } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { OnStep } from '@/figure/player/step-gate';
import { CodeBox } from '@/visual/pages/for-humans/code-box';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { chipBox, markOf } from '@/visual/pages/for-humans/parts';
import { WorkChip } from '@/visual/pages/for-humans/work-group';

import { Band } from './band';
import {
  CODE_NAMES,
  COMMITS,
  type CoverageScene,
  LINKS,
  PLAN_NAMES,
  TALL,
  WIDE,
  beadAt,
  codeCard,
  linkEnds,
  pillBox,
  pillOf,
} from './coverage-scene';
import {
  ACCOUNT_STEP,
  BAND_STEP,
  COMMAND_STEP,
  GROUND_STEP,
  LABEL,
  README_STEP,
  REFUNDS_STEP,
  STAMP_STEP,
  STEPS,
  SUMMARY,
} from './coverage-story';
import { StampChip } from './stamps';

const WRITER = 'writer';
const COMMAND_STOP = 0;
const WRITER_STOPS = STEPS.map((_, index) => (index + 1 < COMMAND_STEP ? ABSENT : COMMAND_STOP));

const COMMAND = 'rusu coverage add';

const LINK_WIDTH = 4;

const drawingOf = (layout: CoverageScene) => {
  const readme = chipBox(layout.readme, 'README.md');

  return (
    <>
      <Pools pools={layout.pools} />
      <Place {...layout.project} name='project' delay={100} steps={[GROUND_STEP]} />
      <OwnerOutline {...layout.plansOutline} owner='project' label='plan folders' delay={100} steps={[GROUND_STEP]} />
      <WorkChip {...layout.readme} name='README.md' delay={250} steps={[GROUND_STEP]} />
      {(['refunds', 'account'] as const).map((file, order) => (
        <FileCard
          key={file}
          {...layout.plans[file]}
          name={PLAN_NAMES[file]}
          owner='project'
          delay={300 + order * 100}
          steps={[GROUND_STEP]}
        />
      ))}
      <CodeBox box={layout.codeArea} steps={[GROUND_STEP]} />
      {(['refunds', 'rules', 'account'] as const).map((file, order) => (
        <FileCard
          key={file}
          {...layout.code[file]}
          name={CODE_NAMES[file]}
          owner='project'
          delay={400 + order * 100}
          steps={[GROUND_STEP]}
        />
      ))}
      <Rail
        d={`M ${layout.rail.from} ${layout.rail.y} H ${layout.rail.to}`}
        comets={1}
        periodMs={7000}
        delay={300}
        steps={[GROUND_STEP]}
      />
      <Part steps={[GROUND_STEP]}>
        <FigureText x={layout.rail.label.x} y={layout.rail.label.y} kind='caps' className='fill-ink/50' delay={400}>
          history
        </FigureText>
      </Part>
      <Part steps={[STAMP_STEP]}>
        {COMMITS.map((label, index) => (
          <Commit key={label} {...beadAt(layout, index)} kind='stamp' label={label} delay={600 + index * 200} />
        ))}
      </Part>
      <Part steps={[BAND_STEP]}>
        <Band band={layout.band} />
      </Part>
      {LINKS.map((link, order) => {
        const ends = linkEnds(layout, link.plan, link.code);
        return (
          <Part key={link.code} steps={[link.step]}>
            <Flow
              {...ends}
              via={midpoint(ends.from, ends.to)}
              owner='project'
              width={LINK_WIDTH}
              delay={200 + (order % 2) * 300}
              phase={order * 400}
            />
          </Part>
        );
      })}
      {[REFUNDS_STEP, ACCOUNT_STEP].map(step => (
        <OnStep key={step} at={[step]}>
          {LINKS.filter(link => link.step === step).map((link, order) => {
            const card = codeCard(layout, link.code);
            return (
              <Ping
                key={link.code}
                x={card.x + card.width / 2}
                y={card.y + card.height / 2}
                r={card.width / 2 + 8}
                colour='holds'
                delay={1100 + order * 300}
              />
            );
          })}
        </OnStep>
      ))}
      <Part steps={[STAMP_STEP]}>
        {LINKS.map((link, order) => {
          const pill = pillBox(pillOf(layout, link.plan, link.code));
          const bead = beadAt(layout, link.commit);
          const from = { x: pill.x + pill.width / 2, y: pill.y + pill.height };
          const to = { x: bead.x, y: bead.y - BEAD - 6 };
          const via = { x: (from.x + to.x) / 2 + layout.bend[link.code], y: (from.y + to.y) / 2 };
          return (
            <g key={link.code}>
              <g className={APPEAR} style={at(200 + order * 200)}>
                <StampChip box={pill} stamp={COMMITS[link.commit] ?? ''} />
              </g>
              <Pointer from={from} to={to} via={via} delay={800 + order * 200} />
            </g>
          );
        })}
      </Part>
      <Part steps={[README_STEP]}>
        <g className={APPEAR} style={at(200)}>
          <Mark {...markOf(readme)} kind='open' />
        </g>
      </Part>
      <CommandChip {...layout.command} command={COMMAND} delay={200} steps={[COMMAND_STEP]} />
      <OnArrival actor={WRITER} stop={COMMAND_STOP}>
        <Flash {...layout.band} corner={18} />
      </OnArrival>
      <Actor id={WRITER} route={layout.writer} stepStops={WRITER_STOPS} names={['a7f2', '3c9e', 'e41b']} />
    </>
  );
};

export const Coverage = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
