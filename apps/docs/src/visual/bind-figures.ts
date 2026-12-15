export type FigureBinding<Figure> = { heading: string; figure: Figure };

export function bindFigures<Figure>(
  route: string,
  headingIds: string[],
  bindings: FigureBinding<Figure>[],
): Map<string, Figure> {
  const headings = new Set(headingIds);
  const bound = new Map<string, Figure>();
  for (const { heading, figure } of bindings) {
    if (!headings.has(heading))
      throw new Error(`A figure of ${route} names the heading #${heading}, which the page lacks`);
    if (bound.has(heading)) throw new Error(`Two figures of ${route} name the heading #${heading}`);
    bound.set(heading, figure);
  }
  return bound;
}

export function assertVisualRoutes(visualRoutes: string[], pageRoutes: string[]): void {
  const pages = new Set(pageRoutes);
  const missing = visualRoutes.filter(route => !pages.has(route));
  if (missing.length > 0)
    throw new Error(`Figures or pictures are named for pages the docs lack: ${missing.join(', ')}`);
}
