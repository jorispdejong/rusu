import type { FigureStep } from '@/figure/frame/step-rail';

export const LABEL =
  'An edited engine. The project holds the Rusu engine at version 2, and its record names version 2. A commit of the project edits its copy of the manuals. The source of Rusu gains version 3. Agent a7f2 runs rusu upgrade. The copy is edited, and replacing it would lose the edit, so the command leaves it as it is and opens a workspace, _rusu/.upgrade/, with old/, new/, local/ and merged/. a7f2 builds the merged engine in merged/: version 3, with the edit kept. The session of a7f2 ends mid-merge, and the workspace stays. Agent e41b goes on from merged/ and runs rusu upgrade --finish. The merged engine replaces the copy, the edited manuals stay, the record takes version 3, the workspace is gone, and e41b commits the two together.';

export const SUMMARY =
  'an edited engine is merged with the new version in a workspace, and the edit survives the upgrade';

export const STEPS: FigureStep[] = [
  { text: 'a commit of the project edits its copy of the manuals' },
  { text: 'the source of Rusu gains version 3' },
  { agent: 'a7f2', text: 'runs rusu upgrade, which leaves the edited copy as it is and opens a workspace' },
  { agent: 'a7f2', text: 'builds the merged engine in merged/: version 3, with the edit kept' },
  { agent: 'e41b', text: 'the session of a7f2 ends mid-merge, and e41b goes on from merged/' },
  { agent: 'e41b', text: 'runs rusu upgrade --finish, and commits the merged engine and the record together' },
];

export const EDIT_STEP = 1;
export const RELEASE_STEP = 2;
export const OPEN_STEP = 3;
export const HANDOVER_STEP = 5;
export const FINISH_STEP = 6;

export const UPGRADE = 'rusu upgrade';
export const FINISH = 'rusu upgrade --finish';
