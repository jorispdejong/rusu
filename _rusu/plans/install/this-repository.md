# This repository

## What & why

This repository is the source of Rusu and also a project that runs on it. Its agents follow an installed copy of the engine while they change the source of that engine. The copy has no record of a version, so nothing says which engine the agents follow. `rusu upgrade` finds no record and refuses. `rusu init` sees a project without Rusu. It replaces `_rusu/docs/` whole, and the runbook of this repository goes with it.

The `rusu` command on a machine can be a build of the source or a release. The manuals call that command, so a command and a copy of different versions can disagree.

What a version is belongs to [versions.md](versions.md). How an upgrade works belongs to [upgrade.md](upgrade.md). How a release is made belongs to [release.md](../cli/release.md).

## Approach

This repository takes Rusu from a release, like any other project. It holds a record that names the Rusu repository on GitHub and the version it took. `rusu upgrade` brings its copy to a newer release.

A change in `engine/` or `cli/` reaches the agents of this repository only through a release and an upgrade. So the system that manages the work holds still while the work changes it. The user decides when this repository upgrades.

### The copy

The engine is edited in `engine/` and never in the copy. So the copy stays as the release placed it, and an upgrade overwrites it without a merge. The runbook and the prompts belong to this repository, and an upgrade leaves both alone.

The root settings file holds settings of this repository beside the one of the engine. An upgrade covers that file only when the source changed it between the two versions, and then opens a merge.

### The command

The `rusu` command on the path is a release. A build of the source reports the version `0.0.0`, and `rusu upgrade` refuses to run from it. So a build made while working on `cli/` is run by its path under `cli/target/` and never installed over the release.

A release comes in this order, because each step needs the one before it.

1. The release is published.
2. `rusu self update` brings the command to it.
3. `rusu upgrade` brings the copy to it.
4. `rusu hooks install` brings the git hook to it.

### The number of a release

Every release has a number of its own, higher than the one before it. A published number is never used again, because an upgrade compares version numbers and nothing else. A release made again under a number this repository holds would read as `up to date`. The next release would then find a copy that differs from the old version, and open a merge although nobody edited the copy.

### The first record

The first record is written by hand, because `rusu init` would replace the runbook. The copy is first made equal to the engine of the release the record names. The release `v0.1.0` at commit `54c7f65` cannot be that release, because its command has no commands for the plans, the hooks or the library. The tag `v0.1.1` cannot be it either, because it has no published binaries.

## Steps

- [ ] A release that holds the engine and the commands this repository uses
- [ ] The released command on the path, and the first record
- [ ] The project manual, the runbook and the README state that this repository upgrades from a release
- [ ] An upgrade of this repository to the release after that one

## Open threads

No open threads yet.
