import { type Box, type Row, rowIn } from '@/visual/pages/thoughts-in-progress/parts';

export const SURFACE_NAME = 'the surface';

const SURFACE_FIRST_ROW = 62;
const SURFACE_ROW_STEP = 56;

export const surfaceRow = (surface: Box, index: number): Row =>
  rowIn(surface, SURFACE_FIRST_ROW + index * SURFACE_ROW_STEP);
