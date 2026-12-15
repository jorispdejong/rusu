export const PARTS = ['for-agents', 'for-humans', 'thoughts-in-progress'] as const;

export type Part = (typeof PARTS)[number];

export type ContentFile = { path: string; source: string };

export type PageRef = { title: string; route: string };

export type DocPage = PageRef & {
  slugs: string[];
  part: Part | null;
  source: string;
  body: string;
  parent: PageRef | null;
  children: DocPage[];
};

export type OutlineEntry = PageRef & { children: OutlineEntry[] };

export type PartOutlines = Record<Part, OutlineEntry[]>;

export type Neighbours = { previous: PageRef | null; next: PageRef | null };

export type DocTree = {
  root: DocPage;
  pages: DocPage[];
  byRoute: Map<string, DocPage>;
};
