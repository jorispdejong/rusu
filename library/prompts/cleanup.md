Run a cleanup run over the plan tree under _rusu/plans and the code it covers.

Read [RUN.md](../docs/plans/cleanup/RUN.md) in full before anything else. It is the operating manual, and it names the other manuals to read before the first slice.

If I name a plan folder under _rusu/plans with this prompt, that folder and everything beneath it is the area. Pick it with `uv run cleanup_status --under <folder> --pick`.

If I name no folder, `uv run cleanup_status --pick` chooses the area.
