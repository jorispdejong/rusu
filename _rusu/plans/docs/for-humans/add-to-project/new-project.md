# New project

## What & why

A new project is empty, and nobody has written down what it is going to be. Only the user knows. An agent that is never told to ask works without that knowledge. The conversation that brings it out is long, so a session can end in the middle of it. This plan holds the page at `/for-humans/add-to-project/new-project`, from `content/80-for-humans/07-add-to-project/01-new-project.md`. What the command places is held by [first-install.md](../../../install/first-install.md), and the setup by [project-setup.md](../../../engine/project-instructions/project-setup.md). A project that already holds code is held by [existing-project.md](existing-project.md).

## Approach

The user asks their agent to add Rusu, and the agent does the rest. The page starts from the message the user types in the chat with their agent. The agent first places every file, including the blank files of the project. Then it sets the project up with the user, led by a prompt. The message, the placing and the setup have one figure each. In a last figure the setup ends and the project is ready to work in.

Every figure shows the chat with the agent `a7f2` beside what the agent touches. How the chat looks and scrolls, and how the agent moves from it, is held by [agent-chat.md](agent-chat.md). The figures share one list of earlier messages. Everything is placed and the figures after it also share one list of project files. So each figure after Everything is placed starts from the files that the one before it left.

### One message

The user types the prompt of the website, "Read docs.rusu.app/for-agents and add Rusu to my project". The chat then says "Reading the docs", "Installing Rusu", "Checking your machine" and "Starting in a new folder", one per step. `a7f2` walks from the chat to each thing it works on.

- **The docs** are a place outside the machine, named `docs.rusu.app/for-agents`. Light reads the pages in it. They are "install the command", "new project" and "existing project".
- **The command** is the block `rusu`, which is added in the place "your machine" and flashes.
- **The tools of the user** are `git`, `curl` and `tar`, and each gets a check.
- **The project** is the folder `my-project`, added inside the machine with the chip `rusu init`. The chip flashes when `a7f2` comes to it.

At rest `a7f2` goes back to the chat and walks its route again and again.

The prose says that the agent makes a folder for the project, or takes the one the user names. It also says that `rusu init` creates the git repository when there is none. The figure draws only the case of a new folder.

### Everything is placed

The figure shows only the chat and the project `my-project`, and gives no version of the engine. The chat goes on from the one message, and the entries of the first figure scroll up when `a7f2` runs `rusu init`.

The project of this figure starts with a `CLAUDE.md` of the user, although the first figure starts in a new folder. That file lets the figure show how a file is settled. `a7f2` runs `rusu init` from the chat. The folder `_rusu/` appears, and the files of Rusu travel from the chip to their places. `AGENTS.md`, `.claude/settings.json` and `.git/hooks/post-commit` go outside `_rusu/`, and `docs/`, `prompts/` and `.gitignore` go inside it. `CLAUDE.md` is left alone. A dotted coral outline `.init/` comes up in `_rusu/` with `rusu/CLAUDE.md` and `project/CLAUDE.md`, and `a7f2` reads them.

`a7f2` asks in the chat "You already have a CLAUDE.md. Can I add one line to it?", and the user answers "Yes, go ahead". `a7f2` goes to `CLAUDE.md`, which gets a check, and `rusu/CLAUDE.md` is struck.

`a7f2` runs `rusu init` again, and the command goes on from there. The outline "templates" takes the place of the outline `.init/`. It holds `PROJECT.md`, `plans/README.md`, `plans/MEMORY.md` and the runbook `docs/SET_UP_THIS_PROJECT.md`. The runbook has a row of its own because its name is long. The record `rusu.toml` appears in `_rusu/`. Beside it stands a row `.init/`, because that folder stays in the project and holds the setup. The chat says "Every file is in place", and `a7f2` reads the templates. At rest it goes back to the chat and walks its route again and again.

The prose adds that an empty folder has nothing to settle, so there one run places the templates too. The prose names the templates. It also says that the record is written last, so an install that stopped halfway is seen and completed. The figure leaves out the empty folder and the install that stopped halfway. For the files outside `_rusu/` the prose links to the section Every file of the page in [overview.md](overview.md).

### The setup

The chat goes on from the moment every file is in place. Beside it stands `my-project` with every file the figure before it placed, and the templates are still blank. The chat says "Reading" with `set-up-project.md` in its pill. The prompt travels out of `.init/` to a row of its own under the templates, and `a7f2` walks to it and reads it.

Then the setup takes the place of the project in the panel. `a7f2` carries the prompt to the top of the panel, where the name `my-project` stood. The name, the files and the prompt fade out, and the panel keeps the title "Set up project".

The panel starts empty and fills up from the chat. A bullet point is added each time an answer is written down. It names the file and what happened to it, such as `PROJECT.md` "updated". Under that stands the text that went into the file. `a7f2` walks to each point as it is added.

- The chat says "Reading what the setup needs". `a7f2` asks "What is this project?", and the user answers "A shop for handmade ceramics". The first point says `PROJECT.md` is updated with that sentence.
- The chat shows the options as a bubble titled "Optional", which asks "What do you know already?". It lists "The stack", "The project's way of working", "Your way of working" and "The first plan". The user picks the stack and the first plan.
- `a7f2` asks "What is the stack?", and the user answers "Next.js and Supabase". A second point says `PROJECT.md` is updated with it.
- `a7f2` asks "What gets built first?", and the user answers "The page of one product". A third point says `plans/product-page.md` is added.

The figure stops before `rusu init --finish`. At rest `a7f2` stays by the last point.

The prose tells the same setup in a few sentences, and adds these points.

- The user sees how the agent would write the project down before it goes into a file.
- What is true for the user alone goes into their `USER.md`.
- What the user skips is no loss, because Rusu keeps the files up to date later.
- `_rusu/.init/` exists until the setup is done, and tracks which parts are written down or skipped.
- A line in `AGENTS.md` sends every new session to that folder, so a setup that stops halfway goes on from there.

The figure leaves out the line in `AGENTS.md` and the setup that stops halfway.

### Ready to work

The figure starts from the end of the one before it, with "Set up project" and its points. The chat says "Checking the whole setup". `a7f2` reads the points, and each gets a check.

`a7f2` runs `rusu init --finish`, and the panel is `my-project` again with all its files. The new plan and the `USER.md` of the user stand among them. The templates now stand under the outline "yours". The row `.init/` still stands in `_rusu/`, and `a7f2` walks to it. It turns into a dotted coral outline with its name struck, and then it is gone.

`a7f2` walks to the name of the project. The chat says "Committing the project" while the panel flashes. The chat then says "Your project is ready", and `a7f2` stays by the name.

The prose says that the agent checks the whole setup and then runs `rusu init --finish`. The command removes `_rusu/.init/` and the line in `AGENTS.md`, and refuses while a part has no answer. The agent commits the project last.

The prose also covers another user who clones the project. Their clone has no `USER.md`, because git ignores it. The `rusu` command tells their agent, which sets them up through `rusu init`. What the project needs on a new machine is in the runbook `_rusu/docs/SET_UP_THIS_PROJECT.md`, which the agents keep up to date.

## Steps

- [x] Draw the message and the placing of the files, and write their prose.
- [x] Draw the setup and its end, and write their prose.
- [x] The user reviews the page.

## Open threads

No open threads yet.
