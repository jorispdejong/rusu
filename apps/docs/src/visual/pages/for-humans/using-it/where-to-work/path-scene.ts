import { layoutOf } from '@/visual/pages/for-humans/example-picture';

export const WIDE = layoutOf({
  width: 940,
  height: 412,
  project: { x: 110, y: 16, width: 720, height: 384 },
  outline: { x: 130, y: 78, width: 340, height: 306 },
  work: { x: 500, y: 96, width: 310, height: 280 },
  columns: { treeX: 190, indent: 18, chipX: 538 },
  top: 104,
  pools: [
    { at: { x: 300, y: 220 }, r: 250, colour: 'mint' },
    { at: { x: 660, y: 220 }, r: 230, colour: 'cyan' },
  ],
});

export const TALL = layoutOf({
  width: 360,
  height: 396,
  project: { x: 4, y: 4, width: 352, height: 386 },
  outline: { x: 10, y: 70, width: 182, height: 306 },
  work: { x: 200, y: 84, width: 148, height: 280 },
  columns: { treeX: 20, indent: 16, chipX: 228 },
  top: 96,
  pools: [
    { at: { x: 100, y: 220 }, r: 210, colour: 'mint' },
    { at: { x: 280, y: 220 }, r: 200, colour: 'cyan' },
  ],
});
