# How Rusu works

Agents do most of the work in a software project. Every agent starts its session knowing nothing about the project. Rusu gives each agent what it needs to know, and keeps it true while the project grows. This page shows the whole picture, one level deep.

## A project that grows

A project starts empty. Rusu adds one folder to it, `_rusu/`. A file at the root of the project, `AGENTS.md`, is the door to that folder. A coding agent reads `AGENTS.md` when it starts, so every agent finds its way in.

The folder holds two kinds of thing. The instructions say how work is done in this project. The plans say what each part of the project is, and why. All of them stand in the folder from the start, and the empty ones wait to be filled.

The instructions stand as building blocks, one on top of the other. A dotted line around each group says whose blocks they are.

- **Rusu** is the block at the bottom: the manuals of the engine. It is the same in every project.
- **The project** stands on top of it. `PROJECT.md` is its first block, and it is read in every session. A convention is a block that covers one kind of work, and a new project has none yet.
- **The user** stands on top of those. A new project has no blocks of the user yet.
- **The plan folders** stand beside the instructions as a tree. A new project has only the root plan.

Then agents come in, one after another. Each arrives knowing nothing, enters through `AGENTS.md` and reads the folder. Then it does its work. Each part it adds to the project gets a plan in the tree, and the tree nests the way the project does: sign-in sits inside the website, and refunds inside payments. When a kind of work needs rules of its own, a convention joins the blocks of the project.

An instruction can reach outside the project. `design.md` joins the blocks of the user and requires paper.design, so the project now works with a tool outside it. An issues convention brings in linear.app the same way.

Nobody else keeps the instructions. Self-maintenance is the manual of the engine that keeps them true. While an agent works, it hands their upkeep to a subagent, which follows that manual. It reaches everything in `_rusu/` except the plan folders, which the manual of the plan folders covers. So the instructions grow with the project and stay true.
