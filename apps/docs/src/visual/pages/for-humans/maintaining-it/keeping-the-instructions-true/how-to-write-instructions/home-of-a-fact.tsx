import { FlipMark } from '@/figure/acts/flip';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import type { Route } from '@/figure/agent/route';
import { CommandChip } from '@/figure/drawings/command-chip';
import { Flash, Ping, PopCheck, ReadSweep } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { HoldsCheck } from '@/figure/drawings/holds-check';
import { Pools } from '@/figure/drawings/pool';
import { Sheet, type SheetLine } from '@/figure/drawings/sheet';
import {
  LINE_CORNER,
  type LineBox,
  SHEET_CORNER,
  lineBoxes,
  lineMarkAt,
  sheetBox,
  sheetHeight,
} from '@/figure/drawings/sheet-layout';
import { type LineLook, SheetLineView } from '@/figure/drawings/sheet-line';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { OWNER_COLOUR } from '@/figure/look/owner';
import { Part } from '@/figure/player/part';
import { OnStep, StepGate } from '@/figure/player/step-gate';

import { type Layout, SEARCH, TALL, WIDE, middleOf } from './home-of-a-fact-scene';

const LABEL =
  'Two manuals, UPLOADS.md and TRASH.md. The fact of how long a trashed file is kept is stated in both. An agent searches the manuals for the fact with grep and finds the two copies have come apart: UPLOADS.md says a trashed file is kept for 30 days, TRASH.md says it is kept until it expires. The fact lives in TRASH.md, the file its readers open first. The agent deletes the copy in UPLOADS.md and puts a link to TRASH.md in its place, so the fact has one home and stays true.';

const SUMMARY = 'two copies of a fact come apart; one home with links stays true';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'searched the manuals for how long a trashed file is kept' },
  { agent: 'a7f2', text: 'found the fact stated twice, and the copies have come apart' },
  { agent: 'a7f2', text: 'deleted the copy in UPLOADS.md' },
  { agent: 'a7f2', text: 'linked to its one home, the file its readers open first' },
];

const STEP_STOPS = [0, 1, 2, 3];

const SIZE_RULE = 'an upload is checked for size before it is stored';

const COPY = 'a trashed file is kept for 30 days';

const LINK = 'read TRASH.md before you restore a file';

const HOME = 'a trashed file is kept until it expires';

const SEARCH_RULE = 'a file in the trash never appears in search';

const READERS = 'the file its readers open first';

const NOTE_DROP = 22;

const UPLOADS_LINES: SheetLine[] = [
  { text: SIZE_RULE },
  { text: LINK, kind: 'link', change: { step: 4, before: { text: COPY, kind: 'rule' } } },
];

const TRASH_LINES: SheetLine[] = [{ text: HOME }, { text: SEARCH_RULE }];

interface StatementProps {
  box: LineBox;
  line: LineLook;
}

const Statement = ({ box, line }: StatementProps) => (
  <SheetLineView line={line} box={box} colour={OWNER_COLOUR.project} />
);

interface CopyRowProps {
  box: LineBox;
}

const CopyRow = ({ box }: CopyRowProps) => {
  const mark = lineMarkAt(box);

  return (
    <g>
      <StepGate from={0} until={4}>
        <StepGate from={0} until={3} otherwise={<Statement box={box} line={{ text: COPY, state: 'struck' }} />}>
          <Statement box={box} line={{ text: COPY }} />
        </StepGate>
      </StepGate>
      <OnStep at={[2]}>
        <FlipMark {...mark} from='open' to='stale' delay={400} />
      </OnStep>
      <OnStep at={[3]}>
        <Flash {...box} corner={LINE_CORNER} />
      </OnStep>
      <StepGate from={4}>
        <Statement box={box} line={{ text: LINK, kind: 'link' }} />
      </StepGate>
      <OnStep at={[4]}>
        <PopCheck {...mark} delay={500} />
      </OnStep>
      <StepGate from={5}>
        <HoldsCheck {...mark} />
      </StepGate>
    </g>
  );
};

interface HomeRowProps {
  box: LineBox;
}

const HomeRow = ({ box }: HomeRowProps) => {
  const mark = lineMarkAt(box);

  return (
    <g>
      <Statement box={box} line={{ text: HOME }} />
      <OnStep at={[4]}>
        <PopCheck {...mark} delay={1500} />
      </OnStep>
      <StepGate from={5}>
        <HoldsCheck {...mark} />
      </StepGate>
    </g>
  );
};

const drawingOf = (layout: Layout) => {
  const { uploads, trash } = layout;
  const [sizeBox, copy] = lineBoxes(uploads, UPLOADS_LINES);
  const [home, searchBox] = lineBoxes(trash, TRASH_LINES);
  if (!sizeBox || !copy || !home || !searchBox) return null;
  const route: Route = {
    from: layout.from,
    legs: layout.stops(copy, home),
    exit: layout.exit,
    exitVia: layout.exitVia,
  };

  return (
    <>
      <Pools pools={layout.pools} />
      <CommandChip {...layout.search} command={SEARCH} delay={100} steps={[1, 2]} />
      <Sheet {...uploads} height={sheetHeight(uploads, UPLOADS_LINES)} name='UPLOADS.md' owner='project' delay={150}>
        <Statement box={sizeBox} line={{ text: SIZE_RULE }} />
        <CopyRow box={copy} />
      </Sheet>
      <Sheet {...trash} height={sheetHeight(trash, TRASH_LINES)} name='TRASH.md' owner='project' delay={350}>
        <HomeRow box={home} />
        <Statement box={searchBox} line={{ text: SEARCH_RULE }} />
      </Sheet>
      <Part steps={[4]}>
        <FigureText
          x={layout.homeCaps.at.x}
          y={layout.homeCaps.at.y}
          kind='caps'
          anchor={layout.homeCaps.anchor}
          className='fill-ink/60'
          delay={1200}
        >
          the fact&apos;s one home
        </FigureText>
        <FigureText
          x={layout.homeCaps.at.x}
          y={layout.homeCaps.at.y + NOTE_DROP}
          kind='note'
          anchor={layout.homeCaps.anchor}
          delay={1300}
        >
          {READERS}
        </FigureText>
        <Flow {...layout.flow(copy, home)} owner='project' delay={900} />
      </Part>
      <OnArrival actor='keeper' stop={0}>
        <ReadSweep {...sheetBox(uploads, UPLOADS_LINES)} corner={SHEET_CORNER} />
        <ReadSweep {...sheetBox(trash, TRASH_LINES)} corner={SHEET_CORNER} />
      </OnArrival>
      <OnArrival actor='keeper' stop={1}>
        <Ping {...middleOf(home)} r={20} colour='holds' />
      </OnArrival>
      <OnArrival actor='keeper' stop={2}>
        <ReadSweep {...copy} corner={LINE_CORNER} />
      </OnArrival>
      <Actor id='keeper' route={route} stepStops={STEP_STOPS} names={['a7f2']} />
    </>
  );
};

export const HomeOfAFact = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
