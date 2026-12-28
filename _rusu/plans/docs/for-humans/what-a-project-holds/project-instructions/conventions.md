# Conventions

## What & why

The page The project instructions shows that `PROJECT.md` says when to read each convention. A reader does not yet know what a convention holds, or how a project comes to have one. This plan holds the page at `/for-humans/what-a-project-holds/project-instructions/conventions`, from `content/80-for-humans/01-what-a-project-holds/03-project-instructions/01-conventions.md`. The manuals it explains are `engine/docs/CREATE_NEW_CONVENTIONS.md` and `engine/docs/HOW_TO_WRITE_PROJECT_MD.md`. The design of conventions is held by [conventions.md](../../../../engine/project-instructions/conventions.md). What `PROJECT.md` holds is held by [overview.md](overview.md). The conventions a project can take are held by [library.md](../../library.md). How an agent reads only the rules its work needs is held by [how-to-work.md](../../using-it/how-to-work.md).

## Approach

The page has three figures, each under a heading of its own. The figures live in `src/visual/pages/for-humans/what-a-project-holds/project-instructions/conventions/`.

The figures show what the engine's plan of conventions and `CREATE_NEW_CONVENTIONS.md` state. They use the example of the first page, with the conventions `testing.md` and `issues.md` and the tool linear.app.

### One kind of work

The figure shows what a convention is, what it holds and who it is for.

- **The lines.** `PROJECT.md` stands as a sheet with its section Conventions. The section holds two link lines, "when testing a flow, read testing.md" and "when tracking work, read issues.md".
- **One file per kind of work.** An outline named conventions pops in with `testing.md`, a sheet with the rules "a flow gets an end-to-end test" and "tests run on a fresh database". A flow runs to it from its line.
- **A tool outside the project.** `issues.md` follows with "work is tracked in linear.app" and "an issue links its plan". A dashed place named outside holds linear.app as a dashed file. A flow runs to it from the first rule.
- **Its reader.** Agent `a7f2` stands by a coral note of the work it is about to do, "test the sign-in flow". The line of `testing.md` is ringed in coral, because its moment has come. The agent reads `testing.md`, and `issues.md` stays closed.

At rest agent after agent arrives with the same note and reads `testing.md`. In the wide composition `PROJECT.md` and the note stand left. The outline stands right of them, with the two sheets one above the other. The outside stands right of `issues.md`. In the tall composition the note, `PROJECT.md`, the outline and the outside stack in that order. One short flow joins `PROJECT.md` to the outline, and another joins `issues.md` to linear.app.

### None until it is needed

The figure shows how a project comes to have a convention, as the engine's plan of conventions holds under A part of the stack arrives.

- **A new project.** `PROJECT.md` stands with its section Conventions reading "none yet", and the outline of conventions is empty.
- **A template fits.** Agent `a7f2` is about to write the first test. The section flashes, because no line names testing. The agent looks in the library, a dashed place outside the project with three templates. The template `testing.md` gets a check. The agent asks the user, who answers yes on the pill of the kit. The agent writes `testing.md` into the outline, along a dashed flow from the library. The words "none yet" turn into the line of `testing.md`.
- **No template fits.** Agent `3c9e` is about to track work in linear.app. The note turns to that work, and the section flashes again. The agent looks in the library, where a note reads "none for linear.app". It asks the user whether to research one, and the user answers yes. The agent reads the docs of linear.app in a dashed place named online. It writes `issues.md` and its line, along a dashed flow from the docs.

The prose of the page says that a convention can add a step to the runbook of the project, as the engine's plan of conventions holds. It links to the runbook on the page of [overview.md](overview.md). The figure draws only how a convention enters. It leaves the runbook out, because only some conventions add a step to it.

At rest both agents stay by what they wrote. How an agent searches the library with its commands is drawn by [library.md](../../library.md). A no, and the removal of a convention, are drawn by Owned by the project. This figure names the template `testing.md`, like the file the project writes from it.

In the wide composition the note and `PROJECT.md` stand left. The library and the online place stand along the top, with the user between them. The outline runs along the bottom under both. So each flow runs straight down. In the tall composition the note and `PROJECT.md` stand on top. The library stands at the left, and the user and the online place at the right. The outline stands below them. There the library shows two of its templates, and the online place holds linear.app as a dashed file. So every name stays at a readable text size on a phone.

### Owned by the project

The figure shows that a convention a project took is the project's own text, and how one leaves the project.

- **Where it came from.** The project holds `testing.md` and `issues.md`, each with its line in `PROJECT.md`. A dashed flow runs to `testing.md` from the template `testing.md` in the library, a dashed place outside the project.
- **The project owns the text.** Agent `e41b` rewrites a rule of the project's `testing.md`, from "tests run on a fresh database" to "tests run on a seeded database". The template keeps its text.
- **A later template reaches no project.** The template changes to "tests run in a fresh container", and the project's `testing.md` stays as it is.
- **The work leaves.** The project stops tracking work in linear.app. In the outside, linear.app is struck.
- **A no.** `e41b` asks the user whether to remove `issues.md`. The pill of the kit shows no, and nothing changes.
- **A yes.** In a later session agent `9b05` asks again, and the pill shows yes. `issues.md` and its line in `PROJECT.md` are struck and faded.

At rest both agents stay by the user, and the pill shows yes. In the wide composition `PROJECT.md` stands top left, with the library under it. The outline of conventions stands in the middle, with `testing.md` above `issues.md`. The outside stands right of `issues.md`, and the user stands under it. A flow runs to each convention from its line. In the tall composition `PROJECT.md`, the library, the outline, the outside and the user stack in that order. There no flow runs from `PROJECT.md`, because the library stands between it and the outline.

## Steps

- [x] Write the page.
- [x] Build the figures One kind of work, None until it is needed and Owned by the project.
- [!] The user reviews the figures. Awaiting the action "Review the figures of the pages Conventions and The library on the docs", `ad230f11-d910-4dd6-9f01-ab1494405c8c`.

## Open threads

- Whether the figures follow what the library holds is asked in `q-d07b`. They draw the templates `testing.md`, `python.md` and `react.md`, and the library holds none of these. The figures of [library.md](../../library.md) draw templates the library does hold. None until it is needed says that no template fits linear.app, but the library holds `linear.md` and `issues.md`.
- Whether a template is drawn solid in the blue of the engine, as here, or dashed, as in [library.md](../../library.md), is asked in `q-9d95`.
