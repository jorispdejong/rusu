import { ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Layer } from '@/figure/layer';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { RestCycle } from '@/figure/rest-loop';
import type { FigureStep } from '@/figure/step-rail';

const LABEL =
  'Three layers of instructions, stacked. The engine at the bottom is the same in every project: INSTRUCTIONS.md is read in every session, and SELF_MAINTENANCE.md when it applies. The project instructions stand on top of it with the same shape: PROJECT.md is read in every session, and the conventions when they apply. Above them, the user instructions are a dashed outline, left open by the engine.';

const SUMMARY = 'the project stands on the engine, in the same shape; the user layer is left open';

const STEPS: FigureStep[] = [
  { text: 'the engine: the same in every project' },
  { text: 'the project adds its own rules on top' },
  { text: 'the user instructions: left open by the engine' },
];

const CARD_HEIGHT = 44;
const BEAT_MS = 3400;

type Card = { name: string; x: number; bottom: number; column: number };

type Plate = { y: number; cards: Card[] };

type Caption = { at: Point; text: string };

type Layout = {
  width: number;
  height: number;
  plate: { x: number; width: number; depth: number; skew: number };
  isLabelAbove: boolean;
  user: number;
  project: Plate;
  engine: Plate;
  captions: Caption[];
  hasStandingCaptions: boolean;
  pool: { at: Point; r: number };
};

const WIDE: Layout = {
  width: 940,
  height: 470,
  plate: { x: 84, width: 440, depth: 72, skew: 104 },
  isLabelAbove: false,
  user: 50,
  project: {
    y: 194,
    cards: [
      { name: 'PROJECT.md', x: 150, bottom: 50, column: 0 },
      { name: 'conventions/', x: 344, bottom: 50, column: 1 },
    ],
  },
  engine: {
    y: 322,
    cards: [
      { name: 'INSTRUCTIONS.md', x: 134, bottom: 50, column: 0 },
      { name: 'SELF_MAINTENANCE.md', x: 330, bottom: 50, column: 1 },
    ],
  },
  captions: [
    { at: { x: 222, y: 448 }, text: 'read in every session' },
    { at: { x: 436, y: 448 }, text: 'read when it applies' },
  ],
  hasStandingCaptions: true,
  pool: { at: { x: 320, y: 300 }, r: 300 },
};

const TALL: Layout = {
  width: 360,
  height: 600,
  plate: { x: 16, width: 252, depth: 96, skew: 74 },
  isLabelAbove: true,
  user: 64,
  project: {
    y: 246,
    cards: [
      { name: 'PROJECT.md', x: 70, bottom: 40, column: 0 },
      { name: 'conventions/', x: 34, bottom: 88, column: 1 },
    ],
  },
  engine: {
    y: 432,
    cards: [
      { name: 'INSTRUCTIONS.md', x: 70, bottom: 40, column: 0 },
      { name: 'SELF_MAINTENANCE.md', x: 30, bottom: 88, column: 1 },
    ],
  },
  captions: [
    { at: { x: 180, y: 588 }, text: 'read in every session' },
    { at: { x: 180, y: 588 }, text: 'read when it applies' },
  ],
  hasStandingCaptions: false,
  pool: { at: { x: 180, y: 380 }, r: 260 },
};

const cardTop = (plate: Plate, card: Card): number => plate.y + card.bottom - CARD_HEIGHT;

interface CardsProps {
  plate: Plate;
  owner: 'project' | 'engine';
  delay: number;
}

const Cards = ({ plate, owner, delay }: CardsProps) => (
  <>
    {plate.cards.map((card, order) => {
      const width = fileWidth(card.name);
      return (
        <g key={card.name}>
          <ellipse
            cx={card.x + width / 2}
            cy={plate.y + card.bottom}
            rx={width / 2 + 4}
            ry='5'
            className='fill-night/12 dark:fill-night/40'
            style={{ filter: 'blur(3px)' }}
          />
          <FileCard
            x={card.x}
            y={cardTop(plate, card)}
            width={width}
            name={card.name}
            owner={owner}
            delay={delay + 200 + order * 140}
          />
        </g>
      );
    })}
  </>
);

interface ColumnBeatProps {
  layout: Layout;
  column: number;
}

const ColumnBeat = ({ layout, column }: ColumnBeatProps) => {
  const caption = layout.captions[column];
  const lit = [layout.project, layout.engine].flatMap(plate =>
    plate.cards
      .filter(card => card.column === column)
      .map(card => ({ card, top: cardTop(plate, card), width: fileWidth(card.name) })),
  );

  return (
    <g>
      {lit.map(({ card, top, width }, order) => (
        <ReadSweep
          key={card.name}
          x={card.x}
          y={top}
          width={width}
          height={CARD_HEIGHT}
          corner={13}
          delay={order * 260}
        />
      ))}
      {caption && (
        <>
          {!layout.hasStandingCaptions && (
            <text
              x={caption.at.x}
              y={caption.at.y}
              textAnchor='middle'
              className='fill-ink font-text text-[14px] font-semibold'
            >
              {caption.text}
            </text>
          )}
          <rect x={caption.at.x - 14} y={caption.at.y + 9} width='28' height='3' rx='1.5' className='fill-cyan' />
        </>
      )}
    </g>
  );
};

const drawingOf = (layout: Layout) => {
  const { plate } = layout;

  return (
    <>
      <Pool cx={layout.pool.at.x} cy={layout.pool.at.y} r={layout.pool.r} colour='mint' strength={0.8} />
      <Part steps={[1]}>
        <Layer
          {...plate}
          y={layout.engine.y}
          owner='engine'
          name='engine'
          note='the same in every project'
          isLabelAbove={layout.isLabelAbove}
          delay={100}
        />
        <Cards plate={layout.engine} owner='engine' delay={100} />
      </Part>
      <Part steps={[2]}>
        <Layer
          {...plate}
          y={layout.project.y}
          owner='project'
          name='project instructions'
          note='the rules of this project'
          isLabelAbove={layout.isLabelAbove}
          delay={350}
        />
        <Cards plate={layout.project} owner='project' delay={350} />
      </Part>
      <Part steps={[3]}>
        <Layer
          {...plate}
          y={layout.user}
          owner='outside'
          name='user instructions'
          note='left open by the engine'
          isLabelAbove={layout.isLabelAbove}
          delay={300}
        />
        <FigureText
          x={plate.x + (plate.width + plate.skew) / 2}
          y={layout.user + plate.depth / 2 + 5}
          kind='path'
          anchor='middle'
          className='fill-ink/45'
          delay={700}
        >
          TBD
        </FigureText>
      </Part>
      {layout.hasStandingCaptions &&
        layout.captions.map(caption => (
          <FigureText key={caption.text} x={caption.at.x} y={caption.at.y} kind='note' anchor='middle' delay={1200}>
            {caption.text}
          </FigureText>
        ))}
      <RestCycle
        everyMs={BEAT_MS}
        items={layout.captions.map((caption, column) => (
          <ColumnBeat key={caption.text} layout={layout} column={column} />
        ))}
      />
    </>
  );
};

export const ThreeLayers = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
