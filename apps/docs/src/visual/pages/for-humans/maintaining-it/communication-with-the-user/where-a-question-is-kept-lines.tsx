import { Travel } from '@/figure/acts/travel';
import { FigureText } from '@/figure/look/figure-text';
import type { Box, Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';

const LINE_DROP = 78;
const ID_INSET = 30;
const HEADER_INSET = 98;

type StoreLine = { id: string; header: string };

export const lineOf = (store: Box): Point => ({ x: store.x + ID_INSET, y: store.y + LINE_DROP });

interface StoredLineProps {
  at: Point;
  line: StoreLine;
}

export const StoredLine = ({ at, line }: StoredLineProps) => (
  <>
    <FigureText {...at} kind='mono' className='fill-coral font-semibold'>
      {line.id}
    </FigureText>
    <FigureText x={at.x + HEADER_INSET - ID_INSET} y={at.y} kind='name'>
      {line.header}
    </FigureText>
  </>
);

interface StoredProps {
  store: Box;
  line: StoreLine;
  step: number;
  from: Point;
}

export const Stored = ({ store, line, step, from }: StoredProps) => (
  <Part steps={[step]}>
    <StepGate at={[step]} otherwise={<StoredLine at={lineOf(store)} line={line} />}>
      <Travel from={from} to={lineOf(store)} delay={300}>
        <StoredLine at={lineOf(store)} line={line} />
      </Travel>
    </StepGate>
  </Part>
);
