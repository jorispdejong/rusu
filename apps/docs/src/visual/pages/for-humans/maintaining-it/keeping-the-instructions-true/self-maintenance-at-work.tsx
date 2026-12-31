import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { orbitPath } from '@/figure/agent/route';
import { Call } from '@/figure/drawings/call';
import { ReadSweep, Toast, WriteMark } from '@/figure/drawings/effects';
import { CARD_CORNER, FileCard, cardBox } from '@/figure/drawings/file-card';
import { Flow, Track } from '@/figure/drawings/flow';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow, ROW_CORNER, ROW_HEIGHT } from '@/figure/drawings/folder-row';
import { HoldsCheck } from '@/figure/drawings/holds-check';
import { Pools } from '@/figure/drawings/pool';
import { Sheet } from '@/figure/drawings/sheet';
import { SHEET_CORNER, noteHeight } from '@/figure/drawings/sheet-layout';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import { FigureText } from '@/figure/look/figure-text';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import { stepsFrom } from '@/figure/player/step-sequence';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { rowBox } from '@/visual/pages/for-humans/parts';
import { PoppedNote } from '@/visual/pages/for-humans/popped-note';

import { RewrittenRule } from './rewritten-rule';
import { type Layout, TALL, WIDE } from './self-maintenance-scene';
import {
  BRIEF_STOP,
  HAND_OFF_AT,
  HELPER_NAMES,
  HELPER_STOPS,
  LABEL,
  MANUAL,
  MANUAL_AT,
  MANUAL_STOP,
  OTHER_MOMENTS,
  PLANS_NOTE,
  POINTER_STOP,
  QUOTE,
  READ_AT,
  REASONS,
  RUNBOOK,
  RUNBOOK_AT,
  RUNBOOK_STOP,
  STEPS,
  SUMMARY,
  WORKER_STOPS,
} from './self-maintenance-story';

const ALL = stepsFrom(1, STEPS.length);

const FROM_HAND_OFF = stepsFrom(HAND_OFF_AT, STEPS.length);

const MOMENTS_HEIGHT = noteHeight(OTHER_MOMENTS.length);

const BRIEF_HEIGHT = noteHeight(2);

const drawingOf = (layout: Layout) => {
  const { quote, brief, folder, pointing, ruleSheet, runbook, plans } = layout;
  const runbookCheck = { x: runbook.x + runbook.width - 20, y: runbook.y + ROW_HEIGHT / 2 };

  return (
    <>
      <Pools pools={layout.pools} />
      <User x={layout.user.x} y={layout.user.y} label='user' delay={100} steps={[1]} />
      <Sheet
        x={quote.x}
        y={quote.y}
        width={quote.width}
        caps='the user says'
        lines={[{ text: QUOTE, kind: 'quote' }]}
        owner='user'
        delay={200}
        steps={[1]}
      />
      <Sheet
        x={layout.moments.x}
        y={layout.moments.y}
        width={layout.moments.width}
        height={MOMENTS_HEIGHT}
        caps='or when'
        lines={OTHER_MOMENTS.map(text => ({ text, kind: 'note' }))}
        owner='agent'
        delay={450}
        steps={ALL}
      />
      <Flow
        from={layout.said.from}
        to={{ x: layout.call.x, y: layout.call.y - 12 }}
        via={layout.said.via}
        owner='user'
        delay={700}
        steps={[1]}
      />
      <Part steps={ALL}>
        <Track d={orbitPath(layout.call, layout.task)} owner='agent' comets={2} periodMs={8000} delay={300} />
        <FigureText x={layout.task.x} y={layout.task.y - 2} anchor='middle' delay={400}>
          its own task
        </FigureText>
        <FigureText x={layout.task.x} y={layout.task.y + 20} kind='note' anchor='middle' delay={400}>
          keeps working
        </FigureText>
      </Part>
      <Call x={layout.call.x} y={layout.call.y} delay={900} steps={[1, HAND_OFF_AT]} />
      <OwnerOutline {...layout.starts} owner='agent' label='subagent' delay={100} steps={FROM_HAND_OFF} />
      <Flow {...layout.handOff} owner='agent' delay={100} steps={FROM_HAND_OFF} />
      <Sheet
        x={brief.x}
        y={brief.y}
        width={brief.width}
        height={BRIEF_HEIGHT}
        caps='the brief'
        lines={[
          { text: QUOTE, kind: 'quote' },
          { text: 'only what no file holds', kind: 'note' },
        ]}
        owner='agent'
        delay={500}
        steps={[HAND_OFF_AT]}
      />
      <OnArrival actor='helper' stop={BRIEF_STOP}>
        <ReadSweep x={brief.x} y={brief.y} width={brief.width} height={BRIEF_HEIGHT} corner={SHEET_CORNER} />
      </OnArrival>
      <FileCard
        x={layout.manual.x}
        y={layout.manual.y}
        name={MANUAL}
        owner='engine'
        note={layout.manualNote}
        delay={200}
        steps={[MANUAL_AT]}
      />
      <OnArrival actor='helper' stop={MANUAL_STOP}>
        <ReadSweep {...cardBox(layout.manual, MANUAL)} corner={CARD_CORNER} />
      </OnArrival>
      <FolderCard {...folder} name='_rusu/' delay={200} steps={ALL}>
        <FolderRow x={pointing.x} y={pointing.y} width={pointing.width} name='PROJECT.md' owner='project' delay={300} />
        <FolderRow x={runbook.x} y={runbook.y} width={runbook.width} name={RUNBOOK} owner='project' delay={400} />
        <FolderRow
          x={plans.x}
          y={plans.y}
          width={plans.width}
          name='plans/'
          owner='project'
          note={PLANS_NOTE}
          delay={500}
        />
      </FolderCard>
      <Flow {...layout.leads} owner='engine' delay={500} steps={stepsFrom(MANUAL_AT, STEPS.length)} />
      <Flow {...layout.pointer} owner='project' delay={200} steps={stepsFrom(READ_AT, STEPS.length)} />
      <RewrittenRule sheet={ruleSheet} />
      <OnArrival actor='helper' stop={POINTER_STOP}>
        <ReadSweep x={pointing.x} y={pointing.y} width={pointing.width} height={ROW_HEIGHT} corner={ROW_CORNER} />
      </OnArrival>
      <StepGate from={RUNBOOK_AT}>
        <HoldsCheck x={runbookCheck.x} y={runbookCheck.y} />
      </StepGate>
      <OnArrival actor='helper' stop={RUNBOOK_STOP}>
        <WriteMark {...rowBox(runbook)} corner={ROW_CORNER} check={runbookCheck} />
        {layout.toast && (
          <Toast x={layout.toast.x} y={layout.toast.y}>
            2 lines changed
          </Toast>
        )}
      </OnArrival>
      {REASONS.map(reason => (
        <PoppedNote
          key={reason.step}
          at={layout.reasons[reason.at]}
          step={reason.step}
          until={reason.step + 1}
          lines={[reason.text]}
        />
      ))}
      <Actor id='worker' route={layout.worker} stepStops={WORKER_STOPS} rest='stay' names={['a7f2']} tag='below' />
      <Actor id='helper' route={layout.helper} stepStops={HELPER_STOPS} names={HELPER_NAMES} size='subagent' />
    </>
  );
};

export const SelfMaintenanceAtWork = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
