import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { CommandChip } from '@/figure/command-chip';
import { StillToast, WriteMark } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Flow, Track } from '@/figure/flow';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import type { Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';
import { Timeline } from '@/figure/timeline';

const LABEL =
  'Two timelines. The upper one is Rusu, with its versions v0.3.0, v0.4.0 and later v0.5.0. The lower one is the project. The agent a7f2 upgrades the project to 0.3.0, and the record, rusu.toml, holds that version. The commit that changed the record is the point. After the point the project edits engine files. rusu upgrade --check compares the recorded 0.3.0 with the newest tag of the source, v0.4.0, and writes nothing. A finished upgrade records 0.4.0, and its commit is the new point.';

const SUMMARY = 'the record holds a version of Rusu; its commit is a point in the project';

const STEPS: FigureStep[] = [
  { text: 'Rusu tagged its versions: v0.3.0, then v0.4.0' },
  { agent: 'a7f2', text: 'upgraded the project to 0.3.0, and rusu.toml recorded it' },
  { text: 'the commit that changed the record is the point' },
  { text: 'the project edited engine files after the point' },
  { agent: 'a7f2', text: 'ran rusu upgrade --check: 0.4.0 is newer than 0.3.0' },
  { agent: 'a7f2', text: 'finished the upgrade: the record holds 0.4.0, at a new point' },
];

const STEP_STOPS = [-1, 0, 0, 0, 1, 2];

const RECORD = 'rusu.toml';

const CHECK = 'rusu upgrade --check';

const CARD_HEIGHT = 44;

type Arc = { from: Point; to: Point; via?: Point };

type Layout = {
  width: number;
  height: number;
  line: { x: number; width: number; rusu: number; project: number };
  tags: { old: number; new: number; later: number };
  points: { old: number; edits: number; new: number };
  caps: { rusu: Point; project: Point };
  recordY: number;
  records: { old: number; new: number };
  toOld: Arc;
  toNew: Arc;
  chip: Point;
  readRecord: Arc;
  readTag: Arc;
  answer: Point & { anchor: 'start' | 'middle' };
  route: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour; strength?: number }>;
};

