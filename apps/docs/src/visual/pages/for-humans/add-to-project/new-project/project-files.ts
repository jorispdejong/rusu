import type { Box } from '@/figure/look/point';
import type { Row } from '@/visual/pages/for-humans/parts';

export type FilesLayout = {
  project: Box;
  existing: Row;
  rusu: Box;
  copied: Row[];
  record: Row;
  init: Row;
  templates: { outline: Box; rows: Row[] };
};

export const PROJECT = 'my-project';
export const SETUP = 'Set up project';
export const RUSU = '_rusu/';
export const INIT = '.init/';
export const RECORD = 'rusu.toml';
export const EXISTING = 'CLAUDE.md';

export const COPIED: { name: string; owner: 'engine' }[] = [
  { name: 'AGENTS.md', owner: 'engine' },
  { name: '.claude/settings.json', owner: 'engine' },
  { name: '.git/hooks/post-commit', owner: 'engine' },
  { name: 'docs/', owner: 'engine' },
  { name: 'prompts/', owner: 'engine' },
  { name: '.gitignore', owner: 'engine' },
];

export const USER_FILE = 'USER.md';

export const TEMPLATES: { name: string; owner: 'project' }[] = [
  { name: 'PROJECT.md', owner: 'project' },
  { name: 'plans/README.md', owner: 'project' },
  { name: 'plans/MEMORY.md', owner: 'project' },
  { name: 'docs/SET_UP_THIS_PROJECT.md', owner: 'project' },
];

export const WIDE_FILES: FilesLayout = {
  project: { x: 370, y: 14, width: 550, height: 428 },
  existing: { x: 650, y: 108, width: 180 },
  rusu: { x: 390, y: 166, width: 510, height: 258 },
  copied: [
    { x: 650, y: 64, width: 180 },
    { x: 390, y: 64, width: 240 },
    { x: 390, y: 108, width: 240 },
    { x: 408, y: 212, width: 130 },
    { x: 408, y: 253, width: 130 },
    { x: 408, y: 294, width: 130 },
  ],
  record: { x: 408, y: 335, width: 130 },
  init: { x: 408, y: 376, width: 130 },
  templates: {
    outline: { x: 556, y: 226, width: 326, height: 164 },
    rows: [
      { x: 568, y: 246, width: 146 },
      { x: 568, y: 293, width: 146 },
      { x: 724, y: 293, width: 146 },
      { x: 568, y: 340, width: 302 },
    ],
  },
};

export const TALL_FILES: FilesLayout = {
  project: { x: 6, y: 422, width: 348, height: 656 },
  existing: { x: 22, y: 518, width: 130 },
  rusu: { x: 22, y: 662, width: 316, height: 400 },
  copied: [
    { x: 22, y: 474, width: 130 },
    { x: 22, y: 562, width: 240 },
    { x: 22, y: 606, width: 240 },
    { x: 38, y: 710, width: 88 },
    { x: 134, y: 710, width: 96 },
    { x: 38, y: 756, width: 138 },
  ],
  record: { x: 184, y: 756, width: 138 },
  init: { x: 238, y: 710, width: 84 },
  templates: {
    outline: { x: 34, y: 822, width: 292, height: 220 },
    rows: [
      { x: 48, y: 846, width: 264 },
      { x: 48, y: 894, width: 264 },
      { x: 48, y: 942, width: 264 },
      { x: 48, y: 990, width: 264 },
    ],
  },
};
