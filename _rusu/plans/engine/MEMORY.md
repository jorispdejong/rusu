# Memory

## The root settings file holds more than its engine source

The settings file at the root of this repository also selects an output style, sets an environment variable and holds permission lists. Its source under `engine/root/` holds the hooks and the setting that turns the tool's own memory off. **Why:** those extra settings are this repository's own, and the engine is the same in every project. **Mistake it prevents:** copying them into the engine source, or deleting them from the root file to make it match the source.
