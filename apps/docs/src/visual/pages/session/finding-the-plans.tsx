import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { CommandChip } from '@/figure/command-chip';
import { Ping, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/folder-row';
import { DRAW, FADE, at, drawable } from '@/figure/motion';
import { Part } from '@/figure/part';
import { Place } from '@/figure/place';
import { type Plan, PlanTree } from '@/figure/plan-tree';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import type { Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';
import { monoWidth } from '@/figure/text-width';
import { TypedLine } from '@/figure/typed-line';
import { User } from '@/figure/user';

const LABEL =
  'A user asks an agent to let a user cancel an upload. The agent searches coverage for the terms cancel and upload, and rusu plans find names upload/chunks.md, whose code holds them. It searches the prose of the plans too, and finds upload/README.md. The candidate is chunks. Its concern is narrower than the request, so the agent walks up the plan tree to upload, the lowest plan whose concern contains the request. It reads upload with the README.md and MEMORY.md of its folder.';

const SUMMARY = 'search coverage and the prose, then walk up to the lowest plan that holds the request';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'took a request from the user' },
  { agent: 'a7f2', text: 'searched coverage for the terms of the request' },
  { agent: 'a7f2', text: 'searched the prose of the plans for them too' },
  { agent: 'a7f2', text: 'found chunks, a candidate narrower than the request' },
  { agent: 'a7f2', text: 'walked up to upload, the lowest plan that holds it' },
  { agent: 'a7f2', text: 'read upload with the README.md and MEMORY.md of its folder' },
];

const STEP_STOPS = [0, 1, 2, 3, 4, 5];

const NAMES = ['a7f2', '3c9e', 'e41b', '9b05', 'c2d7', '51fa'];

const REQUEST = 'let a user cancel an upload';

const TERMS = ['cancel', 'upload'];

const SEARCHES = [
  { command: 'rusu plans find cancel upload', hit: 'upload/chunks.md', note: 'by its code' },
  { command: 'grep -r cancel _rusu/plans', hit: 'upload/README.md', note: 'by its prose' },
];

const READS = ['README.md', 'MEMORY.md'];

const CAPSULE_HEIGHT = 30;

const CAPSULE_SIDE_ROOM = 30;

const CAPSULE_NAME_SIZE = 14;

const RING_GAP = 7;

type Box = { x: number; y: number; width: number; height: number };

type Layout = {
  width: number;
  height: number;
  requestSize: number;
  user: Point;
  request: Point;
  search: Box;
  chips: { x: number; ys: [number, number] };
  hits: { x: number; width: number; ys: [number, number] };
  folder: Box;
  tree: Plan[];
  candidateNote: { at: Point; anchor: 'start' | 'end' };
  reads: { at: Point[]; width: number; label: Point };
  route: Route;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue'; strength: number }>;
};

const treeAt = (
  root: Point,
  level: number,
  [cli, files, docs]: [number, number, number],
  [storage, upload]: [number, number],
): Plan[] => [
  { id: 'plans', label: 'plans', x: root.x, y: root.y, state: 'started' },
  { id: 'cli', label: 'cli', x: cli, y: root.y + level, state: 'done', parent: 'plans' },
  { id: 'files', label: 'files', x: files, y: root.y + level, state: 'started', parent: 'plans' },
  { id: 'docs', label: 'docs', x: docs, y: root.y + level, state: 'done', parent: 'plans' },
  { id: 'storage', label: 'storage', x: storage, y: root.y + level * 2, state: 'done', parent: 'files' },
  { id: 'upload', label: 'upload', x: upload, y: root.y + level * 2, state: 'started', parent: 'files' },
  { id: 'chunks', label: 'chunks', x: upload, y: root.y + level * 3, state: 'done', parent: 'upload' },
];

const planOf = (tree: Plan[], id: string): Plan => {
  const plan = tree.find(each => each.id === id);
  if (!plan) throw new Error(`The tree has no plan ${id}`);
  return plan;
};

const capsuleWidth = (plan: Plan): number => Math.round(monoWidth(plan.label, CAPSULE_NAME_SIZE) + CAPSULE_SIDE_ROOM);

