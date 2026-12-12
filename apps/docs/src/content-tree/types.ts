export type ContentFile = { path: string; source: string };

export type PageRef = { title: string; route: string };

export type DocPage = PageRef & {
  slugs: string[];
  source: string;
  body: string;
  parent: PageRef | null;
  children: DocPage[];
};

export type OutlineEntry = PageRef & { children: OutlineEntry[] };

export type DocTree = {
  root: DocPage;
  pages: DocPage[];
  byRoute: Map<string, DocPage>;
};
