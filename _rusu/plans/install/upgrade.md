# Upgrade

## What & why

A project holds the version of Rusu it took, and newer versions appear. A project may edit its copy of the engine. An upgrade that overwrites the copy destroys those edits. The manuals of the engine depend on each other, so an edit in one file can bear on a file that neither side touched.

Finding out that a newer version exists belongs to [versions.md](versions.md).

## Approach

The upgrade is not mature, on purpose. It lives mostly on edge cases, and the user does not spend on those yet. It is picked up again once someone other than the user runs Rusu, or the GitHub repository receives issues about it.

### The commands

- **`rusu upgrade`** brings the project to the newest version of the source. It finishes alone when the project's copy is untouched. It opens a workspace when the copy is edited.
- **`rusu upgrade --finish`** swaps the merged engine in and writes the record.
- **`rusu upgrade --abort`** removes the workspace and leaves the project as it is. It refuses once a swap has started.

The binary knows where each part of the engine sits in a version, as [source.md](source.md) holds. So a binary older than the new version refuses the upgrade and names `rusu self update`. The binary is therefore never older than either version it lays out. An upgrade also waits for an open setup, as [project-setup.md](../engine/project-instructions/project-setup.md) holds.

No command commits. The agent commits the swap and the record together, and the project's own rules on committing hold over that.

No command installs the hook either. An installed hook is a copy, and a hook of an older version can call what the new version no longer holds. So the manual sends the agent to `rusu hooks install` after `rusu upgrade --finish`. Every other clone of the project runs it once too. That command also removes a pre-commit hook an older version wrote, as [git/hooks.md](../engine/recursive-planning/git/hooks.md) holds.

### What an upgrade covers

An upgrade covers the engine folders whole, except the runbook `_rusu/docs/SET_UP_THIS_PROJECT.md`. The runbook belongs to the project, so the workspace does not hold it, no diff compares it and the swap leaves it as it is. A project that upgrades from a version without a runbook receives none from the upgrade. Its agents write one when there is a first step to write down. The manual of an upgrade says to update the runbook when the new version changes what a fresh clone needs.

An upgrade to a version without a scripts folder removes the files of the scripts folder the project holds.

A root file is covered only when the source changed it between the two versions. A settings file can hold a project's own keys beside the engine's, so compared whole it differs. `CLAUDE.md` can hold a project's own lines beside the import. Such a `CLAUDE.md` goes to the merge like any edited file. A `CLAUDE.md` that holds the same as the project's `AGENTS.md` counts as no edit. A root file the source left alone stays as the project holds it. A root file the source removed is a change like any other, so the swap removes it from a project that left it untouched.

The swap never writes through a link. A file of the project that is a link is removed, and the incoming file is written in its place.

Files that tools leave in the scripts folder, such as a virtual environment, are no part of the copy. An upgrade neither compares nor removes them.

### The two diffs

Both diffs start at the old version, which is the source at the version the project records.

- **The source's diff** runs from the old version to the new version of the source.
- **The project's diff** runs from the old version to the engine files in the project.

Each comes with its commits, because a diff says what changed and a commit says why. The project's commits come in two groups, split at the point of the last upgrade, which is the commit that last changed the record. The group from before that point says why the project made an edit it already carried then.

Two files that differ only in their line endings count as the same, because git may check a project out with other line endings than the source has.

### The two situations

- **Untouched.** The project's diff is empty. The command swaps the new version in and writes the record, and no agent is needed. It prints the old and the new version and nothing more.
- **Edited.** The project's diff holds any change, even in one file. The command writes nothing to the project's copy. It opens a workspace, and an agent builds the merged engine there.

Both end in the same step. The command swaps a whole engine in and then writes the record.

### The workspace

The workspace is `_rusu/.upgrade/`. It exists while an upgrade is open, and it ignores itself in git.

- **`old/`, `new/` and `local/`** are the three versions, each whole and laid out as the root of a project. `local/` is the project's copy as it was when the upgrade opened.
- **`merged/`** starts as a copy of `new/`. The agent builds the merged engine in it. It is the whole engine the project will hold, so a file of the project's copy that it lacks is removed by the swap, also a file the project added.
- **The two diffs and their commits** are four files beside those folders.
- **`UPGRADE.md`** is the report the agent works from.

The project's copy stays whole until the swap, so the manuals that steer the agent hold still while it merges. An interrupted upgrade leaves the workspace in place, and `rusu upgrade` then points at it again. The workspace is open once it holds the record of the new version, which is written last. A workspace without that record is the trace of a stopped opening, and a new run removes it first.

`rusu upgrade --finish` refuses when the project's copy changed after the upgrade opened, because the merge was made against `local/`. The agent may then abort and open the upgrade again without asking. It also refuses a `merged/` that lacks an engine folder `new/` holds. A swap that stopped halfway is completed by running the command again.

### The report

`UPGRADE.md` in the workspace has two parts. The first is the upgrade manual of the new version, `_rusu/docs/UPGRADE.md`, which states the world of an upgrade. The second is written by the command and holds the versions, the place of the two diffs, and the files each side changed.

The manual sends the agent to the manual on how to write instructions first, because a merged engine is a set of instructions.

### The merge

These hold for a merge.

- The best possible engine comes first.
- A clear preference of the user is kept. Its intent is kept and not its text. The source wins only where the edit would break something the new version relies on.
- An edit lands everywhere it reaches.
- The merged text keeps no trace of the merge.

An edit merges easily when the edit and the change of the source can both hold in the merged engine. The agent makes such a merge without asking.

Whether an edit is a clear preference, and whether it merges easily, are the agent's to judge. An edit the agent cannot place is a conflict.

When an edit does not merge easily, the agent asks the user one question in the chat. The user started the upgrade and waits on it, so the user is there throughout. The manual holds its words. The agent copies them unchanged.

- **Header:** `Rusu upgrade`
- **Question:** This project's copy of Rusu has local changes that conflict with the new version. How should the conflicts be resolved?
- **Resolve automatically:** Local changes are kept wherever the new version allows. A summary of what was kept and what was replaced follows.
- **Review each conflict:** Each conflict is shown with both versions, and you choose which one to keep.

A free-text answer is the agent's to interpret. The question is asked again at every upgrade that needs it.

### The record

A finished upgrade writes the new version into the record. The commit that changes the record is the point at which the project was upgraded, so git tells what the project carried at that point from what it edited after.

## Steps

- [x] The commands, the workspace and the two diffs
- [x] The upgrade manual of the engine
- [+] An upgrade of a real project, merged by an agent from the report
- [+] The edge cases of an upgrade
