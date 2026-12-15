# First install

## What & why

A project that is not the Rusu repository holds no engine, no record of a version and none of the files a project starts with. An install that stops halfway leaves a project that holds part of Rusu.

Bringing a project that holds Rusu to a newer version belongs to [upgrade.md](upgrade.md).

## Approach

### The command

`rusu init` runs in the top folder of a project's git repository and places the newest version of the source there. `--source <address>` names another source than the Rusu repository.

The command clones the source at the tag of that version into a temporary folder of its own, copies from it, and removes it. The clone keeps the line endings of the source.

- **The engine folders** are `_rusu/docs/` and `_rusu/_scripts/`. They belong to the engine alone, so each is replaced whole. A version places the scripts folder only when it holds one.
- **The root files** are the entry file and the hook files. A project may hold some of its own. An absent one is written. One the project holds with other content is left as it is, and the command names it in what it prints.
- **The prompts** are every file of `library/prompts/` in the source, and they land in `_rusu/prompts/`. That folder is the project's own, so a prompt is placed as a root file is. An absent one is written, and one the project holds with other content is left and named. No template for a convention is copied, and [library/reach.md](../library/reach.md) says how a project reads one.
- **The record** is written last, with the source and the version.

A project with a record already holds Rusu, and the command refuses it. So an install that stopped halfway has no record, and running the command again completes it.

A folder that is not the top of a git repository is refused. A source whose version lacks the manuals is refused before anything is written.

The binary knows where each part of the engine sits in the source and where it lands in a project.

## Steps

- [x] The command that places the engine and writes the record
- [ ] The files a project starts with
- [ ] The ignore rule for the user instructions, and the git hooks

## Open threads

- The starter files are the project manual and the `USER.md` a project starts with, and the blank root plan. Their source is `starter-files/` at the repository root, which holds the project manual and `USER.md`. The command does not place them.
- `_rusu/USER.md` and the folder `_rusu/user/` are ignored by git in every project, and an install has to make it so. The command writes the rule, and does not do so yet.
- A root file the project holds is left for an agent to merge by hand, and no manual says how. Each of the files outside `_rusu/` fails in its own way.
    - A project's own `AGENTS.md` stays, so no agent is sent to Rusu.
    - A project's own `CLAUDE.md` is neither checked nor named. The session-start hook overwrites it at the first session.
    - A project's own `.claude/settings.json` or `.codex/hooks.json` stays, so the hooks of Rusu do not run in that tool.
    - A project's own `pre-commit` hook makes `rusu hooks install` refuse, and it then writes neither hook. When the project's own hook is the `post-commit` one, the `pre-commit` hook is already written.
- The git hooks of the engine are installed by `rusu hooks install`. The command does not run it. Git does not commit them, so every other clone needs the command too.
