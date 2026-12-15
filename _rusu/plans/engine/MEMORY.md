# Memory

## The root settings file holds more than its engine source

The settings file at the root of this repository also selects an output style, sets an environment variable and holds permission lists. Its source under `engine/root/` holds only the setting that turns the tool's own memory off. **Why:** those extra settings are this repository's own, and the engine is the same in every project. **Mistake it prevents:** copying them into the engine source, or deleting them from the root file to make it match the source.

## The entry reaches every agent tool without a hook

`CLAUDE.md` imports `AGENTS.md` with one line, and the engine brings no hook of an agent tool. **Why:** the user dropped the hooks of an agent tool as not needed, and kept the setting that turns off the memory of Claude Code. **Mistake it prevents:** bringing back a session-start hook that copies `AGENTS.md` over `CLAUDE.md`, which overwrites the lines a project keeps beside the import, or a hook at every request that repeats what the entry file already says.
