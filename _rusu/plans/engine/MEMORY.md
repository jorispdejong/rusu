# Memory

## The root settings file holds more than its engine source

The settings file at the root of this repository holds more than its source under `engine/root/`. The source holds one setting, which turns the tool's own memory off. The root file also holds permission lists. A setting one person prefers, such as an output style, stands in `.claude/settings.local.json`, which git ignores. **Why:** those extra settings are this repository's own, and the engine is the same in every project. **Mistake it prevents:** copying them into the engine source, or deleting them from the root file to make it match the source.

## The entry reaches every agent tool without a hook

`CLAUDE.md` imports `AGENTS.md` with one line, and the engine brings no hook of an agent tool. **Why:** the import already reaches Claude Code. Codex loads `AGENTS.md` itself. A hook that copies the file overwrites what a project keeps in `CLAUDE.md`. The user judges such a hook not needed. **Mistake it prevents:** adding a session-start hook that copies `AGENTS.md` over `CLAUDE.md`, or a hook at every request that repeats what the entry file already says.
