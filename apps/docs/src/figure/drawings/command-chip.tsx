import { useId } from 'react';

import { SoftShadow } from '@/figure/look/depth';
import { APPEAR, at } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { monoWidth } from '@/figure/look/text-width';
import { Part } from '@/figure/player/part';

const HEIGHT = 40;
export const COMMAND_CORNER = HEIGHT / 2;
const TEXT_SIZE = 14.5;
const INSET = 18;
const PROMPT = '$ ';
const CARET_ROOM = 16;

export const chipWidth = (command: string): number =>
  Math.round(monoWidth(PROMPT + command, TEXT_SIZE) + INSET * 2 + CARET_ROOM);

export const commandChipBox = (at: Point, command: string) => ({ ...at, width: chipWidth(command), height: HEIGHT });

interface CommandChipProps {
  x: number;
  y: number;
  command: string;
  delay?: number;
  steps?: number[];
}

export const CommandChip = ({ x, y, command, delay = 0, steps }: CommandChipProps) => {
  const shadowId = useId();
  const width = chipWidth(command);
  const caretX = x + INSET + monoWidth(PROMPT + command, TEXT_SIZE) + 4;

  return (
    <Part steps={steps}>
      <g className={APPEAR} style={at(delay)}>
        <defs>
          <SoftShadow id={shadowId} lift={10} blur={12} />
        </defs>
        <rect
          x={x}
          y={y}
          width={width}
          height={HEIGHT}
          rx={COMMAND_CORNER}
          filter={`url(#${shadowId})`}
          className='fill-night'
        />
        <text x={x + INSET} y={y + 25} className='font-code text-[14.5px] font-medium'>
          <tspan className='fill-cyan'>{PROMPT}</tspan>
          <tspan className='fill-white'>{command}</tspan>
        </text>
        <rect x={caretX} y={y + 11} width='8' height='18' rx='2' data-alive='' className='animate-blink fill-coral' />
      </g>
    </Part>
  );
};
