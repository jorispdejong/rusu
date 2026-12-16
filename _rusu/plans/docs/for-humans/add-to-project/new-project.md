# New project

## What & why

A new project holds no code, no plans and no instructions, and nobody has written down what it is going to be. Only the user knows, and an agent that is never told to ask works without it. The conversation that brings it out is long, so a session can end in the middle of it. This plan holds the page at `/for-humans/add-to-project/new-project`, from `content/80-for-humans/07-add-to-project/01-new-project.md`.

## Approach

The user asks their agent to add Rusu, and the agent does the rest. The user said the page must "start from a user typing something in their agent's chat". It goes on in two moments, as the user shaped them. The first is to "place everything with the blank files and template files for PROJECT.md and USER.md". In the second "the agent sets it up with you", led by a prompt of the library. The page has one figure for the message and one for each moment.

What the command places is held by [first-install.md](../../../install/first-install.md), and the setup by [project-setup.md](../../../engine/project-instructions/project-setup.md).

### The chat

Every figure has the chat with the agent at the left, as a place named "chat with your agent". Of the first two the user said "In both figures, it must be clear that an agent is handling it all." So what the agent does shows in the chat, and the agent `a7f2` walks from the chat to what it touches. The chat scrolls as entries come, so the newest stays in view, and the messages of the figures before stand above it, sent and checked, faded at the top. The chat holds four kinds of entry, one at a time per step. A message of the user is a dark bubble at the right that types itself, with the user beside it. A message of the agent is a coral bubble at the left. A line of work has a coral mark that pings while its step runs and turns to a check after. A command the agent runs, or a prompt it reads, is a line of work too. A verb such as "Running" or "Reading" stands before its name in a coral pill. The user asked to "make the `rusu init` look more like it's a command the agent runs rather than the user", because that "makes it clear that the user needs to do almost nothing".

### One message

The user types "Read docs.rusu.app/for-agents and add it to my project". The chat then says "Reading the docs", "Installing Rusu", "Checking your machine" and "Starting in a new folder", one per step. `a7f2` walks from the chat to the docs, a place outside the machine named `docs.rusu.app/for-agents`, and light reads its three pages: install Rusu, check the machine and a new project. It walks to the place "your machine", where the block `rusu` is added and flashes. It walks to the tools of the user, `git`, `curl` and `tar`, and each gets a check. Then the folder `my-project` is added inside the machine with the chip `rusu init`, which flashes when `a7f2` comes to it. At the end `a7f2` goes back to the chat.

The prose says the agent makes a folder for the project or takes the one the user names, and that `rusu init` creates the git repository when there is none. The figure draws the new folder alone.

### Everything is placed

The user said to "Keep the version out of the figure "Everything is placed", because it just clutters the whole visualization." So the figure shows no source, no version and no history. It shows the chat at the left and the project `my-project` at the right.

The chat goes on from the one message. The user asked to show the earlier messages "as like it's scrolled down". The first figure's message and its lines of work come up sent and checked, and scroll up when `a7f2` runs `rusu init`.

The project already holds a `CLAUDE.md`, so the figure draws a file that needs settling. `a7f2` runs `rusu init` from the chat. The folder `_rusu/` appears, and the files of Rusu travel from the chip to their places: `AGENTS.md`, `.claude/settings.json` and `.git/hooks/post-commit` outside `_rusu/`, and `docs/`, `prompts/` and `.gitignore` inside it. `CLAUDE.md` is left alone. A dotted coral outline `.init/` comes up in `_rusu/` with `rusu/CLAUDE.md` and `project/CLAUDE.md`, and `a7f2` reads them. It asks in the chat "You already have a CLAUDE.md. Can I add one line to it?", and the user answers "Yes, go ahead". `a7f2` goes to `CLAUDE.md`, which gets a check, and `rusu/CLAUDE.md` is struck. `a7f2` runs `rusu init` again, and the command goes on from there. The outline `.init/` is gone, and in its place the outline "templates" holds `PROJECT.md`, `USER.md`, `plans/README.md` and `plans/MEMORY.md`. The record `rusu.toml` appears in `_rusu/`, and beside it a row `.init/`, the folder that stays and holds the setup. The chat says "Every file is in place", and `a7f2` stands beside it.

The prose says that git ignores `USER.md`, and that the record is written last so that an install which stopped halfway is seen and completed. The figure leaves both out. It links to the section Every file of [overview.md](overview.md) for the files outside `_rusu/`.

### The setup

The user asked that the figure "again starts from the previous chat, scrolls up the messages and adds the new message of "reading set-up-project.md"". So the chat goes on from the moment every file is in place, below the messages of both figures before. At the right stands `my-project` with every file the figure before placed, and the templates still blank. The chat says "Reading" with `set-up-project.md` in its pill. The prompt travels out of `.init/` to a row of its own under the templates, and `a7f2` walks to it and reads it.

Then the setup takes the place of the project. The user asked that the agent "takes the small box set-up-project.md and moves it to the top, replaces it with a label called "Set up project" and then it fades out the rest of my-project". So `a7f2` carries the prompt to the top of the panel, where the name `my-project` stood. The name, the files and the prompt fade out, and the panel keeps the title "Set up project".

Under the title the steps of the setup appear one by one, each as an outline, and `a7f2` walks to each in turn while the chat carries the conversation. What they show is held by [project-setup.md](../../../engine/project-instructions/project-setup.md).

- **Read first** holds `HOW_TO_WRITE_PROJECT_MD.md`, `INSTRUCTIONS.md`, `plans/README.md`, `PROJECT.md` and `USER.md`, and light reads them. The chat says "Reading what the setup needs".
- **The project.** `a7f2` asks "What is this project?", and the user answers "A shop for handmade ceramics". The outline shows that sentence as a draft, while `a7f2` asks "I would write it down like this. Is that right?". The user answers "Yes, exactly", and the outline gets a check and the note "in plans/README.md and PROJECT.md".
- **What you know already** holds the stack, the way of working, you and the first plan, each with an open circle. `a7f2` asks "Which of these do you know already?", and the user answers "The stack and the first plan". Those two get a check, and the other two fade with the note "skipped". The chat says "Running" with `rusu init --finish` in its pill and then "Your project is set up", and the two picked rows get their notes, `PROJECT.md` and `plans/`.

The prose says the same in a few sentences. It adds that `_rusu/.init/` exists until the setup is done and tracks which parts are written down or skipped, that a line in `AGENTS.md` sends every new session to it, and that `rusu init --finish` removes both. The figure leaves the line in `AGENTS.md` and the stop out.

All three figures take their earlier messages and the files of the project from shared lists, so a later figure shows exactly what the one before it left.

## Steps

- [x] Draw the message and the first moment, and write their prose.
- [x] Draw the setup and write its prose.
- [ ] The user reviews the page.

## Open threads

- The message in the chat is "Read docs.rusu.app/for-agents and add it to my project". The prompt of the website and of `packages/utils/src/install.ts` is "Read docs.rusu.app and add Rusu to my project".
