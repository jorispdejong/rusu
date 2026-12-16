# Upgrade

## What & why

A project holds a copy of the engine, and the copy stays as it is while newer versions come out. A project may also edit its copy, and a reader does not see what happens to those edits when a newer version comes. This plan holds the page at `/for-humans/add-to-project/upgrade`, from `content/80-for-humans/07-add-to-project/03-upgrade.md`. The manual it explains is `engine/docs/UPGRADE.md`, with [upgrade.md](../../../install/upgrade.md) of the install plans. How Rusu first comes into a project is held by [new-project.md](new-project.md).

## Approach

The page tells one story of one project, in three figures, each a step deeper than the one before it. The project takes a newer version of an engine it never touched, then a newer version of an engine it edited. The last figure looks inside the workspace of that upgrade. Its reader knows the terms of the pages before it: the engine with its front door, manuals and hooks, the `rusu` commands outside the project, the record, the history of commits, and a question to the user. Its figures live in `src/visual/pages/for-humans/add-to-project/upgrade/`.

The prose opens on the problem. Each heading then holds a short account of its figure, in the terms of the manual.

The first two figures draw the picture of the project beside the source of Rusu, which [source-and-project.md](source-and-project.md) holds. The agent is `a7f2`, and a later agent, `e41b`, takes over where a session ends mid-merge.

### A newer version

The figure starts with a project that holds version 1, and leaves out the work of the project, which plays no part in an upgrade. The source gains version 2. `a7f2` runs `rusu upgrade --check`, which reads the record and the newest version. It then runs `rusu upgrade`. The project never edited its copy, so version 2 travels in and the note of the band turns to version 2. The record takes version 2, and the commit of the upgrade lands on the history. That commit is the point of the last upgrade. At rest the check reads the record and the newest version again and again.

### An edited engine

The figure starts at version 2. A commit of the project edits its copy of the manuals, so the manuals block turns to the colour of the project, with the note "edited". The source gains version 3. `a7f2` runs `rusu upgrade`, and the workspace `_rusu/.upgrade/` appears in the project as a folder of its own, while the step note says "replacing it would lose the edit". It shows only the names of its rows, `old/`, `new/`, `local/` and `merged/`, in one line from `xl` up and two to a line on a phone. `a7f2` walks to the workspace and builds `merged/`, which flashes. The session of `a7f2` then ends mid-merge, as the step note says: `a7f2` is gone and the workspace stays. A later agent, `e41b`, comes to `merged/`, which flashes, and goes on from it. `e41b` runs `rusu upgrade --finish`. The workspace is struck and faded, as a removed thing is drawn. The band turns to version 3 and keeps its edited manuals, the record takes version 3, and the commit of the upgrade lands on the history. At rest the edited manuals ping in mint, the edit that survived the upgrade.

### In the workspace

The figure shows the workspace alone, close up, between the run of `rusu upgrade` and its finish. It holds `old/` at version 2, `new/` at version 3, `local/` the edited copy, and `merged/`, a copy of `new/`. Both diffs start at `old/`: the source's diff runs to `new/` in blue and the project's diff to `local/` in cyan. `a7f2` reads both, while a step note says "read whole, before the first edit" and "one edit can bear on another file". It builds `merged/` with the edit, while the step note says "an edit that holds is merged" and "a conflict goes to the user". From `xl` up the note stands in the empty space left of the workspace, and on a phone where the user later stands. `a7f2` then asks the user one question, a sheet in coral with the two answers of the manual, resolve automatically and review each conflict. The user answers the first, which turns true, and `a7f2` resolves the conflicts that way in `merged/`. At rest `a7f2` stays by `merged/` and light reads both diffs again and again. The figure keeps the workspace apart from the project so that its phone composition stays inside the usual height. The prose adds that the runbook `_rusu/docs/SET_UP_THIS_PROJECT.md` belongs to the project, so the workspace leaves it out and the upgrade leaves it as it is.

A conflict is drawn in every run of the figure, although an upgrade asks the question only when an edit does not merge easily. The step note of the merge says so. The split of the project's commits at the point of the last upgrade, the scripts folder of older versions, the root files that are part of an upgrade only when the source changed them, `rusu upgrade --abort`, and `rusu hooks install` after the finish are left out of the figures.

## Steps

- [x] Build the figures of the page.
- [x] Write the prose of the page.
- [ ] The user reviews the page.

## Open threads

No open threads yet.
