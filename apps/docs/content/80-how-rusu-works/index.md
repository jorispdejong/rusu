# How Rusu works

Agents do most of the work in a software project. Every agent starts its session knowing nothing about the project. Rusu gives each agent what it needs to know, and keeps it true while the project grows. This page shows the whole picture, one level deep.

## A project that grows

A project starts empty. Rusu adds one folder to it, `_rusu/`. A file at the root of the project, `AGENTS.md`, is the door to that folder. A coding agent reads `AGENTS.md` when it starts, so every agent finds its way in.

The folder holds two kinds of thing. The instructions say how work is done in this project. The plans say what each part of the project is, and why. All of them stand in the folder from the start, and the empty ones wait to be filled.

- **The engine** is the manuals of Rusu. It is the same in every project.
- **The project instructions** stand on top of the engine and say how this project wants its work done. `PROJECT.md` is read in every session. A convention covers one kind of work, and a new project has none yet.
- **The user instructions** stand on top of those. The engine leaves them open for now.
- **The plans** stand as a tree. A new project has only the root plan.

Then agents come in, one after another. Each arrives knowing nothing, enters through `AGENTS.md` and reads the folder. Then it does its work. Each part it adds to the project gets a plan in the tree. When a kind of work needs rules of its own, a convention joins the project instructions.

A convention can reach outside the project. A design convention requires paper.design, so the project now works with a tool outside it. An issues convention brings in linear.app the same way.

Nobody else keeps the folder. Self-maintenance is the manual of the engine that keeps it true. While an agent works, it hands the upkeep of `_rusu/` to a subagent, which follows that manual. So the folder grows with the project and stays true.
