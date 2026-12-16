# Set up this project

This is the runbook for a machine or a clone where the project is not set up yet. It starts at a fresh clone and ends when the project can be worked on. Every step is true for every user of the project. What is true for one user only is in `USER.md`.

## 1. Install the tools

- `git`.
- Rust, with `cargo`, `rustfmt` and `clippy`. The pre-commit hook formats each staged Rust file with `rustfmt`.
- Bun, at the version that the `packageManager` field of the root `package.json` names.
- Node, which runs the scripts of `packages/brand` as `.ts` files with no build step.
- The `rusu` command, one binary per machine, from a release. When `rusu --version` finds no command, install it as [the README](../../README.md#installing-the-cli) says. A build of the source in `cli/` is never installed in its place.

## 2. Install the workspace

Run `bun install` at the root, before the first commit in the clone. It fetches every package, and its `prepare` script installs the Lefthook pre-commit hook that formats the staged files. A commit in a clone without that hook is not formatted.

## 3. Set up the user and the git hook of Rusu

Run `rusu init` at the root, and follow what it prints. The committed record `_rusu/rusu.toml` makes it leave the installed engine as it is. It sets up a user who has no `_rusu/USER.md` yet, and installs the git hook of Rusu, which checks the hook itself and refreshes the drift report of the plans after every commit. In a worktree whose main checkout is set up, it links `USER.md` and `_rusu/user/` to those of the main checkout. When it says that the project already holds Rusu, this user is set up. The hook is then installed with `rusu hooks install`, which leaves the pre-commit hook of Lefthook as it is.

## 4. Set up what the project needs

The project needs no env file and no service.
