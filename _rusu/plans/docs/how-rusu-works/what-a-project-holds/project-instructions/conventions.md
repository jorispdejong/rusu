# Conventions

## What & why

The page The project instructions shows that `PROJECT.md` says when to read each convention. A reader does not yet know what a convention holds, or how a project comes to have one. This plan holds the page at `/for-humans/what-a-project-holds/project-instructions/conventions`, from `content/80-for-humans/01-what-a-project-holds/03-project-instructions/01-conventions.md`. The manuals it explains are `engine/docs/CREATE_NEW_CONVENTIONS.md` and `engine/docs/HOW_TO_WRITE_PROJECT_MD.md`, with the design of conventions held by [conventions.md](../../../../engine/project-instructions/conventions.md). What `PROJECT.md` holds is held by [overview.md](overview.md), the conventions a project can take by [library.md](../../library.md), and how an agent reads only the rules its work needs by [how-to-work.md](../../using-it/how-to-work.md).

## Approach

The page has three figures, each under a heading of its own. Its figures live in `src/visual/pages/how-rusu-works/what-a-project-holds/project-instructions/conventions/`. A tool outside the project that a convention requires is told on this page, as the [README](../../README.md) of the section holds, and the first figure draws one.

The figures are a first proposal, drawn from what the engine's plan of conventions and `CREATE_NEW_CONVENTIONS.md` state. They use the conventions of the first page, `testing.md` and `issues.md`, and the tool of the first page, linear.app.

### One kind of work

The figure shows what a convention is, what it holds and who it is for.

- **The lines.** `PROJECT.md` stands as a sheet with its section Conventions and two link lines: "when testing a flow, read testing.md" and "when tracking work, read issues.md".
- **One file per kind of work.** An outline named conventions pops in with `testing.md`, a sheet with two rules: "a flow gets an end-to-end test" and "tests run on a fresh database". A flow runs to it from its line.
- **A tool outside the project.** `issues.md` follows with "work is tracked in linear.app" and "an issue links its plan". A dashed place, outside, holds linear.app as a dashed file, and a flow runs to it from the first rule.
- **Its reader.** Agent `a7f2` stands by a coral note, about to, that reads "test the sign-in flow". The line of `testing.md` is ringed in coral, because its moment has come. The agent reads `testing.md`, and `issues.md` stays closed.

At rest agent after agent arrives with the same note, and reads `testing.md`. In the wide composition `PROJECT.md` and the note stand left, the outline right of them with the two sheets one above the other, and the outside right of `issues.md`. In the tall composition they stack in that order, and one short flow joins `PROJECT.md` to the outline.

### None until it is needed

The figure shows how a project comes to have a convention, as the engine's plan of conventions holds under A part of the stack arrives.

- **A new project.** `PROJECT.md` stands with its section Conventions reading "none yet", and the outline of conventions is empty.
- **A template fits.** Agent `a7f2` is about to write the first test, and the section flashes, because no line names testing. It looks in the library, a dashed place outside the project with three templates, and the template `testing.md` gets a check. It asks the user, who answers yes on the pill of the kit. It writes `testing.md` into the outline, along a dashed flow from the library, and "none yet" turns into the line of `testing.md`.
- **No template fits.** Agent `3c9e` is about to track work in linear.app. The note turns to that work, and the section flashes again. It looks in the library, and a note there reads "none for linear.app". It asks the user whether to research one, and the answer is yes. It reads the docs of linear.app in a dashed place, online, and writes `issues.md` with its line, along a dashed flow from the docs.

At rest both agents stay by what they wrote. The figure leaves out the command that lists the library and the manual `CREATE_NEW_CONVENTIONS.md`. A no, and a convention that is removed, are drawn by the third figure. The library template carries the same name as the file the project writes from it.

In the wide composition the note and `PROJECT.md` stand left, the library and the online place stand along the top, the user stands between them, and the outline runs along the bottom under both, so each flow runs straight down. In the tall composition the note and `PROJECT.md` stand on top, the library at the left with the user and the online place at the right, and the outline below them. The library there holds two of its templates, and the online place holds linear.app as a dashed file, so every name keeps the size of text on a phone.

### Owned by the project

The figure shows that a convention a project took is the project's own text, and how one leaves the project. It carries what the page has to say on both, as the [README](../../README.md) of the section holds for every page.

- **Where it came from.** The project holds `testing.md` and `issues.md`, each with its line in `PROJECT.md`. A dashed flow runs to `testing.md` from the template `testing.md` in the library, a dashed place outside the project.
- **The project owns the text.** Agent `e41b` rewrites a rule of the project's `testing.md`, from "tests run on a fresh database" to "tests run on a seeded database". The template keeps its text.
- **A later template reaches no project.** The template changes to "tests run in a fresh container", and the project's `testing.md` stays as it is.
- **The work leaves.** The project stops tracking work in linear.app, and linear.app is struck in the outside.
- **A no.** `e41b` asks the user whether to remove `issues.md`. The pill of the kit shows no, and nothing changes.
- **A yes.** In a later session agent `9b05` asks again, and the pill shows yes. `issues.md` and its line in `PROJECT.md` are struck and faded.

In the wide composition `PROJECT.md` stands top left with the library under it, the outline of conventions in the middle with `testing.md` above `issues.md`, and the outside right of `issues.md`. In the tall composition `PROJECT.md`, the library, the outline and the user stack in that order.

## Steps

- [x] Write the page.
- [x] Build the figures One kind of work, None until it is needed and Owned by the project.
- [ ] The user reviews the figures.

## Open threads

- Whether these figures are the ones the user wants on the page.
- How the library names a template, which [library.md](../../library.md) settles. The figure names the template `testing.md`, like the file the project writes from it.
