export const YEAR = 2027;

const DAYS_A_WEEK = 7;
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

type MonthDay = { day: number; column: number; row: number };

type Month = { name: string; days: MonthDay[] };

const monthOf = (name: string, index: number): Month => {
  const firstColumn = (new Date(Date.UTC(YEAR, index, 1)).getUTCDay() + DAYS_A_WEEK - 1) % DAYS_A_WEEK;
  const length = new Date(Date.UTC(YEAR, index + 1, 0)).getUTCDate();

  return {
    name,
    days: Array.from({ length }, (_, offset) => ({
      day: offset + 1,
      column: (firstColumn + offset) % DAYS_A_WEEK,
      row: Math.floor((firstColumn + offset) / DAYS_A_WEEK),
    })),
  };
};

export const YEAR_MONTHS: Month[] = MONTHS.map(monthOf);

export const MONTH_INDEX = 2;
export const WEEK_ROW = 1;
export const MONTH = YEAR_MONTHS[MONTH_INDEX] ?? { name: '', days: [] };
export const WEEK_DAYS = MONTH.days.filter(({ row }) => row === WEEK_ROW);
