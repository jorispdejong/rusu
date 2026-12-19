# How to write instructions

## What & why

An instruction is read by an agent that knows nothing and wants to keep moving. An instruction that is written poorly is skipped or misread, and the way of working it states is lost. The manual on it argues by pictures, a box, a reader, a home, which a person grasps faster drawn than read. This plan holds the page at `/for-humans/maintaining-it/keeping-the-instructions-true/how-to-write-instructions`, from `content/80-for-humans/03-maintaining-it/02-keeping-the-instructions-true/01-how-to-write-instructions.md`. The manual it explains is `engine/docs/HOW_TO_WRITE_INSTRUCTIONS.md`, with the plan [how-to-write-instructions.md](../../../../engine/self-maintenance/how-to-write-instructions.md). When an agent changes the instructions is held by [overview.md](overview.md).

## Approach

The page follows the manual heading by heading, with one figure under each heading. The examples follow one made-up project, whose manuals `UPLOADS.md` and `TRASH.md` describe how files are uploaded and deleted. The figures live in `src/visual/pages/for-humans/maintaining-it/keeping-the-instructions-true/how-to-write-instructions/`. They follow the list Every page of the [README](../../README.md) of the section. Each has steps and a step rail and hides its narrated line. The working agent is `a7f2`, a second agent at the same time is `3c9e`, and a later agent is `e41b`.

- **Give the agent a box, not a path** tells that a path works only when it is followed exactly, and that a box leaves the way free. A path is three points at different heights, joined by straight lines. `a7f2` walks the three points perfectly, and the third gets a check. `3c9e` walks the same path and is slightly off at the second point. There it turns one way and then another, back to where it stood, with a question mark above it, because the user wants it to "look lost, as if it doesn't know where to go". A box is drawn around the path, with walls that have a shadow and a floor with light on it, and the path fades. `3c9e` walks its own way from the start, drawn as a dashed line, and ends at a new point, which gets a check. Small texts name the path as the exact steps to take and the box as rules that are walls, and a note says that `3c9e` is slightly off, and lost. The user asked for "some small texts here and there to indicate what the path and the box are", and set this story and the name of the figure.
- **Designing the box** draws writing a manual as a stack of plates built from the bottom. Six large plates are the system design: the reader, the world, the home of a fact, who decides, the rule and staying true. One small plate on top is the prose. `a7f2` climbs the stack plate by plate. The plates are angled and have thickness and a shadow. It keeps depth, because the user saw the stack drawn as flat blocks and said "I prefer the other one actually". Its narrated line is hidden and no route is drawn, as on the other figures.
- **The reader** shows a cold agent that reads only `UPLOADS.md`, the one file it was pointed at, beside the files and the discussion it never reads. Every rule it needs stands in that file in full, and its last line is a link that names the moment to open `TRASH.md`.
- **The home of a fact** shows two copies of a fact in `UPLOADS.md` and `TRASH.md` that have come apart. `a7f2` finds them with a search, drawn as the command `grep "trashed file is kept"` above the two manuals. The copy in `UPLOADS.md` is deleted and becomes a link to the one home, which stays true. The home is labelled as the file its readers open first.
- **Who decides** shows the field where the agent takes its own calls, the boundary, and the user beyond it. The boundary is labelled as a kind of decision, not a list of cases. A choice whose right outcome the work cannot show is raised as the question `q-7f3a` on the boundary, and `e41b` resumes from the answer.
- **The rule** draws a rule as a wall of six courses, each closing one way a rule fails. The least willing reader slips through each gap with its excuse, the part that closes it lands, and the example rule is written out beside the wall as the parts land. The courses have a shadow, a gradient and a bottom edge, because the user said "Restore depth".
- **Staying true** shows a sentence of `UPLOADS.md` tied to `src/upload.ts` by a record of the commit at which the two last agreed. The commits stand on a rail of commits under them. The code moves on at a new commit, the record flags the sentence as stale, and an agent rewrites it and records the new commit, so the manual holds again.

## Steps

- [x] Write the page.
- [x] Build the figures of the page.
- [ ] The user reviews the figures.

## Open threads

- The figures take their examples from one made-up project of uploads and a trash. The list Every page of the [README](../../README.md) holds the same example on every page, `website/` with sign-in and account and `payments/` with refunds.
