# Installation

## What & why

A project receives Rusu once, and takes each newer version of the engine after that. A reader who has seen what a project holds does not yet see how it came to hold it, or what happens to the edits a project made to its engine when a newer version comes. This plan holds the page at `/how-rusu-works/installation`, from `content/80-how-rusu-works/06-installation.md`. The manual it explains is `engine/docs/UPGRADE.md`, with the plans of [install/](../../install/README.md). The engine that an install brings is held by [engine/](what-a-project-holds/engine/README.md). The page of Inside Rusu held by [install.md](../inside/pages/install.md) is an example to draw from.

## Approach

The page tells one story of one project, in four figures, each a step deeper than the one before it. The project takes Rusu, then a newer version of an engine it never touched, then a newer version of an engine it edited. The last figure looks inside the workspace of that upgrade. Its reader knows the terms of the pages before it: the engine with its front door, manuals and hooks, the `rusu` commands outside the project, an engine that comes the same to every project and takes a new version in, the history of commits, and a question to the user. The user named the page Installation. Its figures live in `src/visual/pages/how-rusu-works/installation/`.

The prose opens on the problem in one sentence: a project holds a copy of the engine, and that copy has to come from somewhere. Each heading then holds a short account of its figure, in the terms of the manual.

### The picture

The first three figures draw one picture. At the left, outside the project, stands the source of Rusu, a dashed place whose versions stand as blocks of the engine, each newer one on top. Under it stands the one command the agent runs at that step, as a command chip. At the right stands the project. Inside it the engine is the band of the page The engine, with the front door, the manuals and the hooks, and its version is a note on the band. Beside the band stands the record, `_rusu/rusu.toml`, with the version it names as a note. Under the project runs its history.

The agent is `a7f2`. It walks from the chip to what the command touches, and is gone at rest. A version note that changes is struck and typed anew. A copy of the engine travels from its block in the source to the band.

### Rusu comes in

The project already holds its own work, the website with sign-in and account and payments with refunds, and a history of commits. The source holds version 1. `a7f2` runs `rusu init`. Version 1 travels from the source into the project, and the band of the engine stands there. The work of the project stays as it is. The record is written last and names version 1, and the install is a commit on the history. At rest the copy travels from the source to the band again and again.

That a file the project already holds is left alone, and that an install which stopped halfway is completed by running the command again, is said in the prose and not drawn.

### A newer version

The figure starts where the first ended, without the work of the project, which plays no part in an upgrade. The source gains version 2. `a7f2` runs `rusu upgrade --check`, which reads the record and the newest version. It then runs `rusu upgrade`. The project never edited its copy, so version 2 travels in and the note of the band turns to version 2. The record takes version 2, and the commit of the upgrade lands on the history. That commit is the point of the last upgrade. At rest the check reads the record and the newest version again and again.

### An edited engine

The figure starts at version 2. A commit of the project edits its copy of the manuals, so the manuals block turns to the colour of the project, with the note "edited". The source gains version 3. `a7f2` runs `rusu upgrade`, and the workspace `_rusu/.upgrade/` appears in the project as a folder of its own. It shows only the names of its rows, `old/`, `new/`, `local/` and `merged/`, in one line from `xl` up and two to a line on a phone. `a7f2` walks to the workspace and builds `merged/`, which flashes. It then runs `rusu upgrade --finish`. The workspace is struck and faded, as a removed thing is drawn. The band turns to version 3 and keeps its edited manuals, the record takes version 3, and the commit of the upgrade lands on the history. At rest the edited manuals ping in mint, the edit that survived the upgrade.

The prose under this heading says that a session ending mid-merge leaves the workspace for the next agent.

### In the workspace

The figure shows the workspace alone, close up, between the run of `rusu upgrade` and its finish. It holds `old/` at version 2, `new/` at version 3, `local/` the edited copy, and `merged/`, a copy of `new/`. Both diffs start at `old/`: the source's diff runs to `new/` in blue and the project's diff to `local/` in cyan. `a7f2` reads both, and builds `merged/` with the edit. It then asks the user one question, a sheet in coral with the two answers of the manual, resolve automatically and review each conflict. The user answers the first, which turns true, and `a7f2` resolves the conflicts that way in `merged/`. At rest `a7f2` stays by `merged/` and light reads both diffs again and again. The figure keeps the workspace apart from the project so that its phone composition stays inside the usual height.

A conflict is drawn in every run of the figure, although an upgrade asks the question only when an edit does not merge easily. The prose says so. The split of the project's commits at the point of the last upgrade, the scripts folder of older versions, the root files that are part of an upgrade only when the source changed them, `rusu upgrade --abort`, and `rusu hooks install` after the finish are left out of the figures.

## Steps

- [x] Write the skeleton page.
- [x] Build the figures of the page.
- [x] Write the prose of the page.
- [ ] The user reviews the page.

## Open threads

- Whether the page shows how the `rusu` binary reaches a machine. The figures leave it out, and the main page Install says how to install it.