const WIDE: Layout = {
  width: 940,
  height: 480,
  line: { x: 130, width: 786, rusu: 80, project: 232 },
  tags: { old: 200, new: 520, later: 830 },
  points: { old: 270, edits: 420, new: 700 },
  caps: { rusu: { x: 18, y: 85 }, project: { x: 18, y: 237 } },
  recordY: 284,
  records: { old: 270, new: 700 },
  toOld: { from: { x: 200, y: 124 }, to: { x: 264, y: 220 }, via: { x: 204, y: 206 } },
  toNew: { from: { x: 520, y: 124 }, to: { x: 694, y: 220 }, via: { x: 690, y: 130 } },
  chip: { x: 316, y: 392 },
  readRecord: { from: { x: 340, y: 388 }, to: { x: 338, y: 306 }, via: { x: 346, y: 320 } },
  readTag: { from: { x: 530, y: 388 }, to: { x: 522, y: 124 }, via: { x: 524, y: 260 } },
  answer: { x: 640, y: 418, anchor: 'start' },
  route: {
    from: { x: -30, y: 306 },
    legs: [
      { to: { x: 180, y: 306 }, via: { x: 80, y: 320 }, tag: 'left' },
      { to: { x: 586, y: 412 }, via: { x: 300, y: 540 } },
      { to: { x: 800, y: 306 }, via: { x: 740, y: 420 } },
    ],
    exit: { x: 980, y: 380 },
    exitVia: { x: 900, y: 320 },
  },
  pools: [
    { at: { x: 420, y: 250 }, r: 320, colour: 'mint' },
    { at: { x: 560, y: 80 }, r: 220, colour: 'blue', strength: 0.5 },
    { at: { x: 740, y: 330 }, r: 180, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 590,
  line: { x: 44, width: 304, rusu: 80, project: 232 },
  tags: { old: 110, new: 220, later: 320 },
  points: { old: 120, edits: 190, new: 262 },
  caps: { rusu: { x: 12, y: 40 }, project: { x: 12, y: 192 } },
  recordY: 290,
  records: { old: 180, new: 180 },
  toOld: { from: { x: 110, y: 124 }, to: { x: 116, y: 220 }, via: { x: 110, y: 200 } },
  toNew: { from: { x: 222, y: 124 }, to: { x: 258, y: 222 }, via: { x: 224, y: 206 } },
  chip: { x: 58, y: 430 },
  readRecord: { from: { x: 180, y: 426 }, to: { x: 180, y: 378 } },
  readTag: { from: { x: 290, y: 426 }, to: { x: 236, y: 88 }, via: { x: 364, y: 230 } },
  answer: { x: 180, y: 512, anchor: 'middle' },
  route: {
    from: { x: -30, y: 380 },
    legs: [
      { to: { x: 90, y: 312 }, via: { x: 20, y: 340 }, tag: 'left' },
      { to: { x: 326, y: 450 }, via: { x: 40, y: 580 }, tag: 'below' },
      { to: { x: 268, y: 372 }, via: { x: 330, y: 400 }, tag: 'below' },
    ],
    exit: { x: 400, y: 200 },
    exitVia: { x: 360, y: 240 },
  },
  pools: [
    { at: { x: 180, y: 260 }, r: 260, colour: 'mint' },
    { at: { x: 200, y: 80 }, r: 160, colour: 'blue', strength: 0.5 },
  ],
};

const cardAt = (centre: number, y: number, isHeld: boolean) => ({
  x: centre - fileWidth(RECORD, isHeld ? 'holds' : 'standing') / 2,
  y,
});

const drawingOf = (layout: Layout) => {
  const { line, tags, points, recordY, records } = layout;
  const offset = (x: number) => x - line.x;
  const newCard = cardAt(records.new, recordY, true);
  const newWidth = fileWidth(RECORD, 'holds');
  const replacedAt = records.old === records.new ? 6 : undefined;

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
      <FigureText {...layout.caps.rusu} kind='caps' className='fill-blue' delay={100}>
        rusu
      </FigureText>
      <Part steps={[1]}>
        <Track
          d={`M ${line.x} ${line.rusu} H ${line.x + line.width}`}
          owner='engine'
          comets={2}
          periodMs={6000}
          delay={200}
        />
        <Timeline
          x={line.x}
          y={line.rusu}
          width={line.width}
          moments={[
            { offset: offset(tags.old), label: 'v0.3.0' },
            { offset: offset(tags.new), label: 'v0.4.0' },
            { offset: offset(tags.later), label: 'v0.5.0', note: 'later', isAhead: true },
          ]}
          delay={200}
        />
      </Part>
      <Part steps={[2]}>
        <FigureText {...layout.caps.project} kind='caps' className='fill-ink/70' delay={100}>
          project
        </FigureText>
        <Timeline
          x={line.x}
          y={line.project}
          width={line.width}
          moments={[{ offset: offset(points.old), label: 'the point' }]}
          delay={200}
        />
        <Flow {...layout.toOld} owner='engine' width={2.5} delay={500} />
        <Part until={replacedAt}>
          <FileCard
            {...cardAt(records.old, recordY, false)}
            name={RECORD}
            owner='engine'
            note='version 0.3.0'
            delay={900}
          />
        </Part>
      </Part>
      <Part steps={[3]}>
        <Timeline
          x={line.x}
          y={line.project}
          width={0}
          moments={[{ offset: offset(points.old), label: 'the point', holds: true }]}
        />
      </Part>
      <Part steps={[4]}>
        <Timeline x={line.x} y={line.project} width={0} moments={[{ offset: offset(points.edits), label: 'edits' }]} />
      </Part>
      <Part steps={[5]}>
        <CommandChip x={layout.chip.x} y={layout.chip.y} command={CHECK} delay={100} />
        <Flow {...layout.readRecord} owner='engine' delay={500} />
        <Flow {...layout.readTag} owner='engine' phase={700} delay={600} />
        <StillToast x={layout.answer.x} y={layout.answer.y} anchor={layout.answer.anchor}>
          0.4.0 is newer than 0.3.0
        </StillToast>
      </Part>
      <Part steps={[6]}>
        <Flow {...layout.toNew} owner='engine' width={2.5} delay={300} />
        <Timeline
          x={line.x}
          y={line.project}
          width={0}
          moments={[{ offset: offset(points.new), label: 'new point', holds: true }]}
          delay={500}
        />
        <FileCard {...newCard} name={RECORD} owner='engine' note='version 0.4.0' state='holds' delay={800} />
      </Part>
      <Part until={replacedAt}>
        <OnArrival actor='agent' stop={0}>
          <WriteMark
            {...cardAt(records.old, recordY, false)}
            width={fileWidth(RECORD)}
            height={CARD_HEIGHT}
            check={{ x: records.old + fileWidth(RECORD) / 2 + 18, y: recordY + CARD_HEIGHT / 2 }}
          />
        </OnArrival>
      </Part>
      <OnArrival actor='agent' stop={2}>
        <WriteMark
          {...newCard}
          width={newWidth}
          height={CARD_HEIGHT}
          check={{ x: newCard.x + newWidth - 20, y: recordY + CARD_HEIGHT / 2 }}
        />
      </OnArrival>
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={['a7f2']} />
    </>
  );
};

export const RecordAndCheck = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
