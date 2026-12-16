# The git hook

## What & why

The page The engine names the git hook as one of its parts. A reader does not yet see what the hook runs, or why it runs without an agent deciding to. This plan holds the page at `/for-humans/what-a-project-holds/engine/hooks`, from `content/80-for-humans/01-what-a-project-holds/01-engine/02-hooks.md`. The hook it shows is stated by [git/hooks.md](../../../../engine/recursive-planning/git/hooks.md) and [drift.md](../../../../engine/recursive-planning/drift.md). The engine as a whole is held by [overview.md](overview.md).

## Approach

The engine brings one hook, and git runs it after every commit. The page has one figure, under the heading After every commit. Its figures live in `src/visual/pages/for-humans/what-a-project-holds/engine/hooks/`.

The prose says that the `rusu` program carries the hook, and that a git hook is not committed, so each clone installs it. `rusu init` writes it into the clone it places Rusu in, and into every other clone as it sets up the user there, as the runbook `SET_UP_THIS_PROJECT.md` of a project has it. `rusu hooks install` writes it at any other time, such as after `rusu self update`. It says that the hook runs `rusu drift check` in the background and never holds the commit up. It says that the hook names the command that replaces it when the program carries a newer version. It closes on the moment before a commit, which is left to the project, where a formatter can earn its place.

### After every commit

The project holds `refunds.ts` and `rules.ts`, and `_rusu/` with the plan folders. The `rusu` program stands outside as a dashed place, and first carries the hook as a block named by its moment, after a commit. Under the project runs a line named "a commit" with the moments `commit` and `post-commit`. A dashed line runs from `post-commit` up to the dotted outline git hook. That line is not the history of commits, which first appears on [Drift](../../maintaining-it/keeping-the-plans-true/drift.md). What the hook does is shown at the thing it acts on, so the content acts and not only the agent.

The story builds in this order: the project and the program with its hook, `rusu init` with the hook travelling into the outline git hook, `a7f2` committing `refunds.ts`, and `a7f2` going on to `rules.ts` while the hook runs `rusu drift check` over the plan folders. What drift is stays for the page that explains it.

Two notes carry what the motion cannot. Under `rusu init` stands "a git hook is not committed, so each clone installs it", from the step of the install. Inside the outline git hook stands "in the background, never holds it up", from the step after the commit. The line of the moment ends under that note.

## Steps

- [x] Write the page.
- [x] Build the figure.
- [ ] The user reviews the page.

## Open threads

No open threads yet.
