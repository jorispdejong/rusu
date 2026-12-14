# How Rusu works

Every agent starts a session knowing nothing about the project. Rusu adds one folder, `_rusu/`, that tells each agent what the project is and how to work in it, and keeps that true while the project grows.

## A project that grows

A project starts empty. Rusu adds `_rusu/`, with `AGENTS.md` at the root of the project as its door. Agents come in one after another, read the folder, and add parts to the project. Each part gets a plan, the instructions gain blocks, and self-maintenance keeps the instructions true.

## In depth

- [What a project holds](/how-rusu-works/what-a-project-holds): the components, the engine, the plan folders, the project instructions and the user instructions.
- [Using it](/how-rusu-works/using-it): what an agent reads, where to start, where to work and how to work.
- [Maintaining it](/how-rusu-works/maintaining-it): what an agent writes, and how it stays true.
- [A session](/how-rusu-works/a-session): one agent using and maintaining the project in one run, from start to end.
- [The library](/how-rusu-works/library): conventions a project can take.
- [Installation](/how-rusu-works/installation): how Rusu comes into a project, and how a newer version does.
