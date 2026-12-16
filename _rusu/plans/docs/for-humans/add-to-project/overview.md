# Overview

## What & why

A reader who wants Rusu in a project does not know how much that is. `rusu init` alone looks like the whole of it, while it places the engine and leaves the project without its own instructions and plans. This plan holds the page at `/for-humans/add-to-project`, from `content/80-for-humans/07-add-to-project/index.md`. How the components are added is held by [new-project.md](new-project.md) and [existing-project.md](existing-project.md), and how a newer engine comes in by [upgrade.md](upgrade.md). The `rusu` command on the machine is held by [installation.md](../installation.md).

## Approach

The page shows what has to be added and leaves how to the pages below it. The user asked for "an overview of what needs to be added to a project". It has two figures and the contents list. Its prose says that the page takes the `rusu` command, which Installation puts on the machine. The first names the components. The second names the exact files, because the user found that "only then can we have a clear overview of what files need special care".

### What Rusu adds

The figure opens on a project without Rusu. The components then pop in one at a time, each with a short note that says what sets it apart.

- **The engine** stands at the base of the project, with the front door, the manuals, the git hook, the prompts and the record: "the same in every project".
- **The project instructions** stand on it, with `PROJECT.md`, the conventions and the runbook that sets up a fresh clone: "how this project wants its work done".
- **The user instructions** stand on those, with `USER.md`: "for one user, kept out of git".
- **The plan folders** stand on top: "one root plan, nothing under it yet".

The prompts stand with the engine because every project receives the same ones. A project may change its own afterwards, as [prompts.md](../../../library/prompts.md) holds.

Each component is a dotted band in the colour of its owner. The bands stack from the bottom up, as on the first page. From `xl` up the notes stand in a column at the right of the bands, and on a phone each stands under its band. At rest a band of light sweeps over each component in turn.

The prose names each component in a line. It adds that the engine can be copied because it is the same everywhere, and that the other three have to be written.

### Every file

The figure opens on an empty project, and the files pop in by group, each in the place it has in the project. `_rusu/` stands as a folder card with `docs/`, `prompts/`, its `.gitignore` and the record, and then the files that start blank: the two files of the root plan and `PROJECT.md`, with the runbook `docs/SET_UP_THIS_PROJECT.md`, whose note is "runbook". The name of the runbook runs past the column of the notes, so its note stands right after the name, and on a phone, where no room is left, it has none. `USER.md` stands beside them with the note "per user, not in git", because each user gets their own. Outside the folder stand the four other files: the front door, `CLAUDE.md` with its one line, the settings of Claude Code and the git hook. Each row has a note of a few words. `docs/` and `prompts/` are one row each, because their files are all copied the same way.

The figure ends on one dotted outline, "needs care", around the four files outside `_rusu/`. That is its point: inside `_rusu/` only Rusu writes, and outside it a project can already have the file. At rest a band of light sweeps over the four in turn.

The prose says that the `.gitignore` of `_rusu/` keeps the user instructions out of git, so the one of the project stays as it is, and that the runbook stands in `docs/` but belongs to the project, so an upgrade leaves it as it is. It says per file outside `_rusu/` what goes wrong when it gets no care. It then says that all four are needed, that `rusu init` changes none the project already holds and lists them, and that `_rusu/.init/` holds what Rusu needs in each beside a copy of the project's own. The agent settles each with the user, who may decline after hearing what is lost, and `rusu init` then goes on and completes the install. How an install handles each one belongs to [first-install.md](../../../install/first-install.md).

## Steps

- [x] Build both figures and write the prose.
- [ ] The user reviews the page.

## Open threads

No open threads yet.
