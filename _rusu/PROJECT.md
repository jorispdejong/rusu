# Rusu

Rusu is a dependable engine for AI-native software projects. See [plans/README.md](plans/README.md).

When the project is not set up on this machine or in this clone yet, follow [SET_UP_THIS_PROJECT.md](docs/SET_UP_THIS_PROJECT.md).

## Working a plan

These practices cover how a solution is designed, built and verified.

### Designing the solution

A plan folder is designed on the premise that the solution is unknown and is revealed through iterative design, implementation and verification. A spine gives the plan something to hold on to. The spine is the set of overarching steps that hold true whatever the solution turns out to be. A spine exists when common sense dictates clear steps in the problem. Otherwise there is none, and the approach and steps build up as information emerges.

The scope of the design depends on the altitude.

- A high-level or large concern designs the scope split and a robust shape, not the code.
- A low-level or small concern designs the actual implementation.

A plan with a `TBD` Approach starts with context gathering, research, brainstorming or design.

A solution follows from a problem that is fully understood and defined. So the problem is thought through before the solution is built. A data model, for example, is built after a complete set of everything it must capture, and is built to fit that set. A solution that is incomplete or wrong usually means the problem was not yet understood or defined. When a test case turns out missing or wrong, it is corrected, and the first action is to work out why it was missing or wrong. "Version 4 of the model also passes the new case" is a patch on a problem still not understood, and the next missing case brings version 5. Once the problem is clear, the solution is reasoned out from it.

### Building and verifying

- **Design to production-ready, not minimum-viable.**
- **Design is expensive, effort is cheap.** Agents execute well-defined tasks at little cost. So a decision rests on scope and complexity, never on effort or the quickest win. Ask whether the thing is worth building, and if so, how to build it to be stable, robust and maintainable.
- **Each proposition is sanity-tested before it is built.** Gather context, research, and write throwaway scripts, to catch anything that would steer the design.
- **Each implementation is tested and verified.** When to test is the agent's call. Every implementation tests the happy flow, tests the edge cases and errors, and gets a creative attempt to break it. The checks of the project are under [Checks](#checks).
- **A bug fix follows one arc:** reproduce, diagnose, fix, confirm the reproduction is gone.

## Edit the engine under `engine/`, never its installed copy

`_rusu/docs/` and the entry files at the repository root are an installed copy of `engine/`, taken from the release that `_rusu/rusu.toml` records. An upgrade overwrites them, so an edit made there is lost. A fix to `_rusu/docs/SELF_MAINTENANCE.md` is made in `engine/docs/SELF_MAINTENANCE.md`, also when it is one word.

The one exception is the runbook `_rusu/docs/SET_UP_THIS_PROJECT.md`. It belongs to this project and has no source in `engine/`, so it is edited in place, and an upgrade leaves it alone.

A change in `engine/` or `cli/` reaches the agents of this repository only through a release and an upgrade. This repository upgrades only when the user asks for it. Each step of an upgrade needs the one before it, so they run in this order, once the release is published: `rusu self update`, then `rusu upgrade`, then `rusu hooks install`.

The `rusu` command on the path is a release. A build of the source reports the version `0.0.0`, and a command refuses to place an engine newer than itself, both in a new install with `rusu init` and in `rusu upgrade`. So a build made while working on `cli/` is run by its path under `cli/target/` and never installed over the release.

## Git

The repository at `https://github.com/jorispdejong/rusu` has one maintainer, who alone has write access and merges every pull request. Anyone else is a contributor and works from a fork. Work reaches `main` differently for the two, so `USER.md` says which one the user is.

- **The maintainer** commits on `main` directly. The remote is `origin`, at `https://github.com/jorispdejong/rusu`. `main` is pushed when a session ends, after the coverage stamp and once the checks of every area the session touched pass. A push to `main` puts both sites online right away, as they stand in that commit, without waiting for the check workflow on GitHub. So "the workflow will catch it" catches nothing before the sites change.
- **A contributor** commits on a branch in their fork, never on `main`, and the work reaches `main` only through a pull request that the maintainer merges. The branch is pushed to the fork when a session ends, after the coverage stamp. A change larger than a small fix waits for the maintainer to agree in an issue before it is built. Read [CONTRIBUTING.md](../CONTRIBUTING.md) before you build anything for a contributor. Opening a pull request accepts the license that `CONTRIBUTING.md` names, so it is opened only when the contributor says so.

Rulesets on GitHub hold the history, and nobody can bypass them. `main` takes a direct push and refuses a force-push or its deletion. A pull request merges only with a merge commit, and its branch is deleted once it is merged.

