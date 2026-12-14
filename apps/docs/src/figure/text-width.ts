const MONO_UNIT = 0.6;
const TEXT_UNIT_OF_UNKNOWN = 0.56;

const TEXT_UNIT_GROUPS: [number, string][] = [
  [0.2, ' '],
  [0.21, "'"],
  [0.23, 'Iil'],
  [0.25, '.j|'],
  [0.27, ','],
  [0.3, ':'],
  [0.31, '!;'],
  [0.35, 'f'],
  [0.36, 'r'],
  [0.39, '"/1\\'],
  [0.4, 't'],
  [0.41, '[]'],
  [0.42, '-{}'],
  [0.43, '()'],
  [0.44, '*'],
  [0.46, 'J'],
  [0.49, '`'],
  [0.5, '7Fk'],
  [0.51, 'Lv'],
  [0.52, '?s'],
  [0.53, 'xyz'],
  [0.55, '3c'],
  [0.56, 'Ya'],
  [0.57, '2E'],
  [0.58, '+58e'],
  [0.59, '$4Kbdghnopqu'],
  [0.6, 'PTV'],
  [0.61, '0<>BXZ'],
  [0.62, '69S'],
  [0.63, 'AR'],
  [0.65, '&'],
  [0.66, '_~'],
  [0.67, 'D^'],
  [0.68, 'HN'],
  [0.7, 'GU'],
  [0.72, 'COQ'],
  [0.75, '='],
  [0.77, 'w'],
  [0.84, 'M'],
  [0.85, 'm'],
  [0.9, '%@'],
  [0.92, '#'],
  [0.94, 'W'],
];

const TEXT_UNIT_OF = new Map<string, number>(
  TEXT_UNIT_GROUPS.flatMap(([unit, characters]) => [...characters].map(character => [character, unit] as const)),
);

export const monoWidth = (text: string, size: number): number => text.length * size * MONO_UNIT;

export const textWidth = (text: string, size: number): number =>
  [...text].reduce((width, character) => width + (TEXT_UNIT_OF.get(character) ?? TEXT_UNIT_OF_UNKNOWN), 0) * size;
