import type { Point } from '@/figure/look/point';
import type { Row } from '@/visual/pages/for-humans/parts';

import type { ChatLayout } from './chat-layout';
import { type FilesLayout, TALL_FILES, WIDE_FILES } from './project-files';
import { type NotesLayout, TALL_NOTES, WIDE_NOTES } from './setup-notes';

export type ReadyScene = {
  width: number;
  height: number;
  chat: ChatLayout;
  files: FilesLayout;
  user: Row;
  plan: Row;
  notes: NotesLayout;
  agent: { atNotes: Point; atInit: Point; atName: Point };
};

export const WIDE: ReadyScene = {
  width: 940,
  height: 484,
  chat: { box: { x: 20, y: 14, width: 310, height: 456 }, gap: 16, earlierRoom: 118 },
  files: {
    ...WIDE_FILES,
    project: { ...WIDE_FILES.project, height: 456 },
    rusu: { ...WIDE_FILES.rusu, height: 288 },
    templates: { ...WIDE_FILES.templates, outline: { ...WIDE_FILES.templates.outline, height: 211 } },
  },
  user: { x: 724, y: 246, width: 146 },
  plan: { x: 568, y: 387, width: 220 },
  notes: WIDE_NOTES,
  agent: { atNotes: { x: 868, y: 222 }, atInit: { x: 560, y: 406 }, atName: { x: 508, y: 37 } },
};

export const TALL: ReadyScene = {
  width: 360,
  height: 1172,
  chat: { box: { x: 6, y: 6, width: 348, height: 404 }, gap: 12, earlierRoom: 106 },
  files: {
    ...TALL_FILES,
    project: { ...TALL_FILES.project, height: 742 },
    rusu: { ...TALL_FILES.rusu, height: 486 },
    templates: {
      outline: { ...TALL_FILES.templates.outline, height: 312 },
      rows: [
        { x: 48, y: 844, width: 264 },
        { x: 48, y: 940, width: 264 },
        { x: 48, y: 988, width: 264 },
        { x: 48, y: 1036, width: 264 },
      ],
    },
  },
  user: { x: 48, y: 892, width: 264 },
  plan: { x: 48, y: 1084, width: 264 },
  notes: TALL_NOTES,
  agent: { atNotes: { x: 322, y: 661 }, atInit: { x: 318, y: 690 }, atName: { x: 160, y: 446 } },
};
