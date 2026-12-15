import { cn } from '@rusu/ui/class-names';

import { FaintGroup, FaintOutside, FolderPanel, LitGroup, Map, Name, PlaceName, ProjectPanel } from './shapes';

const MANUALS = { x: 96, y: 64, width: 92, height: 100 };
const HOOK = { x: 10, y: 64, width: 68, height: 46 };
const COMMANDS = { x: 216, y: 36, width: 83, height: 108 };
const MANUAL_ROWS = [90, 114, 138];
const MANUAL_COLUMNS = [103, 144];
const COMMAND_ROWS = [66, 90, 114];

interface InsideEngineProps {
  lit: 'manuals' | 'hooks' | 'commands';
}

export const InsideEngine = ({ lit }: InsideEngineProps) => {
  const isCommandsLit = lit === 'commands';

  return (
    <Map>
      <ProjectPanel x={0} y={0} width={206} height={184} corner={14} />
      <PlaceName x={14} y={24} kind='thing'>
        project
      </PlaceName>
      <FolderPanel x={88} y={36} width={108} height={136} corner={12} />
      <PlaceName x={98} y={54} kind='file'>
        _rusu/
      </PlaceName>
      {lit === 'manuals' ? <LitGroup {...MANUALS} owner='engine' name='manuals' /> : <FaintGroup {...MANUALS} />}
      <g className={lit === 'manuals' ? 'fill-blue/25' : 'fill-ink/7'}>
        {MANUAL_ROWS.flatMap(y =>
          MANUAL_COLUMNS.map(x => <rect key={`${x}-${y}`} x={x} y={y} width='37' height='18' rx='5' />),
        )}
      </g>
      {lit === 'hooks' ? <LitGroup {...HOOK} owner='engine' name='hook' /> : <FaintGroup {...HOOK} />}
      <rect
        x='17'
        y='90'
        width='54'
        height='13'
        rx='5'
        className={cn(lit === 'hooks' ? 'fill-blue/25' : 'fill-ink/7')}
      />
      {isCommandsLit ? (
        <g>
          <rect {...COMMANDS} rx='8' strokeWidth='1.5' strokeDasharray='4 4' className='stroke-ink/70' />
          <Name x={257.5} y={55} kind='thing'>
            commands
          </Name>
        </g>
      ) : (
        <FaintOutside {...COMMANDS} />
      )}
      {COMMAND_ROWS.map(y => (
        <g key={y}>
          <rect
            x='224'
            y={y}
            width='68'
            height='18'
            rx='9'
            className={cn(isCommandsLit ? 'fill-ink/88' : 'fill-ink/7')}
          />
          {isCommandsLit && (
            <text x='234' y={y + 13} className='fill-ground font-code text-[12px] font-semibold'>
              $ rusu
            </text>
          )}
        </g>
      ))}
    </Map>
  );
};
