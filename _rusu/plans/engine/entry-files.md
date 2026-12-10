# Entry files

## What & why

An agent starts a session knowing nothing of Rusu, and it reads only what its own tool loads. Each agent tool looks for its entry file, its skills and its hooks in a place of its own. So one tool can start a session inside the system while another starts outside it.

## Approach

`AGENTS.md` at the root is the entry file. It is the same in every project, so it holds only what is true of Rusu in any project. It speaks to the agent that reads it.

- **It opens on what Rusu is to that agent.** The agent is both the user of `_rusu/` and its maintainer.
- **Using it** sends every session to the project manual and to the agent manual.
- **Maintaining it** states that maintenance of `_rusu/` is always delegated, and names the moments at which the agent spawns a subagent for it. [self-maintenance](self-maintenance/README.md) owns that rule.
- **The rules an agent on any work can break** are stated in full. They are how a subagent is briefed and that a code file holds only code.

A session-start hook copies `AGENTS.md` over `CLAUDE.md`, and copies `.agents/skills/` into `.claude/skills/`. One of the agent tools reads nothing under `.agents/`, and reads `AGENTS.md` only when no `CLAUDE.md` exists. So `AGENTS.md` and `.agents/` are the sources, and the copies are never edited. `CLAUDE.md` is committed. `.claude/skills/` is ignored by git, so it only ever holds what the hook copied. When `AGENTS.md` is missing, the hook says so and names the file to fix.

A prompt hook tells the agent, before it writes code, to read the project manual and to follow its rules and conventions.

Both hooks are stated once per agent tool, in `.claude/settings.json` and in `.codex/hooks.json`.

The source of these files is the folder of the engine that mirrors the root of a project.

## Open threads

- Whether the second agent tool reads the skills folder itself or needs a copy of its own.
