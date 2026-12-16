# First install

## What & why

A project that is not the Rusu repository holds no engine, no record of a version and none of the files a project starts with. An install that stops halfway leaves a project that holds part of Rusu.

Rusu works well only with a set of files that a project may already hold. They are the manuals, the prompts, the ignore file of `_rusu/`, the record, `AGENTS.md`, `CLAUDE.md`, the settings of Claude Code and the post-commit hook. A file the project holds can carry rules of its own, and overwriting it destroys them. Leaving it as it is can leave Rusu without what it needs, such as an `AGENTS.md` that sends no agent to Rusu.

Bringing a project that holds Rusu to a newer version belongs to [upgrade.md](upgrade.md).

## Approach

### The command

`rusu init` runs in the top folder of a project and places the newest version of the source there. `--source <address>` names another source than the Rusu repository.

The command clones the source at the tag of that version into a temporary folder of its own, copies from it, and removes it. The clone keeps the line endings of the source.

- **The engine folders** are `_rusu/docs/` and `_rusu/_scripts/`. They belong to the engine alone, so each is replaced whole. A version places the scripts folder only when it holds one.
- **The prompts** are every file of `library/prompts/` in the source, and they land in `_rusu/prompts/`. An absent one is written. One the project holds with other content is left as it is, and the command names it in what it prints. No template for a convention is copied, and [library/reach.md](../library/reach.md) says how a project reads one.
- **The root files** are the files of the engine that stand outside its folders. The ignore file of `_rusu/` is written over whatever stands there, because only Rusu writes inside `_rusu/`. The others stand outside it: the entry file `AGENTS.md`, `CLAUDE.md` with its import line `@AGENTS.md`, and `.claude/settings.json`. An absent one is written.
- **The git hook** is the post-commit hook. When the clone holds none, or holds one that carries the marker of Rusu, the command runs `rusu hooks install`, as [git/hooks.md](../engine/recursive-planning/git/hooks.md) holds. Git does not commit a hook, so every other clone runs `rusu hooks install` once.
- **The starter files** are the project manual `PROJECT.md`, the blank root plan, and the runbook `docs/SET_UP_THIS_PROJECT.md`, which lands in `_rusu/docs/` after the engine folder is placed. Their source is `starter-files/` at the repository root, and they land at the top of `_rusu/`. An absent one is written. One the project holds is left as it is and named. What they hold belongs to [starter-files.md](../engine/project-instructions/starter-files.md). They are placed only once every file outside `_rusu/` is settled. Filling them in with the user is a step of its own, which [project-setup.md](../engine/project-instructions/project-setup.md) holds.
- **The setup** is the folder `setup/` at the repository root, with the prompt that leads the setup and the list of its parts. It lands in `_rusu/.init/`, which opens the setup that [project-setup.md](../engine/project-instructions/project-setup.md) holds. A version without that folder opens no setup.
- **The record** is written after the starter files, with the source and the version.

A file the project holds is never written through. A link counts as a file the project holds, even when it points nowhere.

The binary knows where each part of the engine sits in the source and where it lands in a project.

### A file the project already holds

`rusu init` changes no file outside `_rusu/` that the project already holds. Each one is settled with the user by the agent that installs, and never by the agent or the command alone.

A held file that already carries what Rusu needs is settled from the start.

- A text file carries what Rusu needs when it holds every line of the needed file in one run, with trailing whitespace ignored. So a `CLAUDE.md` that holds the line `@AGENTS.md` among lines of its own is settled.
- `CLAUDE.md` that is a link to the project's `AGENTS.md` is settled.
- `.claude/settings.json` carries what Rusu needs when it sets every key of the needed settings to the same value. Settings that leave the memory of Claude Code on are not settled, also when they hold no key for it. Settings that do not parse as plain JSON are not settled either.
- A post-commit hook is settled when it carries the marker of Rusu.

Any other held file keeps the install open. The command then prints the files to settle. For the hook it prints where the hook sits, because git can keep its hooks folder outside the project.

Every install writes the folder `_rusu/.init/`. It carries the project from the install to the end of its setup, so one folder says where the project stands. Git does not ignore it, so once it is committed every clone and worktree sees where the project stands. The user said "Just don't gitignore it."

- `rusu/` holds what Rusu needs in each file to settle, at the file's own path. The hook there is the hook of Rusu without its marker.
- `project/` holds a copy of what the project had in each.
- `templates/` holds the starter files, and `rusu.toml` holds the source and the version, for the run that completes the install.
- The prompt of the setup and its list of parts come from `setup/` of the source.

The agent settles each file with the user in the project itself, and then deletes it from `rusu/`. A user who declines what Rusu needs is first told what that costs, and is then followed. For the settings of Claude Code, the agent says that keeping the memory off is recommended.

Running `rusu init` again while the install is open goes on from it. While `rusu/` still holds a file, it prints the same list and restores nothing. Once every file is settled, it completes the install. `rusu init --finish` refuses while the install is open, and prints the same list.

An install completes in the same run when nothing conflicts. It places the starter files and writes the record. When the setup is open, it then removes from `_rusu/.init/` everything but the setup, and prints where the setup stands. Otherwise it removes the folder whole.

### Refusals and a stopped install

A project with a record already holds Rusu, and the command refuses it. While its setup is open, the command prints where the setup stands instead. While its user is not set up, the command leads that setup, as [user-setup.md](../engine/user-instructions/user-setup.md) holds. An install that stopped halfway has no record, so running the command again completes it. A `_rusu/.init/` without its `rusu.toml` and without a record is the trace of such a stop, and a new run removes it first.

A source whose version lacks the manuals is refused before anything is written.

### The git repository

Rusu cannot work without git, and the folder of a new project often has none. So the command creates the repository of a folder that holds no `.git`. It runs `git init` once the source is cloned and holds the manuals, and before any file is placed. A source that cannot be placed therefore leaves the folder without a repository. When the command creates the repository, what it prints opens with the line `created a git repository in <folder>`.

A folder without `.git` that lies inside another repository is refused, and nothing is written. The user may have picked the wrong folder. The refusal names the git folder of the enclosing repository and says to run the command in the top folder of the project. The command asks git for that repository with `git rev-parse --absolute-git-dir` in the folder. It reads the answer `not a git repository` as no enclosing repository, and any other failure of git as an error. The call drops `GIT_DIR` and `GIT_WORK_TREE`, because a git hook exports them, and sets `LC_ALL=C` so the answer of git is in English.

## Steps

- [x] The command that places the engine and writes the record
- [x] The ignore file of `_rusu/`, the import in `CLAUDE.md` and the git hook
- [x] The files a project starts with
- [x] The folder `_rusu/.init/` for the files the project already holds, and the run that goes on from it
- [ ] The instructions for the agent that installs

## Open threads

- The instructions for the agent that installs must cover these points.
    - A project's own rules in `AGENTS.md` stay there, below the text of Rusu, until the setup moves them to `PROJECT.md`.
    - A post-commit hook merged with the project's own carries no marker of Rusu, so `rusu hooks install` never replaces it. Rusu's part stands last, because it exits early.
- The workspace holds only what needs a decision from the user, and everything mechanical belongs to the command. `templates/` and `rusu.toml` are the command's own state for the run that completes the install.
