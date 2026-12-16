# New project

## What & why

A new project holds no code, no plans and no instructions, and nobody has written down what it is going to be. Only the user knows, and an agent that is never told to ask works without it. The conversation that brings it out is long, so a session can end in the middle of it. This plan holds the page at `/for-humans/add-to-project/new-project`, from `content/80-for-humans/07-add-to-project/01-new-project.md`.

## Approach

The user asks their agent to add Rusu, and the agent does the rest. The user said the page must "start from a user typing something in their agent's chat". It goes on in two moments, as the user shaped them. The first is to place everything, with the blank files of the project. In the second "the agent sets it up with you", led by a prompt. The page has one figure for the message, one for each moment, and a last one in which the setup ends and the project is ready to work in.

What the command places is held by [first-install.md](../../../install/first-install.md), and the setup by [project-setup.md](../../../engine/project-instructions/project-setup.md).

### The chat

Every figure has the chat with the agent at the left, as a place named "chat with your agent". Of the first two the user said "In both figures, it must be clear that an agent is handling it all." So what the agent does shows in the chat, and the agent `a7f2` walks from the chat to what it touches. The chat scrolls as entries come, so the newest stays in view, and the messages of the figures before stand above it, sent and checked, faded at the top. The chat holds four kinds of entry, one at a time per step. A message of the user is a dark bubble at the right that types itself, with the user beside it. A message of the agent is a coral bubble at the left. A line of work has a coral mark that pings while its step runs and turns to a check after. A command the agent runs, or a prompt it reads, is a line of work too. A verb such as "Running" or "Reading" stands before its name in a coral pill. A choice the agent offers is a coral bubble with a title, a question and an open circle per option. Once the user picks, the user stands beside it, the picked options get a check and the rest fade. The user asked to "make the `rusu init` look more like it's a command the agent runs rather than the user", because that "makes it clear that the user needs to do almost nothing".

### One message

The user types "Read docs.rusu.app/for-agents and add it to my project". The chat then says "Reading the docs", "Installing Rusu", "Checking your machine" and "Starting in a new folder", one per step. `a7f2` walks from the chat to the docs, a place outside the machine named `docs.rusu.app/for-agents`, and light reads its three pages: install Rusu, check the machine and a new project. It walks to the place "your machine", where the block `rusu` is added and flashes. It walks to the tools of the user, `git`, `curl` and `tar`, and each gets a check. Then the folder `my-project` is added inside the machine with the chip `rusu init`, which flashes when `a7f2` comes to it. At the end `a7f2` goes back to the chat.

The prose says the agent makes a folder for the project or takes the one the user names, and that `rusu init` creates the git repository when there is none. The figure draws the new folder alone.

### Everything is placed

The user said to "Keep the version out of the figure "Everything is placed", because it just clutters the whole visualization." So the figure shows no source, no version and no history. It shows the chat at the left and the project `my-project` at the right.

The chat goes on from the one message. The user asked to show the earlier messages "as like it's scrolled down". The first figure's message and its lines of work come up sent and checked, and scroll up when `a7f2` runs `rusu init`.

The project already holds a `CLAUDE.md`, so the figure draws a file that needs settling. `a7f2` runs `rusu init` from the chat. The folder `_rusu/` appears, and the files of Rusu travel from the chip to their places: `AGENTS.md`, `.claude/settings.json` and `.git/hooks/post-commit` outside `_rusu/`, and `docs/`, `prompts/` and `.gitignore` inside it. `CLAUDE.md` is left alone. A dotted coral outline `.init/` comes up in `_rusu/` with `rusu/CLAUDE.md` and `project/CLAUDE.md`, and `a7f2` reads them. It asks in the chat "You already have a CLAUDE.md. Can I add one line to it?", and the user answers "Yes, go ahead". `a7f2` goes to `CLAUDE.md`, which gets a check, and `rusu/CLAUDE.md` is struck. `a7f2` runs `rusu init` again, and the command goes on from there. The outline `.init/` is gone, and in its place the outline "templates" holds `PROJECT.md`, `plans/README.md`, `plans/MEMORY.md` and the runbook `docs/SET_UP_THIS_PROJECT.md`, which has a row of its own because its name is long. The record `rusu.toml` appears in `_rusu/`, and beside it a row `.init/`, the folder that stays and holds the setup. The chat says "Every file is in place", and `a7f2` stands beside it.

