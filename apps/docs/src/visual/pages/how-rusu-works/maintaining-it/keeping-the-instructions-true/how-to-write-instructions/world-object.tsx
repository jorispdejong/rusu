import { FigureText } from '@/figure/figure-text';
import { APPEAR, at } from '@/figure/motion';
import { Part } from '@/figure/part';
import { monoWidth } from '@/figure/text-width';

const HEIGHT = 38;
const NAME_SIZE = 14.5;
const SIDE_ROOM = 48;
const NOTE_GAP = 22;

interface WorldObjectProps {
  x: number;
  y: number;
  name: string;
  state: string;
  delay?: number;
  steps?: number[];
}

export const WorldObject = ({ x, y, name, state, delay = 0, steps }: WorldObjectProps) => {
  const width = Math.round(monoWidth(name, NAME_SIZE) + SIDE_ROOM);
  const left = x - width / 2;

  return (
    <Part steps={steps}>
      <g className={APPEAR} style={at(delay)}>
        <rect
          x={left}
          y={y - HEIGHT / 2}
          width={width}
          height={HEIGHT}
          rx={HEIGHT / 2}
          strokeWidth='1.2'
          className='fill-surface stroke-ink/15 dark:stroke-ink/25'
        />
        <circle cx={left + 19} cy={y} r='6' className='fill-cyan' />
        <text x={left + 33} y={y + 5} className='fill-ink font-code text-[14.5px] font-medium'>
          {name}
        </text>
      </g>
      <FigureText x={x} y={y + HEIGHT / 2 + NOTE_GAP} kind='note' anchor='middle' delay={delay + 100}>
        {state}
      </FigureText>
    </Part>
  );
};
