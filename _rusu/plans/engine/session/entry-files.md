# Entry files

Part of [the session](README.md).

## Scope

The files that put an agent into the system at the start of a session: the entry file, the session-start hook and the prompt hook, for each agent tool. Their source is the folder of the engine that mirrors the root of a project.

## Approach

`AGENTS.md` at the root is the entry file. It sends every session to the project manual and to the agent manual, and states nothing an agent learns from either.

A session-start hook copies `AGENTS.md` over `CLAUDE.md`, and copies `.agents/skills/` into `.claude/skills/`. One of the agent tools reads nothing under `.agents/`, and reads `AGENTS.md` only when no `CLAUDE.md` exists. So `AGENTS.md` and `.agents/` are the sources, and the copies are never edited. `CLAUDE.md` is committed. `.claude/skills/` is ignored by git, so it only ever holds what the hook copied. When `AGENTS.md` is missing, the hook says so and names the file to fix.

A prompt hook tells the agent, before it writes code, to follow the project manual: to hold the rules it states and to read each convention it lists for that code.

Both hooks are stated once per agent tool, in `.claude/settings.json` and in `.codex/hooks.json`.

## Open threads

- Whether the second agent tool reads the skills folder itself or needs a copy of its own.
- The settings file at the root of this repository also selects an output style and holds permission lists. Those are this repository's own and have no source in the engine.
