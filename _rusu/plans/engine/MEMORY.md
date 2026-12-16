# Memory

## The root settings file differs from its engine source

The settings file at the root of this repository selects an output style, sets an environment variable and holds permission lists. Its source under `engine/root/` holds none of these. It also holds a session-start hook that copies `AGENTS.md` over `CLAUDE.md` and a hook at every request, and it lacks the setting that turns the tool's own memory off. **Why:** the output style, the variable and the permissions are this repository's own. The two hooks and the missing setting come from the older engine installed here. **Mistake it prevents:** copying any of these into the engine source, or deleting this repository's own settings to make the file match the source.

## The entry reaches every agent tool without a hook

`CLAUDE.md` imports `AGENTS.md` with one line, and the engine brings no hook of an agent tool. **Why:** the import already reaches Claude Code, and Codex loads `AGENTS.md` itself. A hook that copies the file overwrites what a project keeps in `CLAUDE.md`. The user judges such a hook not needed. **Mistake it prevents:** adding a session-start hook that copies `AGENTS.md` over `CLAUDE.md`, or a hook at every request that repeats what the entry file already says.
