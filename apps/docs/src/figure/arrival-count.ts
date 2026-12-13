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
