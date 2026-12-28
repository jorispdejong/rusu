# The engine

The engine is the part of Rusu that comes the same to every project. This page shows what it holds and how a project builds on it.

## What the engine holds

The engine has four parts.

- **The front door**, `AGENTS.md`, stands at the root of the project. Every agent enters by it.
- **The manuals** stand inside `_rusu/`. They say how to work: recursive planning, self-maintenance, communication with the user, writing an instruction, writing `PROJECT.md`, a new convention, upgrading and setting up a user.
- **The `rusu` commands** stand outside the project. They do the mechanical work that a manual names.
- **The git hook** runs after every commit, without an agent deciding to. It checks the plans against the code.

## The same in every project

Every project holds the same engine. A project adds its own instructions on top, and those differ from project to project. A project may also edit its copy of the engine. When a new version of the engine comes out, a project takes it in. The instructions it wrote itself stay as they are, and so does what it edited on purpose.

## In depth

- [The manuals](/for-humans/what-a-project-holds/engine/manuals): how the manuals lead from one to the next, each opened when it is needed.
- [The git hook](/for-humans/what-a-project-holds/engine/hooks): what runs after every commit, without an agent deciding to.
- [The commands](/for-humans/what-a-project-holds/engine/commands): the mechanical work a manual names.
