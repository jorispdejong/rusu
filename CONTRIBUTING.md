# Contributing to Rusu

Thank you for helping. Rusu is at an early stage and has one maintainer, so a little coordination saves us both work.

## What to send

- **A small fix**, such as a bug, a typo or an unclear sentence, is welcome as a pull request right away.
- **Anything bigger**, such as a new command, a change to the manuals of the engine or a new template, starts with [an issue](https://github.com/jorispdejong/rusu/issues/new/choose). Wait for an answer before you build it. A large pull request without an issue may be closed, however good it is.
- **A security problem** is reported privately, as [SECURITY.md](SECURITY.md) says.

## Find your way

This repository holds the product, and it is itself a project that Rusu manages.

The product is these folders.

- [`engine/`](engine/) is the part of Rusu that is the same in every project: the manuals in `engine/docs/` and the files a project receives at its root in `engine/root/`.
- [`cli/`](cli/) is the source of the `rusu` command and its install scripts.
- [`library/`](library/) holds the templates for conventions and the reusable prompts.
- [`starter-files/`](starter-files/) and [`setup/`](setup/) hold the files a new project starts with and the prompt that leads its setup.
- [`apps/`](apps/) holds the website and the docs, and [`packages/`](packages/) holds what they share, such as the brand.

[`_rusu/`](_rusu/) is how the project itself is run. [`_rusu/PROJECT.md`](_rusu/PROJECT.md) says how work is done here, and [`_rusu/plans/`](_rusu/plans/README.md) says what each part is and why.

## Set up

Follow [the runbook](_rusu/docs/SET_UP_THIS_PROJECT.md). Rusu manages this repository, so an agent you work with reads `AGENTS.md` and finds its way from there.

Edit the engine in `engine/`, never its installed copy in `_rusu/docs/`.

## Before you open a pull request

1. Work on a branch in your fork.
2. Run the checks of what you touched.
    - **The binary:** from `cli/`, run `cargo fmt --check`, `cargo clippy --all-targets -- -D warnings` and `cargo test`.
    - **The sites and their packages:** from the root, run `bun run check-types`, `bun run lint`, `bun run test` and `bun run build`.
3. Bring the plans in `_rusu/plans/` up to date with your change. An agent does this by following `AGENTS.md`. For a small fix you can leave it to the maintainer, and say so in the pull request.

Say in the pull request what was wrong and how you checked the fix. The checks on GitHub start once the maintainer approves the run.

A pull request is merged with a merge commit. Do not squash or rebase commits that a coverage stamp in `_rusu/plans/` names, because the stamp then points at nothing.

## Using an agent

Work made with an agent is welcome. You answer for it as if you wrote it by hand, so read it and run it before you send it.

## License of your contribution

Your contribution comes under the [Apache License 2.0](LICENSE). A change to a file that Rusu places in projects also comes with the permission in [INSTALLED-FILES.md](INSTALLED-FILES.md). By opening a pull request you agree to both, and you confirm that you have the right to contribute the work.
