import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT } from '@/figure/agent/route';
import { COMMAND_CORNER, CommandChip } from '@/figure/drawings/command-chip';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { Place } from '@/figure/drawings/place';
import { Pools } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { Box } from '@/figure/look/point';
import { OnStep } from '@/figure/player/step-gate';

import { COMMANDS, type CommandsScene, ORDER, TALL, WIDE, chipAt, chipOf } from './the-commands-scene';
import { STORE_CORNER, Store } from './the-commands-store';
import { ANSWER_STEP, COMMANDS_STEP, LABEL, READ_STEP, STEPS, SUMMARY } from './the-commands-story';
import { CommandsView } from './the-commands-view';

const RAISER = 'raiser';
const RESOLVER = 'resolver';
const RAISER_STOPS = [ABSENT, 0, ABSENT, ABSENT, ABSENT, ABSENT];
const RESOLVER_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, 0, 1];

interface RunProps {
  box: Box;
}

const UserRun = ({ box }: RunProps) => (
  <rect
    aria-hidden='true'
    x={box.x - 3}
    y={box.y - 3}
    width={box.width + 6}
    height={box.height + 6}
    rx={COMMAND_CORNER + 3}
    strokeWidth='2'
    className='fill-ink/6 stroke-ink/60'
    style={{ animation: 'figure-flash 1600ms ease-out both' }}
  />
);

const drawingOf = (layout: CommandsScene) => (
  <>
    <Pools pools={layout.pools} />
    <Place {...layout.program} name='the rusu program' isOutside delay={100} steps={[COMMANDS_STEP]} />
    {ORDER.map((command, order) => (
      <CommandChip
        key={command}
        {...chipAt(layout.chips, command)}
        command={COMMANDS[command]}
        delay={250 + order * 120}
        steps={[COMMANDS_STEP]}
      />
    ))}
    <Store store={layout.store} />
    <CommandsView view={layout.view} />
    <User {...layout.user} label='user' delay={200} steps={[COMMANDS_STEP]} />
    {layout.viewRuns.map(run => (
      <Flow key={`${run.to.x}-${run.to.y}`} {...run} owner='outside' steps={[READ_STEP]} />
    ))}
    {layout.userRuns && <Flow {...layout.userRuns} owner='outside' steps={[ANSWER_STEP]} />}
    <OnStep at={[READ_STEP]}>
      <UserRun box={chipOf(layout.chips, 'list')} />
      <UserRun box={chipOf(layout.chips, 'show')} />
    </OnStep>
    <OnStep at={[ANSWER_STEP]}>
      <UserRun box={chipOf(layout.chips, 'answer')} />
    </OnStep>
    <OnArrival actor={RAISER} stop={0}>
      <Flash {...chipOf(layout.chips, 'raise')} corner={COMMAND_CORNER} />
    </OnArrival>
    <OnArrival actor={RESOLVER} stop={0}>
      <Flash {...chipOf(layout.chips, 'list')} corner={COMMAND_CORNER} />
      <ReadSweep {...layout.store} corner={STORE_CORNER} />
    </OnArrival>
    <OnArrival actor={RESOLVER} stop={1}>
      <Flash {...chipOf(layout.chips, 'resolve')} corner={COMMAND_CORNER} />
    </OnArrival>
    <Actor id={RAISER} route={layout.raiser} stepStops={RAISER_STOPS} restStop={ABSENT} rest='stay' names={['a7f2']} />
    <Actor id={RESOLVER} route={layout.resolver} stepStops={RESOLVER_STOPS} names={['e41b', '9b05', 'c2d7']} />
  </>
);

export const TheCommands = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
