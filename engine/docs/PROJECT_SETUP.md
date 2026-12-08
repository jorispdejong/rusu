# Setting up the project

This repository is a fresh copy of Rusu, and no project lives in it yet. This manual sets one up. It is followed once, and its result is a written [PROJECT.md](../../conventions/PROJECT.md).

Everything here is asked of the user directly, because no plan exists yet to hold a question.

## 1. Learn the project

Ask the user what the project is, who it is for, and what it is built with. Ask for the base branch, the branches an agent never commits to, the remote, and who opens a task branch.

## 2. Write `PROJECT.md`

Replace the whole of [PROJECT.md](../../conventions/PROJECT.md) with these sections. Every other manual points there for the values of the project.

```md
# <Project name>

What the project is and who it is for, in a few sentences.

## Branches

- **Base branch:** the branch a task branch starts from and merges back into.
- **Protected branches:** the branches an agent never commits to or pushes.
- **Remote:** the remote every commit is pushed to, or none.
- **Who opens a task branch:** the user, or an agent the user asks to.

## Tools

The package manager and the runner for each language of the project.

## Checks

| Area | Run from | Command |
| ---- | -------- | ------- |

An agent runs the check for the area it touched while working, and every check before closing out.

## Rules at commit time

The formatters and checks that run on every commit are the `[[staged]]` rules in `_rusu/project.toml`.

## Boundary

Any folder the project deliberately keeps outside the code its plans own, such as generated or vendored code.
```

The plan tooling in `_rusu/engine/scripts/` is Python and runs with `uv`. Its check is `uv run pytest` from `_rusu/engine/scripts/`, and it stays in the Checks table.

## 3. Install the git hooks

Run `uv run install_hook` from `_rusu/engine/scripts/`. [plans/git/WORKFLOW.md](plans/git/WORKFLOW.md) lists the rest of what a clone needs.

## 4. Add the rules at commit time

Add the project's formatters and checks to `_rusu/project.toml`, as [plans/SYNC.md](plans/SYNC.md) describes.

## 5. Write the root plan

Write the project's problem into the What & why of [_rusu/plans/README.md](../../plans/README.md), following [plans/INSTRUCTIONS.md](plans/INSTRUCTIONS.md). Leave the Approach as `TBD` unless the user gives one.

## 6. Commit

Commit what this setup wrote, by named path.
