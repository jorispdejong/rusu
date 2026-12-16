# Rusu

An agent starts every session with no context, so what it needs to know about a project has to stand in the project. Rusu is a folder, `_rusu/`, that holds this: what each part of the project is and why, and how the user wants the work done. Agents read it when they start and keep it true while they work.

These pages bring you to the moment a project holds that folder. From there the `rusu` command prints each next step, and the manuals in `_rusu/docs/` say how to work.

## Where the project stands

Look at the project before you install anything. What it holds decides what you do.

- **It holds `_rusu/rusu.toml`.** It already runs on Rusu. Follow [A project that already runs on Rusu](#a-project-that-already-runs-on-rusu).
- **It holds `_rusu/.init/` and no `_rusu/rusu.toml`.** An install was started and not finished. Read [Install the command](/for-agents/install.md) when `rusu --version` gives no answer, and then run `rusu init` in the top folder of the project.
- **It holds code.** It is an existing project. Read [Existing project](/for-agents/existing-project.md) before you install anything, because the user has a decision to make first.
- **It is empty, or holds only the first files of a project,** such as a README, notes or an untouched scaffold. It is a new project. Read [Install the command](/for-agents/install.md), then [New project](/for-agents/new-project.md).

A project that could be either new or existing counts as existing. That page changes nothing before the user has decided.

When no project is open and the user named none, ask which folder it is.

## A project that already runs on Rusu

The `AGENTS.md` in its top folder says how to work in it, and takes over from these pages. The machine needs the `rusu` command, so read [Install the command](/for-agents/install.md) when `rusu --version` gives no answer. Then run `rusu init` in the top folder of the project. It goes on with whatever is not set up yet, for the project or for this user. When it answers that the project already holds Rusu, nothing is left to set up.

`rusu upgrade` brings in a newer version of Rusu. Run it only when the user asks for it.

## When the user wants to know what Rusu is

Read [How Rusu works](/for-humans.md) and the pages it leads to, and answer from them. Send the user to `docs.rusu.app/for-humans`, which shows the same through figures.
