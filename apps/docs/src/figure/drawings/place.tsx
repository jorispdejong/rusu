import { useId } from 'react';

import { cn } from '@rusu/ui/class-names';

import { SoftShadow } from '@/figure/look/depth';
import { FigureText } from '@/figure/look/figure-text';
import { FADE, at } from '@/figure/look/motion';
import { OUTSIDE_DASH } from '@/figure/look/owner';
import { Part } from '@/figure/player/part';

export const PLACE_CORNER = 26;

const NAME_INSET_X = 24;
const NAME_INSET_Y = 34;

interface PlaceNameProps {
  x: number;
  y: number;
  name: string;
  delay?: number;
}

export const PlaceName = ({ x, y, name, delay = 0 }: PlaceNameProps) => (
  <FigureText x={x + NAME_INSET_X} y={y + NAME_INSET_Y} kind='title' delay={delay}>
    {name}
  </FigureText>
);

interface PlaceProps {
  x: number;
  y: number;
  width: number;
  height: number;
  name?: string;
  isOutside?: boolean;
  delay?: number;
  steps?: number[];
}

export const Place = ({ x, y, width, height, name, isOutside = false, delay = 0, steps }: PlaceProps) => {
  const shadowId = useId();

  return (
    <Part steps={steps}>
      <defs>
        <SoftShadow id={shadowId} lift={16} blur={22} />
      </defs>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={PLACE_CORNER}
        filter={isOutside ? undefined : `url(#${shadowId})`}
        className={cn(isOutside ? 'fill-none stroke-ink/40' : 'fill-surface/75 stroke-ink/6 dark:stroke-ink/12', FADE)}
        strokeDasharray={isOutside ? OUTSIDE_DASH : undefined}
        style={at(delay)}
      />
      {name && <PlaceName x={x} y={y} name={name} delay={delay} />}
    </Part>
  );
};
