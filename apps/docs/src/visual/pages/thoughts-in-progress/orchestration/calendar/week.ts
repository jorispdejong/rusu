export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;

export type Day = (typeof DAYS)[number];

const FIRST_SHARE = 0.06;

export const shareOf = (day: Day): number =>
  FIRST_SHARE + (DAYS.indexOf(day) * (1 - FIRST_SHARE * 2)) / (DAYS.length - 1);
