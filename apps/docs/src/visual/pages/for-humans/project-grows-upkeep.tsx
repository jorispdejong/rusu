import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ReadSweep } from '@/figure/drawings/effects';
import { PLACE_CORNER, Place } from '@/figure/drawings/place';
import { Part } from '@/figure/player/part';

import { Added } from './added';
import { BLOCK_CORNER } from './block';
import { KeptMark } from './kept-mark';
import { keeperRoute, markOf } from './parts';
import { Item, itemBox, itemCorner } from './project-grows-item';
import { type Layout, keptBoxOf } from './project-grows-scene';
import { UPKEEP_STEP, stopsOf } from './project-grows-story';

const KEEPER = 'keeper';
const KEEPER_NAMES = ['8c21', '4fa0', 'e7b3'];
const MANUAL = 'SELF_MAINTENANCE.md';
const HOME_RADIUS = 13;

const keepStop = (index: number): number => index * 2;

const homeStop = (index: number): number => keepStop(index) + 1;

interface UpkeepProps {
  layout: Layout;
}

export const Upkeep = ({ layout }: UpkeepProps) => {
  const { upkeep, isCompact } = layout;
  const keptBoxes = upkeep.kept.map(part => keptBoxOf(layout, part));
  const lastHomeStop = homeStop(keptBoxes.length - 1);

  return (
    <>
      <Added step={UPKEEP_STEP} box={upkeep.box} corner={PLACE_CORNER}>
        <Place {...upkeep.box} name='self-maintenance' delay={100} steps={[UPKEEP_STEP]} />
      </Added>
      <Part steps={[UPKEEP_STEP]}>
        <Item at={upkeep.manual} name={MANUAL} owner='engine' isCompact={isCompact} />
        <circle
          cx={upkeep.home.x}
          cy={upkeep.home.y}
          r={HOME_RADIUS}
          fill='none'
          strokeWidth='1.4'
          strokeDasharray='3 4'
          className='stroke-coral/50'
        />
        {keptBoxes.map((box, index) => (
          <KeptMark
            key={upkeep.kept[index]}
            actor={KEEPER}
            stop={keepStop(index)}
            behindAt={index === 0 ? lastHomeStop : homeStop(index - 1)}
            isLapStart={index === 0}
            box={box}
            corner={BLOCK_CORNER}
            mark={markOf(box)}
          />
        ))}
      </Part>
      {upkeep.kept.map((part, index) => (
        <OnArrival key={part} actor={KEEPER} stop={homeStop(index)}>
          <ReadSweep {...itemBox(upkeep.manual, MANUAL, isCompact)} corner={itemCorner(isCompact)} />
        </OnArrival>
      ))}
      <Actor
        id={KEEPER}
        route={keeperRoute(upkeep.home, keptBoxes)}
        stepStops={stopsOf({ [UPKEEP_STEP]: 0 })}
        names={KEEPER_NAMES}
        size='subagent'
      />
    </>
  );
};
