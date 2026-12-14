import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Flow, Track } from '@/figure/flow';
import type { Owner } from '@/figure/owner';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { type Leg, type Route, legPaths } from '@/figure/route';
import { Sheet, type SheetLine } from '@/figure/sheet';
import { type LineBox, type SheetSpot, lineBoxes, sheetHeight } from '@/figure/sheet-layout';
import { StepGate } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';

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

const TRASH = 'TRASH.md';

const UNREAD: Array<{ name: string; owner: Owner }> = [
  { name: 'SEARCH.md', owner: 'project' },
  { name: 'SHARING.md', owner: 'project' },
  { name: 'the discussion', owner: 'outside' },
];

const UNREAD_FADE = 0.5;

const CARD_HEIGHT = 44;

type Ends = { from: Point; to: Point; via: Point };

type Layout = {
  width: number;
  height: number;
  sheet: SheetSpot;
  trash: Point;
  unread: Point[];
  unreadCaps: Point;
  unreadCapsAnchor: 'start' | 'end';
  caption: Point;
  captionAnchor: 'middle' | 'end';
  link: (box: LineBox, card: Point) => Ends;
  legs: (box: LineBox, ends: Ends) => Leg[];
  from: Point;
  exit: Point;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue'; strength: number }>;
};

const WIDE: Layout = {
  width: 940,
  height: 420,
  sheet: { x: 130, y: 40, width: 500 },
  trash: { x: 712, y: 300 },
  unread: [
    { x: 712, y: 64 },
    { x: 712, y: 128 },
    { x: 712, y: 192 },
  ],
  unreadCaps: { x: 712, y: 40 },
  unreadCapsAnchor: 'start',
  caption: { x: 380, y: 376 },
  captionAnchor: 'middle',
  link: (box, card) => ({
    from: { x: box.x + box.width + 14, y: box.y + box.height / 2 },
    to: { x: card.x - 10, y: card.y + CARD_HEIGHT / 2 },
    via: { x: 676, y: box.y + box.height / 2 },
  }),
  legs: box => [
    { to: { x: 84, y: 170 }, via: { x: 10, y: 176 } },
    { to: { x: 112, y: 24 }, via: { x: 72, y: 90 } },
    { to: { x: 652, y: 24 }, via: { x: 382, y: -12 } },
    { to: { x: 652, y: box.y + box.height / 2 + 44 }, via: { x: 690, y: 200 } },
    { to: { x: 680, y: 372 }, via: { x: 640, y: 380 } },
  ],
  from: { x: -60, y: 170 },
  exit: { x: 560, y: 480 },
  pools: [
    { at: { x: 380, y: 170 }, r: 330, colour: 'mint', strength: 1 },
    { at: { x: 800, y: 200 }, r: 220, colour: 'cyan', strength: 0.4 },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 650,
  sheet: { x: 46, y: 50, width: 300 },
  trash: { x: 56, y: 468 },
  unread: [
    { x: 206, y: 468 },
    { x: 56, y: 530 },
    { x: 56, y: 592 },
  ],
  unreadCaps: { x: 346, y: 452 },
  unreadCapsAnchor: 'end',
  caption: { x: 346, y: 406 },
  captionAnchor: 'end',
  link: (box, card) => ({
    from: { x: box.x + 36, y: box.y + box.height + 22 },
    to: { x: card.x + fileWidth(TRASH) / 2, y: card.y - 10 },
    via: { x: 100, y: 420 },
  }),
  legs: box => [
    { to: { x: 24, y: 30 }, via: { x: 24, y: 0 } },
    { to: { x: 24, y: 100 }, via: { x: 10, y: 66 } },
    { to: { x: 24, y: 230 }, via: { x: 6, y: 165 } },
    { to: { x: 24, y: box.y + box.height / 2 }, via: { x: 6, y: 300 } },
    { to: { x: 24, y: 490 }, via: { x: 10, y: 430 } },
  ],
  from: { x: 24, y: -50 },
  exit: { x: -50, y: 560 },
  pools: [
    { at: { x: 180, y: 220 }, r: 300, colour: 'mint', strength: 1 },
    { at: { x: 200, y: 540 }, r: 160, colour: 'cyan', strength: 0.4 },
  ],
};

const drawingOf = (layout: Layout) => {
  const { sheet } = layout;
  const height = sheetHeight(sheet, LINES);
  const link = lineBoxes(sheet, LINES).at(-1);
  if (!link) return null;
  const trashWidth = fileWidth(TRASH);
  const ends = layout.link(link, layout.trash);
  const route: Route = { from: layout.from, legs: layout.legs(link, ends), exit: layout.exit };

  return (
    <>
      {layout.pools.map(pool => (
        <Pool
          key={pool.colour}
          cx={pool.at.x}
          cy={pool.at.y}
          r={pool.r}
          colour={pool.colour}
          strength={pool.strength}
        />
      ))}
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
        <ReadSweep x={sheet.x} y={sheet.y} width={sheet.width} height={height} />
      </OnArrival>
      <Flow {...ends} owner='project' delay={1100} steps={[4, 5]} />
      <OnArrival actor='reader' stop={4}>
        <ReadSweep x={layout.trash.x} y={layout.trash.y} width={trashWidth} height={CARD_HEIGHT} />
      </OnArrival>
      <Track d={legPaths(route).slice(1).join(' ')} owner='agent' comets={2} periodMs={10000} isDashed delay={1000} />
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
  />
);
