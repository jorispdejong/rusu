# The hooks

## What & why

The page The engine names the hooks as one of its parts. A reader does not yet see what a hook runs, or why it runs without an agent deciding to. This plan holds the page at `/for-humans/what-a-project-holds/engine/hooks`, from `content/80-for-humans/01-what-a-project-holds/01-engine/02-hooks.md`. The hooks it shows are stated by [entry-files.md](../../../../engine/entry-files.md) and [git/hooks.md](../../../../engine/recursive-planning/git/hooks.md). The engine as a whole is held by [overview.md](overview.md).

## Approach

The engine brings hooks of two kinds, and the page shows both. The agent tool runs two hooks in a session, and git runs two at a commit. The page has two figures, each under a heading of its own, The hooks of a session and The hooks of a commit. They form one storyline, from the start of a session to a commit. Its figures live in `src/visual/pages/how-rusu-works/what-a-project-holds/engine/hooks/`.

Both figures share one shape. The hooks stand as blocks in a dotted outline of the engine, named by their moment. Under the project runs a line of moments, and a dashed line runs from each moment up to the hook it fires. That line is not the history of commits, which first appears on [Drift](../../maintaining-it/keeping-the-plans-true/drift.md). What a hook does is shown at the thing it acts on, so the content acts and not only the agent.

### The hooks of a session

The project holds the front door `AGENTS.md` in its outline, noted "Codex loads it", and `_rusu/` with `PROJECT.md`. The hooks stand below them as session start and every request, over a line named "a session" with the moments start, request 1 and request 2. Under the two hooks, in the same outline, stand `.claude/settings.json` and `.codex/hooks.json`, noted "stated once per tool", because each agent tool looks for its hooks in a file of its own.

The story builds in this order: the project, the hooks with the session, the session-start hook typing `cp AGENTS.md CLAUDE.md` while a copy of the door travels to become `CLAUDE.md`, noted "Claude Code loads it", `a7f2` arriving at the door, the every-request hook typing `echo "read PROJECT.md"` above `PROJECT.md`, and `a7f2` reading `PROJECT.md`. At rest agent after agent takes the same way, and each hook flashes as its agent arrives.

So the notes under the two files of the door say why the copy is made: each tool loads one of them, and after the copy both hold the door.

The real hook prints a longer reminder. The figure shortens it to fit one line on a phone. In the wide composition the lines of the moments run up between the two files to their hooks. In the tall composition the files stand one under the other, and the lines end at the outline of the hooks.

### The hooks of a commit

The project holds `refunds.ts` and `rules.ts`, and `_rusu/` with `project.toml`, noted as the project's rules, and the plan folders. The `rusu` program stands outside as a dashed place, and first carries the two git hooks, before a commit and after a commit. Under the project runs a line named "a commit" with the moments `pre-commit`, `commit` and `post-commit`.

The story builds in this order: the project and the program with its hooks, `rusu hooks install` with the hooks travelling into the outline git hooks, `a7f2` committing `refunds.ts` while the first hook runs `rusu hooks format` and the file is rewritten and checked, and `a7f2` going on to `rules.ts` while the second hook runs `rusu drift check` over the plan folders. What drift is stays for the page that explains it.

Three notes carry what the motion cannot. Under `rusu hooks install` stands "a git hook is not committed, so each clone installs it", from the step of the install. Under the hook before a commit stands "stops if another agent changes the staging", from the step of the commit. Under the hook after a commit stands "in the background, never holds it up", from the step after it. The lines of the moments end under the notes, at the outline of the git hooks.

## Steps

- [x] Write the page.
- [x] Build the two figures.
- [ ] The user reviews the page.

## Open threads

- The page The engine says the engine brings two hooks, at the start of a session and at every request. This page adds the two git hooks.
