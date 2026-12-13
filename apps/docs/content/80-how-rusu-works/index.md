# How Rusu works

Every agent starts a session knowing nothing about the project. Rusu adds one folder, `_rusu/`, that tells each agent what the project is and how to work in it, and keeps that true while the project grows.

## A project that grows

A project starts empty. Rusu adds `_rusu/`, with `AGENTS.md` at the root of the project as its door. Agents come in one after another, read the folder, and add parts to the project. Each part gets a plan, the instructions gain blocks, and self-maintenance keeps the instructions true.

## In depth

- [Plan folders](/how-rusu-works/plan-folders): what each part of the project is, and why.
- [The instructions](/how-rusu-works/instructions): how work is done in the project.
- [The outside](/how-rusu-works/outside): tools outside the project that an instruction brings in.
- [Self-maintenance](/how-rusu-works/self-maintenance): how the instructions stay true.
