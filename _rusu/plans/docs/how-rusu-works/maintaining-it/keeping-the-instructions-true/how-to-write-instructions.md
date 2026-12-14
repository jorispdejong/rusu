# How to write instructions

## What & why

An instruction is read by an agent that knows nothing and wants to keep moving. An instruction that is written poorly is skipped or misread, and the way of working it states is lost. The manual on it argues by pictures, a box, a reader, a home, which a person grasps faster drawn than read. This plan holds the page at `/how-rusu-works/maintaining-it/keeping-the-instructions-true/how-to-write-instructions`, from `content/80-how-rusu-works/03-maintaining-it/02-keeping-the-instructions-true/01-how-to-write-instructions.md`. The manual it explains is `engine/docs/HOW_TO_WRITE_INSTRUCTIONS.md`, with the plan [how-to-write-instructions.md](../../../../engine/self-maintenance/how-to-write-instructions.md). When an agent changes the instructions is held by [overview.md](overview.md).

## Approach

The page follows the manual heading by heading, with one figure under each heading. The examples follow one made-up project, whose manuals `UPLOADS.md` and `TRASH.md` describe how files are uploaded and deleted. The figures live in `src/visual/pages/how-rusu-works/maintaining-it/keeping-the-instructions-true/how-to-write-instructions/`. Each has steps, a narrated line and a step rail. The working agent is `a7f2`.

- **A manual is a box** draws the contrast that is the lesson of the manual. On the left a path of steps ends at the first case its writer did not foresee, a folder upload that stops halfway, and `c2d7` stops there. On the right a manual is a box whose rules are the walls. Inside is the world, its objects with their states and what always holds. `a7f2` arrives cold through the door, reasons from what holds, and handles the same case inside the walls.
- **Designing the box** draws writing a manual as a stack of plates built from the bottom. Six large plates are the system design: the reader, the world, the home of a fact, who decides, the rule and staying true. One small plate on top is the prose. `a7f2` climbs the stack plate by plate.
- **The reader** shows a cold agent that reads only `UPLOADS.md`, the one file it was pointed at, beside the files and the discussion it never reads. Every rule it needs stands in that file in full, and its last line is a link that names the moment to open `TRASH.md`.
- **The home of a fact** shows two copies of a fact in `UPLOADS.md` and `TRASH.md` that have come apart. The copy in `UPLOADS.md` is deleted and becomes a link to the one home, which stays true.
- **Who decides** shows the field where the agent takes its own calls, the boundary, and the user beyond it. A choice whose right outcome the work cannot show is parked in `QUESTIONS.md` on the boundary, and a later agent resumes from the answer.
- **The rule** draws a rule as a wall of six courses, each closing one way a rule fails. The least willing reader slips through each gap with its excuse, the part that closes it lands, and the example rule is written out beside the wall as the parts land.
- **Staying true** shows a sentence of `UPLOADS.md` tied to `src/upload.ts` by a record of the commit at which the two last agreed. The code moves on, the record flags the sentence as stale, and an agent rewrites it and records the new commit, so the manual holds again.

## Steps

- [x] Write the page.
- [x] Build the figures of the page.
- [ ] The user reviews the figures.

## Open threads

- The figures show their narrated line and step rail, their drawings have depth, and the first figure names `c2d7`. The list Every page of the [README](../../README.md) holds that no narrated sentence stands in or under a figure, that a block is flat, and names the agents `a7f2`, `3c9e` and `e41b`.
