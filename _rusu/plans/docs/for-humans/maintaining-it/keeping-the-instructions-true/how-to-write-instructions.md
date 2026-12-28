# How to write instructions

## What & why

An instruction is read by an agent that knows nothing and wants to keep moving. A poorly written instruction is skipped or misread, and the way of working it states is lost.

This plan holds the page at `/for-humans/maintaining-it/keeping-the-instructions-true/how-to-write-instructions`, from `content/80-for-humans/03-maintaining-it/02-keeping-the-instructions-true/01-how-to-write-instructions.md`. The page explains the manual `engine/docs/HOW_TO_WRITE_INSTRUCTIONS.md`, whose plan is [how-to-write-instructions.md](../../../../engine/self-maintenance/how-to-write-instructions.md). When an agent changes the instructions is held by [overview.md](overview.md).

## Approach

The page follows the order of the manual, with one figure under each heading. It opens on the box and on the design of the box. Then it takes the reader, the home of a fact, who decides, the rule and staying true, each under the heading the manual gives it. The world and the prose have no heading of their own. The box tells the world, and both stand as plates in Designing the box.

The manual argues by pictures, such as a box, a reader and a home. So each figure draws the picture its part argues by. The examples follow one made-up project, whose manuals `UPLOADS.md` and `TRASH.md` describe how files are uploaded and deleted. The figures follow the list Every page of the [README](../../README.md) of the section, which also names the agents. Each has a step rail.

### Give the agent a box, not a path

A path works only when it is followed exactly, and a box leaves the way free.

A path is three points at different heights, joined by straight lines. `a7f2` walks the three points perfectly, and the third gets a check. `3c9e` walks the same path and is slightly off at the second point. There it turns one way and then another, back to where it stood, with a question mark above it, so it looks lost.

Then a box is drawn around the path, and the path fades. The box has walls with a shadow and a floor with light on it. `3c9e` walks its own way from the start, drawn as a dashed line. It ends at a new point, which gets a check.

Small texts name the path as the exact steps to take and the box as rules that are walls. A note says that `3c9e` is slightly off, and lost.

### Designing the box

Writing a manual is drawn as a stack of plates, built from the bottom. Six large plates are the system design: the reader, the world, the home of a fact, who decides, the rule and staying true. One small plate on top is the prose. A bracket labels the six plates as system design, and another labels the prose as wording.

`a7f2` climbs the stack plate by plate. The plates are angled and have thickness and a shadow. The wide composition gives each plate its question beside its name, and the phone composition gives the name alone.

### The reader

A cold agent reads only `UPLOADS.md`, the one file it was pointed at. Beside it stand the files and the discussion it never reads. Every rule the agent needs stands in `UPLOADS.md` in full. The last line of that file is a link that names the moment to open `TRASH.md`. `TRASH.md` stands faded among the unread files until `a7f2` comes to delete a file for good and opens it.

### The home of a fact

`UPLOADS.md` and `TRASH.md` hold two copies of a fact that have come apart. `a7f2` finds them with a search, drawn as the command `grep "trashed file is kept"` above the two manuals. The copy in `UPLOADS.md` is deleted and becomes a link to the one home, which stays true. The home is labelled as the file its readers open first.

### Who decides

The figure shows the field where the agent takes its own calls, the boundary, and the user beyond it. The boundary is labelled as a kind of decision, not a list of cases.

`a7f2` meets two crossroads and takes each call itself. Then it meets a choice whose right outcome the work cannot show. That choice is raised as the question `q-7f3a` on the boundary, which blocks the work until the user answers. `e41b` reads the answer and resumes at the choice, in the direction the user chose.

### The rule

A rule is drawn as a wall of six courses, each closing one way a rule fails. The courses are the parts of a rule that the manual names, in its order. They have a shadow, a gradient and a bottom edge.

The least willing reader slips through each gap with its excuse, and the part that closes the gap lands. The example rule is written out as the parts land, beside the wall or, on a phone, under it. At rest the reader walks along the finished wall and no longer gets through.

### Staying true

A sentence of `UPLOADS.md` is tied to `src/upload.ts` by a record of the commit at which the two last agreed. The commits stand on a rail under them. The code moves on at a new commit, and the record flags the sentence as stale. An agent rewrites the sentence and records the new commit, so the manual holds again.

## Steps

- [x] Write the page.
- [x] Build the figures of the page.
- [!] The user reviews the figures. Awaiting the action "Review the figures on keeping the instructions true on the docs", `87913902-51e2-4e9f-bb28-b60561759dc7`.

## Open threads

No open threads yet.
