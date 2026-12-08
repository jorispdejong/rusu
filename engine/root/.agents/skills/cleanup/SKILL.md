---
name: cleanup
description: Run a cleanup run over the plan tree under _rusu/plans and the code it covers, following _rusu/engine/docs/plans/cleanup/RUN.md. Runs only when the user types /cleanup.
disable-model-invocation: true
---

# Cleanup

Read [_rusu/engine/docs/plans/cleanup/RUN.md](../../../_rusu/engine/docs/plans/cleanup/RUN.md) in full. It is the operating manual, and it names the other manuals to read before the first slice. This skill only resolves what the user pointed at.

## Resolve the argument

- **A plan folder under `_rusu/plans/`:** a directed run. That folder and everything beneath it is the area, picked with `uv run cleanup_status --under <folder> --pick`.
- **No argument:** a normal run. `uv run cleanup_status --pick` chooses the area.
