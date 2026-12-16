# Project setup

## What & why

A project that has just received Rusu holds the engine and nothing of its own. No file says what the project is, how it is checked or how it uses git, and every later session leans on those. The user knows them, and an agent that is never told to ask works without them.

What the project manual holds once it is written belongs to [project-md.md](project-md.md). Placing the starter files in a project belongs to [install/first-install.md](../../install/first-install.md).

## Approach

The files a new project receives have their source in `starter-files/` at the repository root. The project manual there is the one a project starts with. Its first line holds placeholders for the name of the project and the one sentence that says what it is. It links to the runbook of the project, which [project-md.md](project-md.md) holds. A project starts with a runbook too, `docs/SET_UP_THIS_PROJECT.md` among the starter files. Its steps are to install the `rusu` command and to set up the user with `rusu init`, and it says the project needs nothing else yet. It holds the practices for working a plan as a section, which every project starts with. Its Checks and Conventions sections say the project has none.

The Conventions section a project starts with also raises a formatter. When a language of the stack has a formatter and no commit runs it, the agent asks the user whether commits are formatted automatically. On a yes, the formatter runs in a pre-commit hook of the project, set up with a tool that fits the stack and installs the hook in each clone. The hook formats and stages only the files of its own commit, because other agents work in the same tree. The pre-commit hook belongs to the project, as [git/hooks.md](../recursive-planning/git/hooks.md) holds.

A rule every project starts with is a default. The project owns the text from its first session, and it rewrites or removes a section that does not fit it.

A new project receives its starter files beside each other at the top of its `_rusu/` folder. One is the project manual it starts with, `PROJECT.md`. Another is the blank root plan, `plans/README.md` with its `plans/MEMORY.md`. Its README holds the sections of a README with nothing filled in, and its memory file holds only its heading. None of them is part of the engine. A project starts with no `USER.md`, because each user is set up one way, as [user-instructions.md](../user-instructions.md) holds.

### The prompt

The prompt `set-up-project.md` leads the setup. Its source is `setup/` at the repository root, beside the list of the parts of the setup, and an install places both in `_rusu/.init/`. It speaks to the agent and names the user in the third person, because the user asked to "Remove the first-person from it". The user is present during the setup. So the agent asks the user directly, never through a `QUESTIONS.md`, and writes the files itself instead of delegating them.

The agent starts by reading the manual of the plan folders, `HOW_TO_WRITE_PROJECT_MD.md`, the root plan and `PROJECT.md`. Then it reads the rest of the files in the project, if there are any, to know its current state.

- **The project** comes first, because everything else builds on it. It cannot be skipped. The user wants the instructions "to a minimum, because the idea is just to get a high-level idea so the project can be described in a few sentences at the highest level". The description goes into the Intent of the root plan. `PROJECT.md` gets the name of the project and the one sentence that says what it is.
- **The other parts** are optional. They are the stack, the project's way of working, the user's way of working and the first plan. The user said these "should all be offered to the user to set up, or skipped", because "Rusu will take care of things like the stack or way of working being updated over time". The agent offers all of them in one question where the user picks several, "where the user can say which ones it knows already". The stack goes into `PROJECT.md` and the conventions. The project's way of working, such as git, checks, formatting and outside tools, goes into `PROJECT.md`. The user's way of working, such as their machine, accounts and how they want answers, is set up with `SET_UP_USER.md`, also when the user skips it, so a `USER.md` always means its user is set up. The first plan goes into a plan under `plans/`.

The setup can drag out when the user picks optional parts. So the prompt keeps the agent on its objective, which is to bring the project up to date with what the user knows, while it takes the time to understand what the user says.

The agent verifies with the user what it intends to write before it writes it. The description of the project is shown word for word, because it matters most. The other parts are summarized without the design of Rusu, because the user may not know Rusu and can verify only what they know.

### The folder of the setup

The user wanted the setup to show it is in progress "completely outside any of the files that are changed in _rusu", the way `_rusu/.upgrade/` shows an open upgrade, so that "we could mechanically check if the project was in the middle of a setup". The user asked to combine it with the folder of the install, so "the single folder (.init/) can be used to track where we are in the set up as well". So `_rusu/.init/` carries a project from the install to the end of its setup, as [first-install.md](../../install/first-install.md) holds. The setup is open while `_rusu/.init/` holds its list of parts or its prompt.

- **The progress.** `progress.md` lists the parts of the setup under its heading `Parts`, each with a mark. `[ ]` has no answer from the user yet, `[~]` is picked and not written down, `[x]` is written down and `[-]` is skipped. A `[-]` on the project counts as no answer, because the project itself cannot be skipped. The user's way of working is not in the list, because each user has their own, and that part is open while this user has no `USER.md`. The agent updates a mark the moment it changes, so a setup that stops halfway goes on from the list. It commits each time a part is written down, as the user agreed, so the setup can go on in another clone.
- **The pointer.** While the setup is open, `AGENTS.md` holds one line above its title, `# This project runs on Rusu`. It says the setup is not done while `_rusu/.init/` exists, and sends the agent to run `rusu init` before any other work. The line is not softened. The user said "They need to tell their agent to ignore it to get around it, because the setup is important." Every session reads `AGENTS.md`, so the next agent learns of an unfinished setup without being told. An `AGENTS.md` that is a link, or that lacks the title, gets no pointer.
- **Going on.** `rusu init` in a project whose setup is open writes again the list of parts or the prompt when one of them is gone, from the copies the binary carries. It places the pointer when it is missing, and prints the parts that are not done, with the path of the prompt. When every part is answered, it says to run `rusu init --finish`. When the user has no `USER.md`, it then leads the setup of the user. So a setup that lost a file never gets stuck.
- **The end.** Once every part is written down or skipped, the agent reads everything it wrote once more and checks it against what the user said. Then it runs `rusu init --finish`, and commits the result. The command refuses while a part has no answer, and names each one. It also refuses a list without parts, and a list that is gone, which `rusu init` writes again. Otherwise it removes the pointer, with the blank line after it, and the folder. The user asked that "the one line in AGENTS.md should somehow be removed when the init is done."
- **A stale pointer.** `rusu init` in a project with no open setup removes a pointer it finds in `AGENTS.md`, and says so.
- **An upgrade waits.** `rusu upgrade` refuses while the setup is open, and says to run `rusu init`.

Git does not ignore `_rusu/.init/`, so another clone or worktree sees an open setup once it is committed.

## Steps

- [x] The project manual a new project starts with
- [x] The prompt that leads the setup
- [x] The blank root plan
- [x] The folder of the setup, with its pointer and its end

## Open threads

- Rules of the project's own that stand in `AGENTS.md` beside the text of Rusu belong in `PROJECT.md`, and the prompt does not move them.
