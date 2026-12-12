export type HeadingPosition = { id: string; top: number };

export function pickActiveHeading(
  positions: HeadingPosition[],
  topOffset: number,
  isAtPageEnd: boolean,
): string | null {
  if (isAtPageEnd) return positions.at(-1)?.id ?? null;

  let activeId = positions[0]?.id ?? null;
  for (const position of positions) {
    if (position.top <= topOffset) activeId = position.id;
  }
  return activeId;
}
