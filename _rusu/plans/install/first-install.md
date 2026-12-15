# First install

## What & why

A project that is not the Rusu repository holds no engine, no record of a version and none of the files a project starts with. An install that stops halfway leaves a project that holds part of Rusu.

Bringing a project that holds Rusu to a newer version belongs to [upgrade.md](upgrade.md).

## Approach

### The command

`rusu init` runs in the top folder of a project's git repository and places the newest version of the source there. `--source <address>` names another source than the Rusu repository.

The command clones the source at the tag of that version into a temporary folder of its own, copies from it, and removes it. The clone keeps the line endings of the source.

- **The engine folders** are `_rusu/docs/` and `_rusu/_scripts/`. They belong to the engine alone, so each is replaced whole. A version places the scripts folder only when it holds one.
- **The root files** are the files of the engine that stand outside its folders: the entry file with its import, the settings of an agent tool and the ignore file of `_rusu/`. A project may hold some of its own. An absent one is written. One the project holds with other content is left as it is, and the command names it in what it prints.
- **`CLAUDE.md`** is a root file that a project may keep lines of its own in, beside the line `@AGENTS.md` that imports the entry. So it is not left as other root files are.
    - One that holds the same as the project's `AGENTS.md` is replaced by the import alone. A link to `AGENTS.md` counts as such a copy, and the link is removed before the import is written.
    - One that already holds the line `@AGENTS.md` is left as it is.
    - One that is a link to any other file is left as it is and named. Nothing is written through a link.
    - Any other gains the line `@AGENTS.md` at its top, followed by an empty line, and the command says it added the line.
- **The prompts** are every file of `library/prompts/` in the source, and they land in `_rusu/prompts/`. That folder is the project's own, so a prompt is placed as a root file is. An absent one is written, and one the project holds with other content is left and named. No template for a convention is copied, and [library/reach.md](../library/reach.md) says how a project reads one.
- **The git hook** is installed with `rusu hooks install` in the clone the command runs in, as [git/hooks.md](../engine/recursive-planning/git/hooks.md) holds. When the project holds a post-commit hook of its own, the command says the hook is not installed and why, and the install still completes. Git does not commit a hook, so every other clone runs `rusu hooks install` once.
- **The record** is written last, with the source and the version.

A project with a record already holds Rusu, and the command refuses it. So an install that stopped halfway has no record, and running the command again completes it.

A folder that is not the top of a git repository is refused. A source whose version lacks the manuals is refused before anything is written.

The binary knows where each part of the engine sits in the source and where it lands in a project.

## Steps

- [x] The command that places the engine and writes the record
- [ ] The files a project starts with
- [x] The ignore file of `_rusu/`, the import in `CLAUDE.md` and the git hook

## Open threads

- The starter files are the project manual and the `USER.md` a project starts with, and the blank root plan. Their source is `starter-files/` at the repository root, which holds the project manual and `USER.md`. The command does not place them, and whether it does is not decided.
- Whether the command runs `git init` in a folder that is not the top of a git repository is not decided.
- A root file the project holds is left for an agent to merge by hand, and no manual says how. Each of the files outside `_rusu/` fails in its own way.
    - A project's own `AGENTS.md` stays, so no agent is sent to Rusu. Who merges it is not decided.
    - A project's own `.claude/settings.json` stays, so the memory of Claude Code stays on.
    - A project's own `post-commit` hook makes `rusu hooks install` refuse, so the clone has no drift detection.
