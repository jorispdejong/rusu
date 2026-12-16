# The project instructions

The engine is the same in every project, so it holds no rule of one project. The project instructions say how this project wants its work done. They are committed, so they hold for every user of the project.

## What `PROJECT.md` holds

`PROJECT.md` is read at the start of every session. It opens with one sentence that says what the project is, a link to the root plan, and a link to the runbook `_rusu/docs/SET_UP_THIS_PROJECT.md`.

- **The runbook** takes a user from a fresh clone to a project they can work on, step by step. It is the project's own, so an upgrade of Rusu leaves it as it is. An agent that changes what a fresh clone needs updates it too.
- **Sections of the project's own** follow, such as how it uses git. The project chooses their names, their content and their order.
- **Checks** holds how the project checks its work.
- **Conventions** holds one line per convention. Each line names the moment to read one file in `_rusu/conventions/`.

The engine names Checks and Conventions, because its manuals send an agent to the checks and the conventions of the project. A project with none says so in the section.

## Every agent reads every line

Every agent reads all of `PROJECT.md`, whatever its work. So `PROJECT.md` holds only what the whole project holds to, such as a rule any agent can break.

- **A rule for one kind of work** goes into a convention, which only an agent doing that work reads.
- **A fact about one part of the project** goes into the plan of that part, which only an agent working on that part reads.

## In depth

- [Conventions](/for-humans/what-a-project-holds/project-instructions/conventions): the rules of one kind of work, read only by an agent that does that work.
