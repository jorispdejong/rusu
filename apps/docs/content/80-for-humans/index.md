# Overview

Every agent starts a session knowing nothing about the project. Rusu adds one folder, `_rusu/`, that tells each agent what the project is and how to work in it, and keeps that true while the project grows.

## A project that grows

A project starts empty. Rusu adds `_rusu/`, with `AGENTS.md` at the root of the project as its door. Agents come in one after another, read the folder, and add parts to the project. Each part gets a plan, the instructions gain blocks, and self-maintenance keeps the instructions true.

## In depth

- [What a project holds](/for-humans/what-a-project-holds): the components, the engine, the plan folders, the project instructions and the user instructions.
- [Using it](/for-humans/using-it): what an agent reads, where to start, where to work and how to work.
- [Maintaining it](/for-humans/maintaining-it): what an agent writes, and how it stays true.
- [A session](/for-humans/a-session): one agent using and maintaining the project in one run, from start to end.
- [The library](/for-humans/library): conventions a project can take.
- [Installation](/for-humans/installation): the `rusu` command, installed once on a machine.
- [Add to project](/for-humans/add-to-project): what Rusu adds to a project, how it gets there, and how a newer version of the engine comes in.
