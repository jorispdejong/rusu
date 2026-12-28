# The git hook

## What & why

The page The engine names the git hook as one of its parts. A reader does not yet see what the hook runs, or why it runs without an agent deciding to. This plan holds the page at `/for-humans/what-a-project-holds/engine/hooks`, from `content/80-for-humans/01-what-a-project-holds/01-engine/02-hooks.md`. The hook it shows is stated by [git/hooks.md](../../../../engine/recursive-planning/git/hooks.md) and [drift.md](../../../../engine/recursive-planning/drift.md). The engine as a whole is held by [overview.md](overview.md).

## Approach

The page has one figure, under the heading After every commit.

The prose tells who carries the hook, how it gets into each clone and what it runs. It also tells what the hook says when the program carries a newer version. It closes on the moment before a commit, which is left to the project. A formatter can earn its place there.

### After every commit

The project holds `refunds.ts`, `rules.ts`, and `_rusu/` with the plan folders. The `rusu` program stands outside as a dashed place. At first it carries the hook, as a block named by its moment, after a commit.

Under the project runs a line named "a commit". It shows the moments of one commit only, `commit` and `post-commit`. A dashed line runs from `post-commit` up to the dotted outline git hook.

The story builds in this order.

1. The project appears, and the program with its hook.
2. `rusu init` appears, and the hook travels into the outline git hook.
3. `a7f2` commits `refunds.ts`. As the commit lands, `refunds.ts` and the moment `commit` light up. With reduced motion or without a script, a check on `refunds.ts` stands for the commit.
4. `a7f2` goes on to `rules.ts`, while the hook runs `rusu drift check` over the plan folders.

What drift is stays for [Drift](../../maintaining-it/keeping-the-plans-true/drift.md).

Two notes carry what the motion cannot.

- "a git hook is not committed, so each clone installs it" stands under `rusu init`, from the step of the install.
- "in the background, never holds it up" stands inside the outline git hook, from the step after the commit. The dashed line from `post-commit` ends under this note.

## Steps

- [x] Write the page.
- [x] Build the figure.
- [!] The user reviews the page. Awaiting the action "Review the four pages about the engine on the docs", `6d804473-b326-4a6b-b1da-acb467921437`.

## Open threads

No open threads yet.
