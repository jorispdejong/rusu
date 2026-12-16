# Prompts

## What & why

A user asks an agent for the same kinds of thing again and again. Typing the request out each time loses the wording that worked.

## Approach

A prompt is a request kept in a file, so the user sends it by naming the file. `library/prompts/` is the folder that keeps them, one file each. The prompts are mostly for the user. A user who wants a reflection after an agent wrote code sends the path of the prompt for it, such as `_rusu/prompts/reflect-on-code.md`, as the whole message.

A prompt is specific to the user who wrote it, so the library holds only the ones that fit any user of Rusu. They cover presenting a matter to the user, walking the user through the questions in `QUESTIONS.md` files, and starting a cleanup run. The prompt that leads the setup of a new project, `set-up-project.md`, is held by [project-setup.md](../engine/project-instructions/project-setup.md).

A project keeps its prompts in `_rusu/prompts/`. That folder is the project's own, and it holds prompts the library does not.

A prompt speaks of a project as Rusu lays it out, such as the plan tree at `_rusu/plans`, and names nothing of one project.

An install copies every prompt of the library into `_rusu/prompts/`, as [install/first-install.md](../install/first-install.md) states. A template for a convention is never copied that way, and [reach.md](reach.md) says how a project reads one.

## Steps

- [x] The prompts that fit any user of Rusu
- [x] Every prompt placed in a project by an install

## Open threads

- Which prompts an install places, once a project should not receive all of them.
- Whether a manual of the engine names a prompt by its path.
