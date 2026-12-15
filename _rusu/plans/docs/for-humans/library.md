# The library

## What & why

A project needs conventions for the kinds of work it does, and writing each from nothing is slow. The library lives outside all the other pages, because it belongs to no one project. This plan holds the page at `/for-humans/library`, from `content/80-for-humans/05-library.md`. The manual it explains is the Conventions section of the project manual a project starts with, with the plans of [library/](../../library/README.md). What a convention is, and how `PROJECT.md` sends an agent to one, is held by [conventions.md](what-a-project-holds/project-instructions/conventions.md). How an install places the prompts is held by [new-project.md](installation/install/new-project.md).

## Approach

The structure of this page is a first proposal of an agent, and the user has not reviewed it. The user settled only that the library gets a page of its own at the root of the section, because it lives outside all the other pages. Everything below that sentence is the proposal: the three headings, what each figure shows, its steps and its layout, and the prose.

The page tells one story in three figures, each a step deeper into the library. The first shows what the library is, the second how a project takes a template from it, and the third what the project holds once it took one. Its figures live in `src/visual/pages/for-humans/library/`. The first two share one layout, so a part keeps its place from one figure to the next. The project stands at the left with the example's `website/` and `payments/` on top and `_rusu/` below them, and the library stands at the right as a dashed place outside it. On a phone the project stands above the library, with the agent and the user between them. There `index.toml` stands beside the name of the library, and the command chip stands under it, above the templates, where the first figure has the note of the index. On a wide screen the command chip stands in the library under the prompts. The library is drawn in dashed ink because it lies outside the project. Its templates are dashed chips inside a dotted outline labelled templates, and its prompts are dashed chips inside a dotted outline labelled prompts, under the templates.

### Outside every project

The figure builds the picture. It shows the project with `PROJECT.md` and an empty outline of conventions, then the library outside it, then its templates as a flat list, then `index.toml` with the note "when each is taken and what each adds to", then the prompts with the note "an install copies them into _rusu/prompts/". The templates are a choice from `library/conventions/`: the best practices and unit tests of TypeScript and the best practices of Python, with typescript-react, python-fastapi, supabase, playwright and langsmith. The prompts are a choice from `library/prompts/`: cleanup and present-to-me. At rest a band of light sweeps over the templates again and again.

### Taking a template

Agent `a7f2` is about to write React in `website/`, and reads `PROJECT.md` and the conventions without finding it. It runs `rusu library list`, and only `index.toml` is read. typescript-react fits, and light sweeps over `index.toml` and then over typescript-react and the two templates it adds to, because the index names them. The agent asks the user, who answers yes. It runs `rusu library show`, and the three templates travel from the library into the conventions of the project, where they land as building blocks in cyan, typescript-react on top of the two it adds to. The agent then writes a line for each into `PROJECT.md`, a flash with a mint check. At rest the agent stays by `PROJECT.md` and light sweeps over the conventions.

The command chips read `rusu library list` and `rusu library show`, without the name of a template, because the full command is wider than the phone composition.

### Owned by the project

The figure has a layout of its own. `typescript-react.md` stands as a sheet in `_rusu/conventions/` of the project and as a dashed sheet in the library, with the same three rules. Agent `e41b` fits one rule of the project's copy to this project, and the rule is rewritten with a write mark. Then the template in the library changes one rule in a newer version of Rusu, and its note turns from "the version taken" to "a newer version". The project's copy stays as it is, and the note "keeps no record of the template" appears beside the name of the project. The rules are illustrations of the kind a template holds, and are not quoted from it.

### The prose

The prose under each heading says in a few sentences what the figure shows, for an agent. It adds what a prompt is, and that a no from the user writes nothing.

## Steps

- [x] Write the skeleton page.
- [x] Build the three figures and their prose, as a first proposal.
- [ ] The user reviews the structure and the figures of the page.

## Open threads

- Whether the first figure shows more than one project, to show that the library belongs to none of them.
- How the page divides its subject with the page Conventions. Both show an agent taking a template, and both have a figure named Owned by the project in which the project's text and the template come apart.
- The tall composition of the first two figures is 956 units tall, more than the usual 550 to 770. The project, the row of the agent and the user, the eight templates and the prompts leave no room to go lower in this layout.
