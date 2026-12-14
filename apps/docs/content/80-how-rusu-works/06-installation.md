# Installation

A project holds a copy of the engine, and that copy has to come from somewhere. Rusu comes into a project by an install, and each newer version of the engine comes in by an upgrade.

## Rusu comes in

The source of Rusu holds the engine, one version after another. An agent runs `rusu init` at the top of the project's repository. The command copies the engine of the newest version into the project: the front door, the manuals and the hooks. The work of the project stays as it is, and a file the project already holds is left alone. The command writes the record, `_rusu/rusu.toml`, last. It names the source and the version the project took.

A project with a record already holds Rusu, so `rusu init` refuses it. An install that stopped halfway has no record, so running the command again completes it.

## A newer version

`rusu upgrade --check` compares the version in the record with the newest version of the source, and changes nothing.

`rusu upgrade` brings the project to the newest version. When the project never edited its copy of the engine, the new version replaces the copy whole, and no agent has to merge anything. The record then takes the new version. The agent commits the engine and the record together. That commit is the point of the last upgrade.

## An edited engine

A project may edit its copy of the engine. Overwriting the copy would lose the edit, and keeping it would lose the new version. So `rusu upgrade` leaves the copy as it is and opens a workspace, `_rusu/.upgrade/`. The agent builds the merged engine there: the new version, with the edit kept.

`rusu upgrade --finish` puts the merged engine in place of the copy, writes the new version into the record and removes the workspace. The agent commits the two together. A session that ends mid-merge leaves the workspace as it is, and the next agent goes on from `merged/`.

## In the workspace

The workspace holds the old version in `old/`, the new version in `new/`, the project's copy in `local/`, and `merged/`, which starts as a copy of `new/`.

Both diffs start at the old version. The source's diff runs to the new version, and the project's diff runs to the project's copy. Each comes with its commits, split at the point of the last upgrade. The agent reads both whole before its first edit, because an edit in one manual can bear on a file that neither side touched.

The agent builds the merged engine in `merged/`. It is the new version, with each edit the project made on purpose kept. An edit that holds beside the new version is merged without asking. An edit that does not is a conflict, and the agent asks the user one question about all of them: resolve them automatically, or review each one.
