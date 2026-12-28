# The library

## What & why

A project needs conventions for the kinds of work it does, and writing each from nothing is slow. The library lives outside all the other pages, because it belongs to no one project. This plan holds the page at `/for-humans/library`, from `content/80-for-humans/05-library.md`. The manuals it explains are `engine/docs/CREATE_NEW_CONVENTIONS.md` and `engine/docs/HOW_TO_WRITE_PROJECT_MD.md`, with the plans of [library/](../../library/README.md). [conventions.md](what-a-project-holds/project-instructions/conventions.md) holds what a convention is, and how `PROJECT.md` sends an agent to one. [new-project.md](add-to-project/new-project.md) holds how an install places the prompts.

## Approach

The page tells one story, and each figure goes a step deeper into the library. The first shows what the library is. The second shows how a project takes a template from it. The third shows what the project holds once it took one.

The first two figures share one layout, so a part keeps its place from one figure to the next.

- **The project** holds the example's `website/` and `payments/` on top and `_rusu/` below them.
- **The library** is a dashed place outside the project. Its templates are dashed chips inside a dotted outline labelled templates. Its prompts are dashed chips under them, inside a dotted outline labelled prompts.
- **On a wide screen** the project stands at the left and the library at the right. The command chip stands in the library, under the prompts.
- **On a phone** the project stands above the library, with the agent and the user between them. `index.toml` stands beside the name of the library. The command chip stands under it, above the templates, where the first figure has the note of the index.

### Outside every project

The figure builds the picture in this order.

1. The project, with `PROJECT.md` and an empty outline of conventions.
2. The library outside it.
3. The templates of the library, as a flat list.
4. `index.toml`, with the note "when each is taken and what each adds to".
5. The prompts, with the note "an install copies them into _rusu/prompts/".

The templates are a choice from `library/conventions/`: the best practices of TypeScript and of Python, with typescript-react, typescript-nextjs, python-fastapi, supabase, playwright and langsmith. The prompts are a choice from `library/prompts/`: cleanup and present-to-me. At rest a band of light keeps sweeping over the templates.

### Taking a template

Agent `a7f2` is about to write Next.js in `website/`, and finds nothing about it in `PROJECT.md` or the conventions. It runs `rusu library list`, and only `index.toml` is read. typescript-nextjs fits. Light sweeps over `index.toml`, then over typescript-nextjs and the two templates it adds to, because the index names them. The agent asks the user, who answers yes. It runs `rusu library show`, and the three templates travel from the library into the conventions of the project. They land there as building blocks in cyan, with typescript-nextjs on top of typescript-react, and the best practices of TypeScript at the bottom. The agent then writes a line for each into `PROJECT.md`, shown as a flash with a mint check. At rest the agent stays by `PROJECT.md` and light sweeps over the conventions.

The command chips read `rusu library list` and `rusu library show`, without the name of a template, because the full command is wider than the phone composition.

### Owned by the project

The figure has a layout of its own. `typescript-react.md`, one of the three that were taken, stands as a sheet in `_rusu/conventions/` of the project and as a dashed sheet in the library, with the same three rules. Agent `e41b` fits one rule of the project's copy to this project, and the rule is rewritten with a write mark. Then a newer version of Rusu changes one rule of the template in the library. The note of the template turns from "the version taken" to "a newer version". The project's copy stays as it is, and the note "keeps no record of the template" appears beside the name of the project. At rest the agent stays by the copy, and light keeps sweeping over the rule it fitted. The rules illustrate the kind a template holds and do not quote it.

### The prose

The prose under each heading says in a few sentences what the figure shows, for an agent. It adds what a prompt is, and that a no from the user writes nothing.

## Steps

- [x] Build the three figures and their prose, as a first proposal.
- [!] The user reviews the structure and the figures of the page. Awaiting the action "Review the figures of the pages Conventions and The library on the docs", `ad230f11-d910-4dd6-9f01-ab1494405c8c`.

## Open threads

- The Approach is a proposal until the user reviews it. That goes for the headings, the prose, and the content, steps and layout of each figure. Only the place of the page, at the root of the section, is settled.
- Whether the first figure shows more than one project, to show that the library belongs to none of them. The action of the review asks it.
- How the page divides its subject with the page Conventions. Both show an agent taking a template, and both have a figure named Owned by the project in which the project's text and the template come apart. The action of the review asks it.
- The tall composition of the first two figures is 956 units tall, more than the usual 550 to 770. The project, the row of the agent and the user, the eight templates and the prompts leave no room to go lower in this layout.
