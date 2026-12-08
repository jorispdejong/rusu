# Memory

## The engine is edited in the source, never in the installed copy

A change to a manual or a script is made under `engine/` at the repository root. **Why:** `_rusu/engine/` is the installed copy, and the next install replaces it whole. The manuals, the hooks and the commands all name `_rusu/engine/`, so that copy looks like the place to edit. **Mistake it prevents:** editing a file under `_rusu/engine/` and losing the change at the next install.
