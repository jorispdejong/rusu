# Upgrade

A project holds a copy of the engine, and the project has edited that copy. A newer version of the engine exists. Overwriting the copy loses the edits, and keeping the copy loses the new version. So an agent builds one engine that holds both, and that agent is you.

You hold this file because `rusu upgrade` found such edits and opened an upgrade. Your work is to build the merged engine. The last section of this file, "This upgrade", holds the versions and the files of the upgrade in front of you.

The source is the repository the engine comes from, and `_rusu/rusu.toml` records its address and the version the project holds. An edit is a change the project made to its copy of the engine. A change of the source is a change between the two versions of the source.

Read `_rusu/.upgrade/new/_rusu/docs/HOW_TO_WRITE_INSTRUCTIONS.md` before you write a sentence of the merged engine. The engine is a set of manuals, and that file says what makes a manual good.

## The workspace

A merge takes many edits, and a session can end in the middle of them. An engine that is half merged sends every agent of the project wrong. So the merge is built aside, in `_rusu/.upgrade/`, and the engine the project runs on stays whole until the merge is done.

The workspace exists while an upgrade is open. Git ignores it, and nothing in it is committed. It holds copies of the engine, each laid out as the root of the project, so the manuals of the old version are in `_rusu/.upgrade/old/_rusu/docs/`.

- **`old/`** is the engine at the version the project recorded. Both diffs start here.
- **`new/`** is the engine at the new version.
- **`local/`** is the project's copy as it was when the upgrade opened.
- **`merged/`** is the merged engine. It starts as a copy of `new/`. It is the only place you write.

The workspace also holds a diff for each side. A diff says what changed, and its commits say why.

- **The source's diff** runs from `old/` to `new/`. It is `source.diff`, and its commits are in `source-commits.txt`.
- **The project's diff** runs from `old/` to `local/`. It is `project.diff`, and its commits are in `project-commits.txt`. They come in two groups. One holds the commits since the last upgrade of the project. The other holds the commits from before it, which say why the project made an edit it already carried then.

The engine is the folder `_rusu/docs/` and the files at the root of the project that came with it. The runbook `_rusu/docs/SET_UP_THIS_PROJECT.md` belongs to the project and is no part of the engine. The workspace does not hold it, and the upgrade leaves it as it is. An older version also holds scripts in `_rusu/_scripts/`. The commands of the `rusu` binary took their place. A merge into a version without that folder carries over no edit the project made to a script, and the upgrade removes the scripts. A root file is part of an upgrade only when the source changed it between the two versions. A settings file such as `.claude/settings.json` can hold the project's own entries beside the engine's, so compared whole it differs. `CLAUDE.md` holds the one line that imports `AGENTS.md`, and a project can hold lines of its own beside it. A `CLAUDE.md` that is a copy of `AGENTS.md` counts as no edit. The copies in the workspace hold only the root files the source changed. Every other root file stays as the project holds it.

The project's copy of the engine is not written while an upgrade is open. The merge is made against `local/`, and a change to the copy after the upgrade opened is missing from it. You follow the copy as it is while you work. `rusu upgrade --finish` refuses when that copy changed after the upgrade opened. Then `rusu upgrade --abort` followed by `rusu upgrade` opens the upgrade again, against the changed copy. That drops what `merged/` holds, and whether to do it is your call.

## The merged engine

The merged engine is the new version plus what the project carries. These hold for it.

- **Both diffs are read whole before the first edit.** The manuals of the engine depend on each other. An edit in one file can bear on a file that neither side touched, so a merge made file by file misses it.
- **`merged/` is the whole engine the project will hold.** `rusu upgrade --finish` makes the project's engine exactly what `merged/` holds. A file of the project's copy that `merged/` lacks is removed from the project, also a file the project added itself.
- **The best possible engine comes first.** The project runs on the merged engine. An edit is kept because it makes the engine better for this project, and never because it was there.
- **A clear preference of the user is kept.** An edit the project made on purpose says how its user wants to work. Its intent is kept, and its text is rewritten to fit the new version. The source wins only where the edit would break something the new version relies on. Whether an edit is such a preference is yours to judge.
- **An edit lands everywhere it reaches.** A term the project renamed is renamed in every file of the new version that uses it, also in a file that is new.
- **The merged text keeps no trace of the merge.** It reads as one engine. "Merged from the local copy" and "kept from 0.3.0" are history, and a manual states what is true.

How you go through the files, and in which order, is your call.

## Who decides

The user of a project does not know the inner workings of the engine. A question about a paragraph of a manual means nothing to them, and it stops the work.

You decide by default. An edit merges easily when the edit and the change of the source can both hold in the merged engine. You make such a merge without asking. Whether an edit merges easily is yours to judge, and when you cannot tell, it is a conflict.

An edit that does not merge easily is a conflict, and how conflicts are resolved belongs to the user. This holds also for a conflict that looks small, and for one where one side looks clearly better. The upgrade runs only because the user started it and waits on it, so the user is there throughout. Ask the user directly, and the two cases of asking in `AGENTS.md` do not apply. Ask one question. It covers every conflict of the upgrade, so it is asked once both diffs are read and before any conflict is resolved. Copy its words unchanged, because the same question at every upgrade is one the user learns to answer.

- **Header:** `Rusu upgrade`
- **Question:** This project's copy of Rusu has local changes that conflict with the new version. How should the conflicts be resolved?
- **First answer:** `Resolve automatically`, described as "Local changes are kept wherever the new version allows. A summary of what was kept and what was replaced follows."
- **Second answer:** `Review each conflict`, described as "Each conflict is shown with both versions, and you choose which one to keep."

An answer in the user's own words is yours to interpret. The question is asked again at every upgrade that has a conflict, also when the user answered it at an earlier one.

## Before you leave

- **`rusu upgrade --finish` ends the upgrade.** It swaps the merged engine into the project, writes the new version into `_rusu/rusu.toml`, and removes the workspace. A swap that stopped halfway is completed by running the command again.
- **The swap and the record are one commit.** No command commits, so you make it after `rusu upgrade --finish`. Where the project's own rules say when a commit is made, those rules hold. The commit that changes `_rusu/rusu.toml` marks the point at which the project was upgraded. A later upgrade splits the project's commits at that point.
- **The hook of the clone is written again.** Run `rusu hooks install` after `rusu upgrade --finish`. An installed hook is a copy, and a hook from an older version can call what the new version no longer holds. It also removes a pre-commit hook that an older version wrote, and says when the rules that hook ran need a new home. Every other clone of the project runs the command once too.
- **The runbook still holds.** When the new version changes what a fresh clone needs, also update `_rusu/docs/SET_UP_THIS_PROJECT.md`.
- **The user is told what was kept and what was replaced.** The account is plain and short, and it names an edit by what it does for the user and not by its file.
- **A session that ends before the merge is done leaves the workspace as it is.** `merged/` holds the work so far. `rusu upgrade` then points the next agent at this file, and that agent goes on from `merged/`.
- **`rusu upgrade --abort` drops the upgrade.** It removes the workspace and leaves the project's copy of the engine as it is. It is for a user who wants to stop. It refuses while a swap is under way.
