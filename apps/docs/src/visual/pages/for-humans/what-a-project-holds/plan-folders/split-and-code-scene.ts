import type { Frame, TreeRow } from '@/visual/pages/for-humans/project-picture';

export type RowId = 'payments' | 'disputes' | 'refunds' | 'cards' | 'bank';

export type SplitLayout = Frame & { top: number };

const OFFSETS: Record<RowId, number> = { payments: 0, disputes: 44, refunds: 88, cards: 130, bank: 172 };

export const rowsOf = (layout: SplitLayout): Record<RowId, TreeRow> => ({
  payments: { id: 'payments', label: 'payments/', level: 0, y: layout.top + OFFSETS.payments },
  disputes: { id: 'disputes', label: 'disputes.md', level: 1, y: layout.top + OFFSETS.disputes, parent: 'payments' },
  refunds: { id: 'refunds', label: 'refunds.md', level: 1, y: layout.top + OFFSETS.refunds, parent: 'payments' },
  cards: { id: 'cards', label: 'cards.md', level: 2, y: layout.top + OFFSETS.cards, parent: 'refunds' },
  bank: { id: 'bank', label: 'bank.md', level: 2, y: layout.top + OFFSETS.bank, parent: 'refunds' },
});

export const WIDE: SplitLayout = {
  width: 940,
  height: 368,
  project: { x: 110, y: 16, width: 720, height: 340 },
  outline: { x: 130, y: 94, width: 340, height: 246 },
  work: { x: 500, y: 108, width: 310, height: 236 },
  columns: { treeX: 190, indent: 20, chipX: 538 },
  top: 120,
  pools: [
    { at: { x: 300, y: 200 }, r: 240, colour: 'mint' },
    { at: { x: 660, y: 200 }, r: 230, colour: 'cyan' },
  ],
};

export const TALL: SplitLayout = {
  width: 360,
  height: 340,
  project: { x: 4, y: 4, width: 352, height: 328 },
  outline: { x: 10, y: 70, width: 182, height: 246 },
  work: { x: 200, y: 84, width: 148, height: 232 },
  columns: { treeX: 20, indent: 16, chipX: 228 },
  top: 96,
  pools: [
    { at: { x: 100, y: 200 }, r: 200, colour: 'mint' },
    { at: { x: 280, y: 200 }, r: 190, colour: 'cyan' },
  ],
};