const WIDE: Layout = {
  width: 940,
  height: 470,
  requestSize: 15,
  user: { x: 52, y: 70 },
  request: { x: 88, y: 76 },
  search: { x: 16, y: 120, width: 362, height: 330 },
  chips: { x: 32, ys: [176, 292] },
  hits: { x: 32, width: 300, ys: [226, 342] },
  folder: { x: 394, y: 40, width: 530, height: 410 },
  tree: treeAt({ x: 520, y: 96 }, 80, [440, 520, 600], [460, 580]),
  candidateNote: { at: { x: 632, y: 361 }, anchor: 'start' },
  reads: {
    at: [
      { x: 760, y: 250 },
      { x: 760, y: 300 },
    ],
    width: 150,
    label: { x: 764, y: 236 },
  },
  route: {
    from: { x: -40, y: 140 },
    legs: [
      { to: { x: 52, y: 116 }, via: { x: 0, y: 130 } },
      { to: { x: 352, y: 246 }, via: { x: 250, y: 120 }, tag: 'above' },
      { to: { x: 352, y: 362 }, via: { x: 372, y: 304 }, tag: 'above' },
      { to: { x: 518, y: 351 }, via: { x: 440, y: 420 }, tag: 'left' },
      { to: { x: 642, y: 271 }, via: { x: 650, y: 340 } },
      { to: { x: 744, y: 334 }, via: { x: 700, y: 300 }, tag: 'below' },
    ],
    exit: { x: 980, y: 500 },
    exitVia: { x: 820, y: 460 },
  },
  pools: [
    { at: { x: 580, y: 250 }, r: 270, colour: 'mint', strength: 1 },
    { at: { x: 200, y: 280 }, r: 230, colour: 'cyan', strength: 0.55 },
    { at: { x: 52, y: 70 }, r: 110, colour: 'blue', strength: 0.35 },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 720,
  requestSize: 14,
  user: { x: 30, y: 40 },
  request: { x: 60, y: 46 },
  search: { x: 8, y: 78, width: 344, height: 262 },
  chips: { x: 20, ys: [120, 226] },
  hits: { x: 20, width: 280, ys: [170, 276] },
  folder: { x: 8, y: 352, width: 344, height: 356 },
  tree: treeAt({ x: 180, y: 398 }, 60, [80, 180, 280], [120, 240]),
  candidateNote: { at: { x: 192, y: 598 }, anchor: 'end' },
  reads: {
    at: [
      { x: 22, y: 640 },
      { x: 186, y: 640 },
    ],
    width: 150,
    label: { x: 26, y: 630 },
  },
  route: {
    from: { x: -40, y: 90 },
    legs: [
      { to: { x: 30, y: 82 }, via: { x: 0, y: 90 }, tag: 'right' },
      { to: { x: 326, y: 190 }, via: { x: 300, y: 80 }, tag: 'above' },
      { to: { x: 326, y: 296 }, via: { x: 348, y: 240 }, tag: 'above' },
      { to: { x: 300, y: 593 }, via: { x: 350, y: 470 } },
      { to: { x: 300, y: 533 }, via: { x: 330, y: 563 } },
      { to: { x: 180, y: 694 }, via: { x: 330, y: 680 } },
    ],
    exit: { x: 420, y: 740 },
    exitVia: { x: 360, y: 720 },
  },
  pools: [
    { at: { x: 180, y: 530 }, r: 230, colour: 'mint', strength: 1 },
    { at: { x: 180, y: 210 }, r: 190, colour: 'cyan', strength: 0.55 },
    { at: { x: 30, y: 40 }, r: 90, colour: 'blue', strength: 0.35 },
  ],
};

const TermUnderlines = ({ layout }: { layout: Layout }) => (
  <>
    {TERMS.map((term, order) => {
      const start = REQUEST.indexOf(term);
      const x = layout.request.x + monoWidth(REQUEST.slice(0, start), layout.requestSize);
      const width = monoWidth(term, layout.requestSize);
      const y = layout.request.y + 7;
      return (
        <path
          key={term}
          d={`M ${x} ${y} H ${x + width}`}
          {...drawable}
          fill='none'
          strokeWidth='2.5'
          strokeLinecap='round'
          className={`stroke-coral ${DRAW}`}
          style={at(300 + order * 220)}
        />
      );
    })}
  </>
);

const PlaceRing = ({ plan }: { plan: Plan }) => {
  const width = capsuleWidth(plan) + RING_GAP * 2;
  const height = CAPSULE_HEIGHT + RING_GAP * 2;
  return (
    <rect
      x={plan.x - width / 2}
      y={plan.y - RING_GAP}
      width={width}
      height={height}
      rx={height / 2}
      fill='none'
      strokeWidth='2.5'
      className={`stroke-[color-mix(in_oklab,var(--color-mint)_70%,var(--color-cyan))] ${FADE}`}
      style={at(400)}
    />
  );
};

const drawingOf = (layout: Layout) => {
  const { chips, hits, reads, tree } = layout;
  const chunks = planOf(tree, 'chunks');
  const upload = planOf(tree, 'upload');
  const firstRead = reads.at[0] ?? layout.folder;
  const readsBox = reads.at.reduce(
    (box, point) => ({
      right: Math.max(box.right, point.x + reads.width),
      bottom: Math.max(box.bottom, point.y + ROW_HEIGHT),
    }),
    { right: 0, bottom: 0 },
  );

  return (
    <>
      {layout.pools.map(pool => (
        <Pool
          key={`${pool.colour}-${pool.at.x}-${pool.at.y}`}
          cx={pool.at.x}
          cy={pool.at.y}
          r={pool.r}
          colour={pool.colour}
          strength={pool.strength}
        />
      ))}
      <Part steps={[1]}>
        <User x={layout.user.x} y={layout.user.y} delay={100} />
        <TypedLine
          x={layout.request.x}
          y={layout.request.y}
          text={REQUEST}
          size={layout.requestSize}
          delay={400}
          msPerKey={45}
        />
      </Part>
      <Part steps={[2]}>
        <TermUnderlines layout={layout} />
      </Part>
      <Part steps={[2, 3]}>
        <Place {...layout.search} name='search' delay={100} />
      </Part>
      {SEARCHES.map((search, order) => (
        <Part key={search.command} steps={[order + 2]}>
          <CommandChip x={chips.x} y={chips.ys[order] ?? chips.ys[0]} command={search.command} delay={300} />
          <FolderRow
            x={hits.x}
            y={hits.ys[order] ?? hits.ys[0]}
            width={hits.width}
            name={search.hit}
            owner='project'
            note={search.note}
            delay={900}
          />
        </Part>
      ))}
      <Part steps={[4]}>
        <FolderCard {...layout.folder} name='_rusu/plans/' delay={100}>
          <PlanTree plans={tree} delay={300} />
          <FigureText
            x={layout.candidateNote.at.x}
            y={layout.candidateNote.at.y}
            anchor={layout.candidateNote.anchor}
            kind='note'
            delay={1100}
          >
            candidate
          </FigureText>
        </FolderCard>
      </Part>
      <Part steps={[5]}>
        <PlaceRing plan={upload} />
      </Part>
      <Part steps={[6]}>
        <FigureText x={reads.label.x} y={reads.label.y} kind='path' delay={200}>
          upload/
        </FigureText>
        {READS.map((name, order) => {
          const spot = reads.at[order] ?? firstRead;
          return (
            <FolderRow
              key={name}
              x={spot.x}
              y={spot.y}
              width={reads.width}
              name={name}
              owner='project'
              delay={300 + order * 90}
            />
          );
        })}
      </Part>
      {SEARCHES.map((search, order) => (
        <OnArrival key={search.command} actor='agent' stop={order + 1}>
          <ReadSweep x={hits.x} y={hits.ys[order] ?? hits.ys[0]} width={hits.width} height={ROW_HEIGHT} delay={500} />
        </OnArrival>
      ))}
      <OnArrival actor='agent' stop={3}>
        <Ping x={chunks.x} y={chunks.y + CAPSULE_HEIGHT / 2} r={30} />
      </OnArrival>
      <OnArrival actor='agent' stop={4}>
        <Ping x={upload.x} y={upload.y + CAPSULE_HEIGHT / 2} r={30} colour='holds' />
      </OnArrival>
      <OnArrival actor='agent' stop={5}>
        <ReadSweep
          x={firstRead.x}
          y={firstRead.y}
          width={readsBox.right - firstRead.x}
          height={readsBox.bottom - firstRead.y}
        />
      </OnArrival>
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const FindingThePlans = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