A release is a version tag, pushed to `jorispdejong/rusu` by the maintainer. Pushing one publishes the binaries and the install scripts `cli/install.sh` and `cli/install.ps1`. A new user gets the scripts only from the newest release, through `https://rusu.app/install.sh` and `https://rusu.app/install.ps1`, so a change to a script reaches nobody through a push to `main`, only through the next release. A version tag is pushed only on a commit whose check workflow on GitHub passed, because a number is spent the moment its tag is pushed.

Every release gets a new version number, and a published number is never used again. So a published tag is never deleted or made again on another commit, and GitHub refuses to move or delete a tag that matches `v*` and locks a published release. An upgrade compares version numbers and nothing else, and a project that holds a reused number reads as up to date.

## The stack

Rust runs through `cargo`, from `cli/`.

The JavaScript side is one Bun workspace, run through Turborepo. `bun install` at the root fetches everything, and no other package manager is run. The workspace holds the apps in `apps/` and the packages in `packages/`.

- `apps/website` is the public site at `rusu.app`, and `apps/docs` is the site at `docs.rusu.app`. Both are Next.js apps, and Vercel hosts both.
- `packages/brand` holds the tokens and the logo. Its scripts run through `node`, which strips the types and runs a `.ts` file directly, with no build step.
- `packages/config`, `packages/ui` and `packages/utils` hold what the apps share.

Two rules of the workspace hold for every change in it.

- **A change to a package is checked in everything that uses it.** A change in `packages/` can break an app it never opened, so the checks of the whole workspace run after it, never those of the one package.
- **A colour, a typeface, or the size of body text, small text or a label in an app is a brand token.** The tokens have one home, `packages/brand/tokens/tokens.json`. A raw colour value in an app is a second home for it. The size of a headline is free per page.

## What a person sees is designed before it is built

A change to how a page of the website or the docs looks or behaves is designed in Paper before any code is written. A code change that leaves every page looking and behaving the same needs no design. The design step needs the Paper MCP. In a session without it the step is skipped, and the change goes straight to code.

A figure of For humans or of Ideas is system design and not UI design. It is designed directly in `apps/docs` and never in Paper, as [for-humans/](plans/docs/for-humans/README.md) holds.

A plan never names a Paper file, a page or a board. A design changes without a commit, so nothing flags the reference when the design moves.

## Checks

| Area            | Run from          | Command                                                                                                                         |
| --------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| The binary      | `cli/`            | `cargo test`, then `cargo clippy --all-targets -- -D warnings`                                                                  |
| The workspace   | the root          | `bun run check-types`, `bun run lint`, `bun run test` and `bun run build`                                                       |
| The brand files | `packages/brand/` | `bun run check-types`, then `bun run draw` and `bun run tokens`, then `git status --short packages/brand` lists no change |

The check of an area passes before a session that touched the area ends. A change anywhere in `apps/` or `packages/` touches the workspace. A change to how a page looks or behaves is also looked at in a browser, at a phone width and at the desktop width.

## Conventions

Each line names the moment to read one convention.

- When writing Rust, read [rust-best-practices.md](conventions/rust-best-practices.md).
- When writing TypeScript, read [typescript-best-practices.md](conventions/typescript-best-practices.md).
- When changing anything in `apps/` or `packages/`, or a file at the root that sets them up, read [workspace.md](conventions/workspace.md).
- When writing React or Next.js code, read [typescript-react.md](conventions/typescript-react.md).
- When writing or changing a unit test in TypeScript, read [typescript-unit-tests.md](conventions/typescript-unit-tests.md).
- When checking a page in a headless browser, read [playwright.md](conventions/playwright.md).
- When changing how a page of the website or the docs looks or behaves, read [paper.md](conventions/paper.md).
- When designing or changing a page of the website, read [website-ui.md](conventions/website-ui.md).
- When designing or changing a page or a part of the docs, read [docs-ui.md](conventions/docs-ui.md).
- When designing a part that respected products already solve well, read [ux-research.md](conventions/ux-research.md).

The conventions follow the stack of the project. Each change below is asked of the user as one yes-or-no question, and is made only on a yes.

- **A language, framework or tool that no line here names.** Before writing code in it, run `rusu library list`. When a template fits, ask whether to take it, with the templates it needs. `rusu library show <name>` prints a template. When no template fits, ask whether a convention is researched and written, and on a yes read [CREATE_NEW_CONVENTIONS.md](docs/CREATE_NEW_CONVENTIONS.md).
- **A convention whose part of the stack is gone.** Ask whether to remove it. Its file and its line here go together.

A convention is one file in `conventions/` with one line here. Read [HOW_TO_WRITE_INSTRUCTIONS.md](docs/HOW_TO_WRITE_INSTRUCTIONS.md) before you write one.
