import { FigureText } from '@/figure/look/figure-text';
import { FADE, at } from '@/figure/look/motion';
import type { Box } from '@/figure/look/point';

import { MONTH, MONTH_INDEX, WEEK_DAYS, WEEK_ROW, YEAR_MONTHS } from './month-grid';
import type { Grid, WeekPlaces } from './one-calendar-layout';
import { DAYS } from './week';

const HIGHLIGHT_INSET = 8;

export const monthBox = (stage: Box, { columns, cell }: Grid, index: number): Box => ({
  x: stage.x + (index % columns) * cell.x,
  y: stage.y + Math.floor(index / columns) * cell.y,
  width: cell.x - HIGHLIGHT_INSET,
  height: cell.y - HIGHLIGHT_INSET,
});

const Highlight = ({ box, delay }: { box: Box; delay: number }) => (
  <rect {...box} rx='12' className={`fill-mint/35 stroke-mint ${FADE}`} style={at(delay)} />
);

const MONTH_INSET = 12;

export const YearView = ({ stage, grid }: { stage: Box; grid: Grid }) =>
  YEAR_MONTHS.map(({ name, days }, index) => {
    const box = monthBox(stage, grid, index);
    const isOpened = index === MONTH_INDEX;

    return (
      <g key={name}>
        {isOpened && <Highlight box={box} delay={900} />}
        <FigureText x={box.x + MONTH_INSET} y={box.y + 22} kind={isOpened ? 'name' : 'note'} delay={index * 40}>
          {name}
        </FigureText>
        <path
          d={days
            .map(
              ({ column, row }) =>
                `M ${box.x + MONTH_INSET + 4 + column * grid.dot} ${box.y + grid.nameDrop + row * grid.dot} h 0`,
            )
            .join(' ')}
          strokeWidth='6'
          strokeLinecap='round'
          className={`${isOpened ? 'stroke-ink/70' : 'stroke-ink/25'} ${FADE}`}
          style={at(index * 40)}
        />
      </g>
    );
  });

const WEEKDAY_HIGH = 34;
const MONTH_ROWS = 5;

const monthCell = (stage: Box, column: number, row: number): Box => {
  const width = stage.width / DAYS.length;
  const height = (stage.height - WEEKDAY_HIGH) / MONTH_ROWS;
  return { x: stage.x + column * width, y: stage.y + WEEKDAY_HIGH + row * height, width, height };
};

export const weekRow = (stage: Box): Box => {
  const first = monthCell(stage, 0, WEEK_ROW);
  return { x: stage.x, y: first.y + 2, width: stage.width, height: first.height - 4 };
};

export const MonthView = ({ stage }: { stage: Box }) => (
  <>
    {DAYS.map((day, column) => (
      <FigureText key={day} x={monthCell(stage, column, 0).x + 12} y={stage.y + 20} kind='note'>
        {day}
      </FigureText>
    ))}
    <Highlight box={weekRow(stage)} delay={900} />
    {MONTH.days.map(({ day, column, row }) => {
      const box = monthCell(stage, column, row);
      return (
        <FigureText key={day} x={box.x + 12} y={box.y + 26} kind={row === WEEK_ROW ? 'name' : 'note'}>
          {day}
        </FigureText>
      );
    })}
  </>
);

const clock = (hour: number): string => `${hour}:00`;

export const WeekView = ({ week }: { week: WeekPlaces }) => (
  <>
    {DAYS.map((day, index) => {
      const [box, name] = [week.days[index], week.names[index]];
      return (
        box &&
        name && (
          <g key={day}>
            <rect {...box} rx='10' className='fill-ink/4' />
            <FigureText {...name}>{`${day} ${WEEK_DAYS[index]?.day ?? ''}`}</FigureText>
          </g>
        )
      );
    })}
    {week.hours.map(({ hour, label, line }) => (
      <g key={hour}>
        <line {...line} strokeWidth='1' className='stroke-ink/10' />
        <FigureText {...label} kind='note' anchor='middle'>
          {clock(hour)}
        </FigureText>
      </g>
    ))}
  </>
);
