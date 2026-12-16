# Set up this project

This is the runbook for a machine or a clone where the project is not set up yet. It starts at a fresh clone and ends when the project can be worked on. Every step is true for every user of the project. What is true for one user only is in `USER.md`.

This repository is the source of Rusu. Its `_rusu/` holds no record `_rusu/rusu.toml`, which an installed project holds, so two commands act here as they act nowhere else.

- **`rusu init` is never run here.** Without the record it installs the newest release of the engine from GitHub over `_rusu/`, and the engine is installed here only when the user asks for it.
- **No `rusu` command says when the user is not set up.** Step 4 checks it instead.

## 1. Install the tools

- `git`.
- Rust, with `cargo`, `rustfmt` and `clippy`. The pre-commit hook formats each staged Rust file with `rustfmt`.
- Bun, at the version that the `packageManager` field of the root `package.json` names.
- Node, which runs the scripts of `packages/brand` as `.ts` files with no build step.
- The `rusu` command, one binary per machine. When `rusu --version` finds no command, install it as [the README](../../README.md#installing-the-cli) says.

## 2. Install the workspace

Run `bun install` at the root, before the first commit in the clone. It fetches every package, and its `prepare` script installs the Lefthook pre-commit hook that formats the staged files. A commit in a clone without that hook is not formatted.

## 3. Install the git hook of Rusu

Run `rusu hooks install` at the root. It writes the post-commit hook, which checks the hook itself and refreshes the drift report of the plans after every commit. It leaves the pre-commit hook of Lefthook as it is.

## 4. Set up the user

The user is set up when `_rusu/USER.md` exists. When it does not, follow [SET_UP_USER.md](SET_UP_USER.md).

A worktree has no `USER.md` of its own, because git ignores it. When the main checkout holds one, link the worktree's `_rusu/USER.md` to it, and its `_rusu/user/` to that of the main checkout when there is one. The user is then set up in the worktree too.

## 5. Set up what the project needs

The project needs no env file and no service.
