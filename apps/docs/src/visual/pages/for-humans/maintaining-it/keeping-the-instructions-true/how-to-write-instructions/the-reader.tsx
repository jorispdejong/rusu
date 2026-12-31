import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import type { Route } from '@/figure/agent/route';
import { ReadSweep } from '@/figure/drawings/effects';
import { CARD_CORNER, FileCard, cardBox } from '@/figure/drawings/file-card';
import { Flow } from '@/figure/drawings/flow';
import { Pools } from '@/figure/drawings/pool';
import { Sheet, type SheetLine } from '@/figure/drawings/sheet';
import { SHEET_CORNER, lineBoxes, sheetHeight } from '@/figure/drawings/sheet-layout';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Owner } from '@/figure/look/owner';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';

import { type Layout, TALL, TRASH, WIDE } from './the-reader-scene';

const LABEL =
  'An agent arrives cold, pointed at one manual, UPLOADS.md, and reads only that file. Around it stand what it never reads: SEARCH.md, SHARING.md, TRASH.md, and the discussion the writer had, which lies outside the project. Every rule it needs to act without harm stands in UPLOADS.md in full: an upload is checked for size before it is stored, a file in the trash never appears in search, and a file whose sharing state is unclear is treated as shared. The last line is a link that names its moment: read TRASH.md before you delete a file for good. When the agent comes to delete a file for good, it follows the link and opens TRASH.md for the procedure and the edge cases.';

const SUMMARY = 'the reader knows only the file it was pointed at; a link names when to open the next';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'arrived cold, pointed at UPLOADS.md' },
  { agent: 'a7f2', text: 'read UPLOADS.md, and no other file' },
  { agent: 'a7f2', text: 'found every rule it needs to act without harm, in full' },
  { agent: 'a7f2', text: 'came to delete a file for good, the moment the link names' },
  { agent: 'a7f2', text: 'opened TRASH.md for the procedure and the edge cases' },
];

const STEP_STOPS = [0, 1, 2, 3, 4];

const RULES = [
  'an upload is checked for size before it is stored',
  'a file in the trash never appears in search',
  'a file whose sharing state is unclear is treated as shared',
];

const LINES: SheetLine[] = [
  ...RULES.map((text): SheetLine => ({
    text,
    state: 'holds',
    steps: [2, 3],
    change: { step: 3, before: { text, steps: [2, 3] } },
  })),
  { text: 'read TRASH.md before you delete a file for good', kind: 'link', steps: [2, 4, 5] },
];

const UNREAD: Array<{ name: string; owner: Owner }> = [
  { name: 'SEARCH.md', owner: 'project' },
  { name: 'SHARING.md', owner: 'project' },
  { name: 'the discussion', owner: 'outside' },
];

const UNREAD_FADE = 0.5;

const drawingOf = (layout: Layout) => {
  const { sheet } = layout;
  const height = sheetHeight(sheet, LINES);
  const link = lineBoxes(sheet, LINES).at(-1);
  if (!link) return null;
  const ends = layout.link(link, layout.trash);
  const route: Route = { from: layout.from, legs: layout.legs(link), exit: layout.exit };

  return (
    <>
      <Pools pools={layout.pools} />
      <Sheet {...sheet} name='UPLOADS.md' owner='project' lines={LINES} delay={150} />
      <FigureText x={layout.caption.x} y={layout.caption.y} kind='note' anchor={layout.captionAnchor} delay={900}>
        the one file it was pointed at
      </FigureText>
      <Part steps={[2]}>
        <FigureText
          x={layout.unreadCaps.x}
          y={layout.unreadCaps.y}
          kind='caps'
          anchor={layout.unreadCapsAnchor}
          className='fill-ink/50'
          delay={300}
        >
          what it never reads
        </FigureText>
        <g opacity={UNREAD_FADE}>
          {UNREAD.map((item, order) => {
            const spot = layout.unread[order];
            if (!spot) return null;
            return (
              <FileCard
                key={item.name}
                x={spot.x}
                y={spot.y}
                name={item.name}
                owner={item.owner}
                delay={400 + order * 120}
              />
            );
          })}
        </g>
      </Part>
      <Part steps={[2, 5]}>
        <StepGate
          from={5}
          otherwise={
            <g opacity={UNREAD_FADE}>
              <FileCard x={layout.trash.x} y={layout.trash.y} name={TRASH} owner='project' delay={760} />
            </g>
          }
        >
          <FileCard x={layout.trash.x} y={layout.trash.y} name={TRASH} owner='project' />
        </StepGate>
      </Part>
      <OnArrival actor='reader' stop={1}>
        <ReadSweep x={sheet.x} y={sheet.y} width={sheet.width} height={height} corner={SHEET_CORNER} />
      </OnArrival>
      <Flow {...ends} owner='project' delay={1100} steps={[4, 5]} />
      <OnArrival actor='reader' stop={4}>
        <ReadSweep {...cardBox(layout.trash, TRASH)} corner={CARD_CORNER} />
      </OnArrival>
      <Actor id='reader' route={route} stepStops={STEP_STOPS} names={['a7f2']} />
    </>
  );
};

export const TheReader = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
