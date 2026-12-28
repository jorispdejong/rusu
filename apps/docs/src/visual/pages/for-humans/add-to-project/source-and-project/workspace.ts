import { ROW_HEIGHT } from '@/figure/drawings/folder-row';
import type { Box } from '@/figure/look/point';
import type { Row } from '@/visual/pages/for-humans/parts';

export type WorkspaceRow = 'old' | 'new' | 'local' | 'merged';

export const WORKSPACE_NAME = '_rusu/.upgrade/';

export const WORKSPACE_ROWS: { id: WorkspaceRow; name: string; owner: 'engine' | 'project' | 'agent' }[] = [
  { id: 'old', name: 'old/', owner: 'engine' },
  { id: 'new', name: 'new/', owner: 'engine' },
  { id: 'local', name: 'local/', owner: 'project' },
  { id: 'merged', name: 'merged/', owner: 'agent' },
];

export const rowBox = (row: Row): Box => ({ ...row, height: ROW_HEIGHT });
