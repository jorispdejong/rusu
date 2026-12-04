# Project

This manual holds the values that belong to this project. Every other manual in `_docs/` is the same in every project and points here for them. Fill in each section when the project starts, and keep it true as the project changes.

## Branches

- **Base branch:** `main`. A task branch starts from it and merges back into it.
- **Protected branches:** `main`. An agent never commits to or pushes these.
- **Remote:** none yet. Once the project has one, name it here.
- **Who opens a task branch:** the user, or an agent the user asks to.

## Tools

Name the package manager and the runner for each language of the project.

- Python uses `uv`.

## Checks

Name the command that checks each area of the project and the folder it runs from. An agent runs the check for the area it touched while working, and every check before closing out.

| Area             | Run from    | Command         |
| ---------------- | ----------- | --------------- |
| The plan tooling | `_scripts/` | `uv run pytest` |

## Rules at commit time

The pre-commit hook runs the `[[staged]]` rules in [`_scripts/project.toml`](../_scripts/project.toml) over the files of each commit. A formatter or a check is added there, as [SYNC.md](plans/SYNC.md) describes.

## Boundary

The code the plans own is set in `_plans/boundary.json` through `set_boundary`, as [SYNC.md](plans/SYNC.md) describes. Name here any folder the project deliberately keeps outside it, such as generated or vendored code.
