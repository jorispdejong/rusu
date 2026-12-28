# Overview

## What & why

A reader who wants Rusu in a project does not know how much that takes. `rusu init` looks like the whole of it. But it only places the engine, and the project still lacks its own instructions and plans. This plan holds the page at `/for-humans/add-to-project`, from `content/80-for-humans/07-add-to-project/index.md`. How the components are added is held by [new-project.md](new-project.md) and [existing-project.md](existing-project.md), and how a newer engine comes in by [upgrade.md](upgrade.md). The `rusu` command on the machine is held by [installation.md](../installation.md).

## Approach

The page shows what has to be added, and the pages below it show how. Its first figure names the components and its second names the exact files. A contents list closes the page. The prose says that the reader needs the `rusu` command, which Installation puts on the machine.

### What Rusu adds

The figure opens on a project without Rusu. The components pop in one at a time, each with a short note on what sets it apart.

- **The engine** stands at the base of the project, with the front door, the manuals, the git hook, the prompts and the record: "the same in every project".
- **The project instructions** stand on it, with `PROJECT.md`, the conventions and the runbook that sets up a fresh clone: "how this project wants its work done".
- **The user instructions** stand on those, with `USER.md`: "for one user, kept out of git".
- **The plan folders** stand on top: "one root plan, nothing under it yet".

The prompts stand with the engine because every project receives the same ones. A project may change its copy afterwards, as [prompts.md](../../../library/prompts.md) holds.

Each component is a dotted band in the colour of its owner. The bands stack from the bottom up, as on the first page. From `xl` up the notes stand in a column at the right of the bands, and on a phone each stands under its band. At rest a band of light sweeps over each component in turn.

The prose describes each component in a line or two. It adds that the engine can be copied because it is the same everywhere, and that the other components have to be written.

### Every file

The figure opens on an empty project. The files pop in by group, each in the place it has in the project. Each file is a row with a note of a few words.

- **The files of the engine** stand in the folder card `_rusu/`. They are `docs/`, `prompts/`, the `.gitignore` of the folder and the record. `docs/` and `prompts/` are one row each, because their files are all copied the same way. The note of `docs/` says how many files are copied.
- **The files that start blank** stand in the same card. They are the two files of the root plan, `PROJECT.md` and the runbook `docs/SET_UP_THIS_PROJECT.md`. The name of the runbook runs past the column of the notes, so its note, "runbook", stands right after the name. A phone has no room for that note, so it is left out there.
- **`USER.md`** stands beside them with the note "per user, not in git", because each user gets their own.
- **The files outside `_rusu/`** are the front door, `CLAUDE.md` with its one line, the settings of Claude Code and the git hook. On a phone their notes stand under their names.

The figure ends on one dotted outline, "needs care", around the files outside `_rusu/`. That outline is the point of the figure. Only Rusu writes inside `_rusu/`, while a project can already have any of the files outside it. At rest a band of light sweeps over those files in turn.

The prose starts inside `_rusu/`. The `.gitignore` there keeps the user instructions out of git, so the project's own `.gitignore` stays as it is. The runbook stands in `docs/` but belongs to the project, so an upgrade leaves it as it is.

The prose then takes the files outside `_rusu/` one by one, and says why each needs care. All of them are needed. `rusu init` lists the ones the project already holds and changes none of them. For each it puts what Rusu needs in `_rusu/.init/`, beside a copy of the project's own file. The agent settles each file with the user, who may decline after hearing what is lost. `rusu init` then goes on and completes the install. How an install handles each one belongs to [first-install.md](../../../install/first-install.md).

## Steps

- [x] Build both figures and write the prose.
- [!] The user reviews the page. Awaiting the action "Review the pages Installation, Add to project and Upgrade on the docs", `8448f2cb-90c1-49e9-9709-f7198e56ee30`.

## Open threads

- Whether Every file keeps the number of files in `docs/`, which goes stale with the manuals, is asked in `q-bb00`.
