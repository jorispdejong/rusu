# Project instructions

The engine of Rusu is the same in every project. So it names no branch, no command and no tool of one project. A project states its own rules in `_rusu/PROJECT.md`, the project manual. This page shows what every session reads, what the project manual holds, and where every other fact of a project lives.

## What every session reads

`AGENTS.md` at the root of the repository sends every session to two manuals, in this order. `PROJECT.md` comes first. It is the manual of this one project: what the project is, and how to work in it.

`INSTRUCTIONS.md` comes next. It is the manual of the plans, and it says how recursive planning works: the plan tree, plans bound to code, drift, the git rules, and how a session starts and ends. It is the same in every project.

## What `PROJECT.md` holds

Every agent reads every line of `PROJECT.md`, whatever its work. So it holds only what the project as a whole holds to. It opens with one sentence that says what the project is, and a link to the root plan.

Most of it is free. Each rule of the project is a section of its own, under a heading the project chooses. Two sections are fixed, because the engine names them. Checks holds the check of each area. Conventions holds one line per convention, and each line names the moment to read one file in `conventions/`. An agent opens a file only when the moment of its line has come.

## Where a fact lives

A fact about a project has one home, and who needs the fact decides which. A fact every session needs is stated in full in `PROJECT.md`. A fact one kind of work needs is a convention, behind a line in `PROJECT.md`. A fact about one part of the project is in the plan of that part. A fact a script reads is in `project.toml` or `boundary.json`. A fact that holds in every project is in the engine. How a convention is found, written and retired is the next page, [Conventions](/inside/project-instructions/conventions).
