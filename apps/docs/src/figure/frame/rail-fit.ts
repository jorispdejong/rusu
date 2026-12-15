export type RailFit = {
  mostSteps: number;
  step: string;
  current: string;
  number: string;
  dot: string;
  round: string;
  replay: string;
  replayLabel: string;
};

const RAIL_FITS: RailFit[] = [
  {
    mostSteps: 4,
    step: 'w-6 @min-[290px]:w-8',
    current: 'w-8 @min-[290px]:w-12',
    number: 'hidden @min-[290px]:inline',
    dot: '@min-[290px]:hidden',
    round: 'size-8 @min-[290px]:size-9',
    replay: 'px-2.5 @min-[356px]:pr-4 @min-[356px]:pl-3',
    replayLabel: 'sr-only @min-[356px]:not-sr-only',
  },
  {
    mostSteps: 5,
    step: 'w-6 @min-[324px]:w-8',
    current: 'w-8 @min-[324px]:w-12',
    number: 'hidden @min-[324px]:inline',
    dot: '@min-[324px]:hidden',
    round: 'size-8 @min-[324px]:size-9',
    replay: 'px-2.5 @min-[390px]:pr-4 @min-[390px]:pl-3',
    replayLabel: 'sr-only @min-[390px]:not-sr-only',
  },
  {
    mostSteps: 8,
    step: 'w-5 @min-[426px]:w-8',
    current: 'w-7 @min-[426px]:w-12',
    number: 'hidden @min-[426px]:inline',
    dot: '@min-[426px]:hidden',
    round: 'size-8 @min-[426px]:size-9',
    replay: 'px-2.5 @min-[492px]:pr-4 @min-[492px]:pl-3',
    replayLabel: 'sr-only @min-[492px]:not-sr-only',
  },
  {
    mostSteps: 12,
    step: 'w-4 @min-[562px]:w-8',
    current: 'w-6 @min-[562px]:w-12',
    number: 'hidden @min-[562px]:inline',
    dot: '@min-[562px]:hidden',
    round: 'size-8 @min-[562px]:size-9',
    replay: 'px-2.5 @min-[628px]:pr-4 @min-[628px]:pl-3',
    replayLabel: 'sr-only @min-[628px]:not-sr-only',
  },
];

export const railFitFor = (count: number): RailFit => {
  const fit = RAIL_FITS.find(candidate => candidate.mostSteps >= count) ?? RAIL_FITS.at(-1);
  if (!fit) throw new Error('The step rail has no fit');
  return fit;
};
