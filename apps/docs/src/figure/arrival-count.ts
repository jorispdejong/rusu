export type Arrival = { actor: string; stop: number; story: number };

export type ArrivalCount = { story: number; counts: ReadonlyMap<string, number> };

export type ArrivalEvent = { kind: 'arrive'; arrival: Arrival } | { kind: 'begin'; story: number };

export const NO_ARRIVALS: ArrivalCount = { story: 0, counts: new Map() };

export const arrivalKey = ({ actor, stop }: { actor: string; stop: number }): string => `${actor}:${stop}`;

export const countArrivals = (count: ArrivalCount, event: ArrivalEvent): ArrivalCount => {
  if (event.kind === 'begin') return { story: event.story, counts: new Map() };
  const { arrival } = event;
  if (arrival.story !== count.story) return count;
  const counts = new Map(count.counts);
  const key = arrivalKey(arrival);
  counts.set(key, (counts.get(key) ?? 0) + 1);
  return { story: count.story, counts };
};

export type StandingArrivals = ReadonlyMap<string, ReadonlyMap<number, number>>;

export type Standing = { actor: string; counts: ReadonlyMap<number, number> };

export const NO_STANDING: StandingArrivals = new Map();

const isSameCount = (one: ReadonlyMap<number, number>, other: ReadonlyMap<number, number>): boolean =>
  one.size === other.size && [...one].every(([stop, count]) => other.get(stop) === count);

export const standArrivals = (standing: StandingArrivals, { actor, counts }: Standing): StandingArrivals =>
  isSameCount(standing.get(actor) ?? new Map(), counts) ? standing : new Map(standing).set(actor, counts);

export const flatArrivals = (standing: StandingArrivals): ReadonlyMap<string, number> =>
  new Map(
    [...standing].flatMap(([actor, counts]) =>
      [...counts].map(([stop, count]) => [arrivalKey({ actor, stop }), count] as const),
    ),
  );
