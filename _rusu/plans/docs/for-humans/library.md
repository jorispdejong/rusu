# The library

## What & why

A project needs conventions for the kinds of work it does, and writing each from nothing is slow. A reader who has seen only the inside of a project does not know that ready ones exist outside it. This plan holds the page at `/for-humans/library`, from `content/80-for-humans/05-library.md`. The manuals it explains are `engine/docs/CREATE_NEW_CONVENTIONS.md` and `engine/docs/HOW_TO_WRITE_PROJECT_MD.md`, with the plans of [library/](../../library/README.md). [conventions.md](what-a-project-holds/project-instructions/conventions.md) holds what a convention is, and how `PROJECT.md` sends an agent to one. [new-project.md](add-to-project/new-project.md) holds how an install places the prompts.

## Approach

The page tells one story, and each figure goes a step deeper into the library. The first shows what the library is. The second shows how a project takes a template from it. The third shows what the project holds once it took one.

The first two figures share one layout, so a part keeps its place between them.

- **The project** holds the example's `website/` and `payments/` on top and `_rusu/` below them.
- **The library** is a dashed place outside the project. Its templates are dashed chips inside a dotted outline labelled templates. Its prompts are dashed chips under them, inside a dotted outline labelled prompts.
- **On a wide screen** the project stands at the left and the library at the right. The command chip stands in the library, under the prompts.
- **On a phone** the project stands above the library, with the agent and the user between them. `index.toml` stands beside the name of the library. The command chip stands under it, above the templates, where the first figure has the note of the index.

### Outside every project

The figure shows one project, and builds the picture in this order.

1. The project, with `PROJECT.md` and an empty outline of conventions.
2. The library outside it.
3. The templates of the library, as a flat list.
4. `index.toml`, with the note "when each is taken and what each adds to".
5. The prompts, with the note "an install copies them into _rusu/prompts/".

The templates are a choice from `library/conventions/`. They are the best practices of TypeScript and of Python, typescript-react, typescript-nextjs, python-fastapi, supabase, playwright and langsmith. The prompts are a choice from `library/prompts/`. They are cleanup and present-to-me. At rest a band of light keeps sweeping over the templates.

### Taking a template

Agent `a7f2` is about to write Next.js in `website/`, and finds nothing about it in `PROJECT.md` or the conventions. It runs `rusu library list`, and only `index.toml` is read. typescript-nextjs fits. Light sweeps over `index.toml`, then over typescript-nextjs and the two templates it adds to, because the index names them. The agent asks the user, who answers yes. It runs `rusu library show`, and the three templates travel from the library into the conventions of the project. They land there as building blocks in cyan, with typescript-nextjs on top of typescript-react, and the best practices of TypeScript at the bottom. The agent then writes a line for each into `PROJECT.md`, shown as a flash with a mint check. At rest the agent stays by `PROJECT.md` and light sweeps over the conventions.

The command chips read `rusu library list` and `rusu library show`, without the name of a template, because the full command is wider than the phone composition.

### Owned by the project

The figure has a layout of its own. It follows `typescript-react.md`, one of the three templates that were taken. The project's copy stands as a sheet in `_rusu/conventions/`, and the template as a dashed sheet in the library. Both hold the same three rules. Agent `e41b` rewrites one rule of the copy to fit this project, shown with a write mark. Then a newer version of Rusu changes one rule of the template in the library. The note of the template turns from "the version taken" to "a newer version". The project's copy stays as it is, and the note "keeps no record of the template" appears beside the name of the project. At rest the agent stays by the copy, and light keeps sweeping over the rule it fitted. The rules illustrate the kind a template holds and do not quote it.

### The prose

The prose under each heading says in a few sentences what the figure shows, for an agent. It adds what a prompt is, and that a no from the user writes nothing.

## Steps

- [x] Build the three figures and their prose.

## Open threads

No open threads yet.
