# Install

## What & why

A project receives Rusu once and takes each newer version after that, and an upgrade keeps the edits the project made to its copy of the engine. A person needs to see where Rusu lives, what an install writes, and how an upgrade merges. This plan holds the page at `/inside/install`, from `content/90-inside/04-install.md`, with its figures in `src/visual/pages/install/`. It explains the plans of [the install](../../../install/README.md) and the manual `engine/docs/UPGRADE.md`. How to install Rusu, for an agent, is the main page Install.

## Approach

The page is titled "How Rusu is installed", apart from the main page Install. It is the last of the section, so it ends the section: its last account links back to the loop over sessions on the first page, and on to the main page Install.

- **Three places** shows GitHub, a machine and a project, and how the binary and the engine travel between them.
- **The first install** shows `rusu init` cloning the newest tag, placing `_rusu/docs/`, writing each root file the project lacks while leaving one it holds as it is, writing the record last and removing the clone.
- **The record and the check** shows `_rusu/rusu.toml`, the point of the last upgrade, and `rusu upgrade --check` comparing the recorded version with the newest tag.
- **The two diffs** shows both diffs starting at the old version, one to the new version and one to the project's copy, each with its commits and its lines, and the point splitting the project's commits. The agent reads both diffs whole before `rusu upgrade` takes them.
- **Two situations** shows the fork on whether the project edited its copy of the engine.
- **The workspace of an upgrade** shows `_rusu/.upgrade/` living through an upgrade: it stays when a session is interrupted, and the next session goes on from `merged/`. `--finish` swaps `merged/` in and `--abort` removes the workspace, as two alternative endings.
- **The merge** shows the walls the agent merges inside, and a conflict leaving through a gap to the user.

## Steps

- [x] Build the page and its figures.

## Open threads

No open threads yet.
