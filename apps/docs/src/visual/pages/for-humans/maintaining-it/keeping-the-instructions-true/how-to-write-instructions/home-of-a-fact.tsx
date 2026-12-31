import { FlipMark } from '@/figure/acts/flip';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import type { Route } from '@/figure/agent/route';
import { CommandChip } from '@/figure/drawings/command-chip';
import { Flash, Ping, PopCheck, ReadSweep } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { HoldsCheck } from '@/figure/drawings/holds-check';
import { Pools } from '@/figure/drawings/pool';
import { Sheet } from '@/figure/drawings/sheet';
import { LINE_CORNER, SHEET_HEAD, type SheetSpot } from '@/figure/drawings/sheet-layout';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { OnStep, StepGate } from '@/figure/player/step-gate';
import {
  RowBand,
  RowText,
  markOf,
  rowHeight,
} from '@/visual/pages/for-humans/maintaining-it/keeping-the-instructions-true/manual-row';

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

const FIRST_GAP = 10;

const ROW_GAP = 8;

const FOOT = 14;

const stackRows = (spot: SheetSpot, texts: string[][]): Box[] => {
  const width = spot.width - 32;
  return texts.reduce<Box[]>((boxes, alternatives) => {
    const previous = boxes.at(-1);
    const y = previous ? previous.y + previous.height + ROW_GAP : spot.y + SHEET_HEAD + FIRST_GAP;
    return [...boxes, { x: spot.x + 16, y, width, height: rowHeight(alternatives, width) }];
  }, []);
};

const heightOf = (spot: SheetSpot, boxes: Box[]): number => {
  const last = boxes.at(-1);
  return last ? last.y + last.height + FOOT - spot.y : SHEET_HEAD + FOOT;
};

interface CopyRowProps {
  box: Box;
}

const CopyRow = ({ box }: CopyRowProps) => {
  const mark = markOf(box);

  return (
    <g>
      <StepGate from={0} until={4}>
        <StepGate from={0} until={3} otherwise={<RowText box={box} text={COPY} isStruck />}>
          <RowBand box={box} />
          <RowText box={box} text={COPY} />
        </StepGate>
      </StepGate>
      <OnStep at={[2]}>
        <FlipMark {...mark} from='open' to='stale' delay={400} />
      </OnStep>
      <OnStep at={[3]}>
        <Flash {...box} corner={12} />
      </OnStep>
      <StepGate from={4}>
        <RowBand box={box} />
        <RowText box={box} text={LINK} kind='link' />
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
  box: Box;
}

const HomeRow = ({ box }: HomeRowProps) => {
  const mark = markOf(box);

  return (
    <g>
      <RowBand box={box} />
      <RowText box={box} text={HOME} />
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
  const [sizeBox, copy] = stackRows(uploads, [[SIZE_RULE], [COPY, LINK]]);
  const [home, searchBox] = stackRows(trash, [[HOME], [SEARCH_RULE]]);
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
      <Sheet {...uploads} height={heightOf(uploads, [sizeBox, copy])} name='UPLOADS.md' owner='project' delay={150}>
        <RowBand box={sizeBox} />
        <RowText box={sizeBox} text={SIZE_RULE} />
        <CopyRow box={copy} />
      </Sheet>
      <Sheet {...trash} height={heightOf(trash, [home, searchBox])} name='TRASH.md' owner='project' delay={350}>
        <HomeRow box={home} />
        <RowBand box={searchBox} />
        <RowText box={searchBox} text={SEARCH_RULE} />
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
        <ReadSweep x={uploads.x} y={uploads.y} width={uploads.width} height={heightOf(uploads, [sizeBox, copy])} />
        <ReadSweep x={trash.x} y={trash.y} width={trash.width} height={heightOf(trash, [home, searchBox])} />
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
