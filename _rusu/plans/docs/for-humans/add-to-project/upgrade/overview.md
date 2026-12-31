# Upgrade

## What & why

A project holds a copy of the engine, and the copy stays as it is while newer versions come out. A project may also edit its copy. A reader does not know what a newer version does to those edits. This plan holds the page at `/for-humans/add-to-project/upgrade`, from `content/80-for-humans/07-add-to-project/03-upgrade.md`. It explains the manual `engine/docs/UPGRADE.md`, and the upgrade as [upgrade.md](../../../../install/upgrade.md) of the install plans holds it. How Rusu first comes into a project is held by [new-project.md](../new-project.md).

## Approach

The page tells one story of one project, and each figure goes a step deeper than the one before it. First the project takes a newer version of an engine it never touched. Then it takes a newer version of an engine it edited. The last figure looks inside the workspace of that second upgrade.

The reader knows these terms from the pages before this one. They are the engine with its front door, manuals and hooks, the `rusu` commands outside the project, the record, the history of commits, and a question to the user.

The prose opens on the problem. Under each heading it then gives a short account of the figure, in the terms of the manual.

The first two figures draw the picture of the project beside the source of Rusu, which [source-and-project.md](source-and-project.md) holds. In both, an agent walks from the command chip to what the command touches, and is gone at rest.

The last two figures use step notes. A step note says for one step what the drawing alone cannot, such as why a command acts as it does. How such a note pops and leaves is held by [example.md](../../example.md).

The figures leave out the rarer parts of an upgrade, because their story does not need them. These are the split of the project's commits at the last upgrade, the scripts folder of older versions, `rusu upgrade --abort`, and `rusu hooks install` after the finish. The figures also leave out the root files, which are part of an upgrade only when the source changed them.

### A newer version

The figure starts with a project that holds version 1. Its history holds the commit of the install, with commits of the project before and after it. The figure draws only the engine and the record of the project, because the rest plays no part in an upgrade.

The source gains version 2. `a7f2` runs `rusu upgrade --check`, which reads the record and the newest version. It then runs `rusu upgrade`. The project never edited its copy, so version 2 travels in as it is. The note of the band and the record both turn to version 2, and the commit of the upgrade lands on the history. That commit is the point of the last upgrade. At rest the check reads the record and the newest version again and again.

### An edited engine

The figure starts at version 2. A commit of the project edits its copy of the manuals. The manuals block turns to its edited look. The source gains version 3.

`a7f2` runs `rusu upgrade`, and the workspace `_rusu/.upgrade/` appears in the project as a folder of its own. The step note says "replacing it would lose the edit". `a7f2` walks to the workspace and builds `merged/`, which flashes. Then its session ends mid-merge, and the step note says so. `a7f2` is gone and the workspace stays.

A later agent, `e41b`, comes to `merged/`, which flashes again, and goes on from it. `e41b` runs `rusu upgrade --finish`. The workspace is struck and faded, as a removed thing is drawn. The band turns to version 3 and keeps its edited manuals. The record takes version 3, and the commit of the upgrade lands on the history. At rest the edited manuals ping in mint, because the edit survived the upgrade.

The workspace shows only the names of its rows, in one line from `xl` up and two to a line on a phone. The step notes stand in the empty column under the chip from `xl` up, and in a strip under the project on a phone.

### In the workspace

The figure shows the workspace alone, close up, between the run of `rusu upgrade` and its finish. In it, `old/` is version 2, `new/` is version 3, `local/` is the edited copy, and `merged/` starts as a copy of `new/`. Both diffs start at `old/`. The source's diff runs to `new/` in blue, and the project's diff runs to `local/` in cyan.

`a7f2` reads both diffs. The step note says "read whole, before the first edit" and "one edit can bear on another file". Then `a7f2` builds `merged/`, whose note turns from "a copy of new/" to "with the edit". The step note now says "an edit that holds is merged" and "a conflict goes to the user". From `xl` up the step note stands in the empty space left of the workspace. On a phone it stands where the user later stands.

`a7f2` asks the user one question. It stands on a coral sheet with the two answers of the manual, "resolve automatically" and "review each conflict". The user picks the first, which gets a check, and `a7f2` resolves the conflicts that way in `merged/`. At rest `a7f2` stays by `merged/`, and light reads both diffs again and again.

The figure always draws a conflict, although an upgrade asks the question only when an edit does not merge easily. The step note of the merge states that condition.

The prose says that each diff comes with its commits, and that only the project's commits are split at the last upgrade. It adds that the runbook `_rusu/docs/SET_UP_THIS_PROJECT.md` belongs to the project. So the workspace leaves it out and the upgrade leaves it as it is.

## Steps

- [x] Build the figures of the page.
- [x] Write the prose of the page.
- [x] The user reviews the page.

## Open threads

No open threads yet.
