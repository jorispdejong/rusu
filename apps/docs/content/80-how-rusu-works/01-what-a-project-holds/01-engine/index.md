# The engine

The engine is the part of Rusu that comes the same to every project. This page shows what it holds and how a project builds on it.

## What the engine holds

The engine has four parts.

- **The front door**, `AGENTS.md`, stands at the root of the project. Every agent enters by it.
- **The manuals** stand inside `_rusu/`. They say how to work: recursive planning, self-maintenance, writing an instruction, writing `PROJECT.md`, a new convention and upgrading.
- **The `rusu` commands** stand outside the project. They do the mechanical work that a manual names.
- **The hooks** each run a command at a set moment, without an agent deciding to. Two stand at the root of the project and run at the start of a session and at every request. Two more run at a commit.

## The same in every project

Every project holds the same engine. A project adds its own instructions on top, and those differ from project to project. When a new version of the engine comes out, a project takes it in, and the instructions it wrote itself stay as they are.

A project may also rewrite its copy of the engine. Taking in a new version then keeps what the project changed on purpose.

## In depth

- [The manuals](/how-rusu-works/what-a-project-holds/engine/manuals): how the manuals lead from one to the next, each opened when it is needed.
- [The hooks](/how-rusu-works/what-a-project-holds/engine/hooks): what runs at a set moment, without an agent deciding to.
- [The commands](/how-rusu-works/what-a-project-holds/engine/commands): the mechanical work a manual names.
