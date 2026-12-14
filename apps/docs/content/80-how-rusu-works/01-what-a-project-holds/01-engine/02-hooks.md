# The hooks

A hook runs a command at a set moment, without an agent deciding to. An agent can forget a step, and a hook does not. The engine brings hooks of two kinds. The agent tool runs two of them in a session, and git runs two of them at a commit.

## The hooks of a session

The engine places these hooks at the root of the project.

- **At the start of a session**, a hook copies `AGENTS.md` over `CLAUDE.md`. One agent tool loads `CLAUDE.md`, and reads `AGENTS.md` only when no `CLAUDE.md` exists. So every agent starts at the front door, whichever tool it runs in. When `AGENTS.md` is missing, the hook says so.
- **At every request**, a hook tells the agent to read `PROJECT.md` before it writes code, and to follow its rules and conventions.

Each agent tool looks for its hooks in a place of its own. So the two hooks are stated once for each tool, in `.claude/settings.json` and in `.codex/hooks.json`.

## The hooks of a commit

The `rusu` program carries two git hooks, and `rusu hooks install` writes them into a clone. A git hook is not committed, so every clone runs the command once.

- **Before a commit**, a hook runs the project's own rules over the files being committed, such as a formatter. It stages again what a rule rewrote. It also stops the commit when another agent changed what was staged while it ran.
- **After a commit**, a hook runs `rusu drift check` in the background. It checks the plans against the code the commit changed, and never holds the commit up.