The prose names the templates, and says that the record is written last so that an install which stopped halfway is seen and completed. The figure leaves that out. It links to the section Every file of [overview.md](overview.md) for the files outside `_rusu/`.

### The setup

The user asked that the figure "again starts from the previous chat, scrolls up the messages and adds the new message of "reading set-up-project.md"". So the chat goes on from the moment every file is in place, below the messages of both figures before. At the right stands `my-project` with every file the figure before placed, and the templates still blank. The chat says "Reading" with `set-up-project.md` in its pill. The prompt travels out of `.init/` to a row of its own under the templates, and `a7f2` walks to it and reads it.

Then the setup takes the place of the project. The user asked that the agent "takes the small box set-up-project.md and moves it to the top, replaces it with a label called "Set up project" and then it fades out the rest of my-project". So `a7f2` carries the prompt to the top of the panel, where the name `my-project` stood. The name, the files and the prompt fade out, and the panel keeps the title "Set up project".

The panel then stays empty and fills up from the chat. The user asked to "keep the whole block of "Set up project" empty", and to add a bullet point each time an answer is written down. A point names the file with what happened to it, such as `PROJECT.md` "updated", and the text that went in under it. `a7f2` walks to each point as it is added. What the setup does is held by [project-setup.md](../../../engine/project-instructions/project-setup.md).

- The chat says "Reading what the setup needs". `a7f2` asks "What is this project?", and the user answers "A shop for handmade ceramics". The first point says `PROJECT.md` is updated with that sentence.
- The chat shows the options as a bubble titled "Optional", which asks "What do you know already?". It lists the stack, the project's way of working, your way of working and the first plan, each with an open circle. The user picks the stack and the first plan, which get a check, and the other two fade.
- `a7f2` asks "What is the stack?", and the user answers "Next.js and Supabase". A second point says `PROJECT.md` is updated with it.
- `a7f2` asks "What gets built first?", and the user answers "The page of one product". A third point says `plans/product-page.md` is added.

The figure stops before `rusu init --finish`, as the user asked. The prose says the same in a few sentences. It adds that `_rusu/.init/` exists until the setup is done and tracks which parts are written down or skipped, and that a line in `AGENTS.md` sends every new session to it. The figure leaves the line and the stop out.

### Ready to work

The user asked for "a new figure that starts from the end of the previous figure". The chat goes on below the messages of all the figures before, and "Set up project" stands with its three points. The chat says "Checking the whole setup", and `a7f2` reads the points, which each get a check. It runs `rusu init --finish`. The panel is `my-project` again, with all its files, the new plan and the `USER.md` of the user among them, and the templates under the outline "yours". The row `.init/` stands in `_rusu/`, is struck as a dotted coral outline, and is gone. `a7f2` walks to the name of the project, and the chat says "Committing the project" while the panel flashes. The chat then says "Your project is ready", and `a7f2` stays there.

The prose says that the agent checks the whole setup and then runs `rusu init --finish`, which removes `_rusu/.init/` and the line in `AGENTS.md`. It says the command refuses while a part has no answer, and that the agent then commits the project. It adds that another user who clones the project has no `USER.md`, because git ignores it, and that the `rusu` command tells their agent, which sets them up through `rusu init`. What the project needs on a new machine is in the runbook `_rusu/docs/SET_UP_THIS_PROJECT.md`, which the agents keep up to date.

All four figures take their earlier messages and the files of the project from shared lists, so a later figure shows exactly what the one before it left.

## Steps

- [x] Draw the message and the first moment, and write their prose.
- [x] Draw the setup and its end, and write their prose.
- [ ] The user reviews the page.

## Open threads

- The message in the chat is "Read docs.rusu.app/for-agents and add it to my project". The prompt of the website and of `packages/utils/src/install.ts` is "Read docs.rusu.app and add Rusu to my project".
