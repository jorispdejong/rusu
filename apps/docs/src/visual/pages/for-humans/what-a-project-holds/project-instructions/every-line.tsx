import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT } from '@/figure/agent/route';
import { ReadSweep } from '@/figure/drawings/effects';
import { Pools } from '@/figure/drawings/pool';
import { Sheet, type SheetLine } from '@/figure/drawings/sheet';
import { lineBoxes, sheetHeight } from '@/figure/drawings/sheet-layout';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { OWNER_COLOUR } from '@/figure/look/owner';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';

import { EVERY_LINE_SCENES, type EveryLineScene, READER_DROP, slotOf } from './every-line-scene';

const LABEL =
  'Every agent reads every line. PROJECT.md is read by every agent, in every session. A convention, testing.md, is read only by an agent that tests a flow. The plan of a part, refunds.md, is read only by an agent that works on refunds. Agent a7f2 has three rules to write down. Any agent can break the rule that work is committed on main, so it goes into PROJECT.md. The rule that tests run on a fresh database matters only to testing, so it goes into testing.md. The fact that refunds go back to the card is about refunds only, so it goes into the plan of refunds. Then agent after agent arrives. Each reads PROJECT.md, and then only what its own work needs.';

const SUMMARY = 'every agent reads all of PROJECT.md, so it holds only what the whole project holds to';

const STEPS: FigureStep[] = [
  { text: 'PROJECT.md is read by every agent, in every session' },
  { text: 'a convention is read only by an agent that does its kind of work' },
  { text: 'the plan of a part is read only by an agent that works on that part' },
  { agent: 'a7f2', text: 'has three rules to write down' },
  { agent: 'a7f2', text: 'any agent can break this one, so it goes into PROJECT.md' },
  { agent: 'a7f2', text: 'this one is for testing only, so it goes into testing.md' },
  { agent: 'a7f2', text: 'this one is about refunds only, so it goes into the plan of refunds' },
];

const NOTE_STEP = 4;

type Home = { name: string; kind?: string; reader: string; shownAt: number; rule: string; landsAt: number };

const HOMES: Home[] = [
  { name: 'PROJECT.md', reader: 'read in every session', shownAt: 1, rule: 'work is committed on main', landsAt: 5 },
  {
    name: 'testing.md',
    kind: 'convention',
    reader: 'read when testing a flow',
    shownAt: 2,
    rule: 'tests run on a fresh database',
    landsAt: 6,
  },
  {
    name: 'refunds.md',
    kind: 'plan',
    reader: 'read for work on refunds',
    shownAt: 3,
    rule: 'refunds go back to the card',
    landsAt: 7,
  },
];

const NOTE_LINES: SheetLine[] = HOMES.map(home => ({
  text: home.rule,
  state: 'struck',
  change: { step: home.landsAt, before: { text: home.rule } },
}));

const WRITER = 'writer';
const AT_NOTE = 0;
const WRITER_STOPS = [ABSENT, ABSENT, ABSENT, AT_NOTE, AT_NOTE, AT_NOTE, AT_NOTE];
const NO_STOPS = WRITER_STOPS.map(() => ABSENT);

const TESTER = 'tester';
const REFUNDER = 'refunder';
const AT_PROJECT = 0;
const AT_OWN_WORK = 1;
const READERS = [
  { id: TESTER, names: ['3c9e', '9b05'], home: 1 },
  { id: REFUNDER, names: ['e41b', '5d10'], home: 2 },
];

const SHEET_CORNER = 20;
const RULE_BASELINE = 24;
const RULE_DOT = 13;
const RULE_TEXT = 26;

interface RuleLineProps {
  box: Box;
  text: string;
}

const RuleLine = ({ box, text }: RuleLineProps) => (
  <g>
    <rect {...box} rx='11' className='fill-cyan/[0.09] stroke-cyan/40' strokeWidth='1' />
    <circle cx={box.x + RULE_DOT} cy={box.y + box.height / 2} r='3' fill={OWNER_COLOUR.project} />
    <text x={box.x + RULE_TEXT} y={box.y + RULE_BASELINE} className='fill-ink font-text text-[14px] font-medium'>
      {text}
    </text>
  </g>
);

const drawingOf = (scene: EveryLineScene) => {
  const noteBoxes = lineBoxes(scene.note, NOTE_LINES);
  const noteHeight = sheetHeight(scene.note, NOTE_LINES);

  return (
    <>
      <Pools pools={scene.pools} />
      {HOMES.map((home, index) => {
        const box = scene.homes[index]!;
        const slot = slotOf(box);
        const from = noteBoxes[index]!;
        return (
          <g key={home.name}>
            <Sheet
              {...box}
              name={home.name}
              note={home.kind}
              owner='project'
              delay={100}
              steps={[home.shownAt, home.landsAt]}
            />
            <Part steps={[home.shownAt, home.landsAt]}>
              <FigureText
                x={box.x + box.width / 2}
                y={box.y + box.height + READER_DROP}
                kind='note'
                anchor='middle'
                delay={350}
              >
                {home.reader}
              </FigureText>
            </Part>
            <Part steps={[home.landsAt]}>
              <Travel from={{ x: from.x, y: from.y }} to={{ x: slot.x, y: slot.y }} delay={200}>
                <RuleLine box={slot} text={home.rule} />
              </Travel>
            </Part>
          </g>
        );
      })}
      <Sheet
        {...scene.note}
        height={noteHeight}
        caps='to write down'
        owner='agent'
        lines={NOTE_LINES}
        steps={[NOTE_STEP, ...HOMES.map(home => home.landsAt)]}
      />
      <Actor id={WRITER} route={scene.writer} stepStops={WRITER_STOPS} rest='stay' restStop={ABSENT} names={['a7f2']} />
      {READERS.map((reader, order) => (
        <g key={reader.id}>
          <OnArrival actor={reader.id} stop={AT_PROJECT}>
            <ReadSweep {...scene.homes[0]!} corner={SHEET_CORNER} />
          </OnArrival>
          <OnArrival actor={reader.id} stop={AT_OWN_WORK}>
            <ReadSweep {...scene.homes[reader.home]!} corner={SHEET_CORNER} />
          </OnArrival>
          <Actor id={reader.id} route={scene.readers[order]!} stepStops={NO_STOPS} names={reader.names} />
        </g>
      ))}
    </>
  );
};

export const EveryLine = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: EVERY_LINE_SCENES.wide.width,
      height: EVERY_LINE_SCENES.wide.height,
      drawing: drawingOf(EVERY_LINE_SCENES.wide),
    }}
    tall={{
      width: EVERY_LINE_SCENES.tall.width,
      height: EVERY_LINE_SCENES.tall.height,
      drawing: drawingOf(EVERY_LINE_SCENES.tall),
    }}
    isNarrated={false}
  />
);
