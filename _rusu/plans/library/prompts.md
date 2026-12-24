# Prompts

## What & why

A user asks an agent for the same kinds of thing again and again. Typing the request out each time loses the wording that worked.

## Approach

A prompt is a request kept in a file, so the user sends it by naming the file. `library/prompts/` is the folder that keeps them, one file each. The prompts are mostly for the user. A user who wants a reflection after an agent wrote code sends the path of the prompt for it, such as `_rusu/prompts/reflect-on-code.md`, as the whole message.

A prompt is specific to the user who wrote it, so the library holds only the ones that fit any user of Rusu. They cover presenting a matter to the user, walking the user through the questions that wait for them, making a plan clearer together with the user, and starting a cleanup run. The prompt that walks through the questions reads them through the commands of [questions.md](../engine/communication/questions.md). The prompt that makes a plan clearer holds what is true of such a conversation and when it is done. It leaves how a plan is written to the manuals, and its questions and their order to the agent. The prompt for a cleanup run says the user is away, and sends the agent to the run manual, which [passes.md](../engine/recursive-planning/cleanup/passes.md) holds.

A project keeps its prompts in `_rusu/prompts/`. That folder is the project's own, and it holds prompts the library does not.

A prompt speaks of a project as Rusu lays it out, such as the plan tree at `_rusu/plans`, and names nothing of one project.

An install copies every prompt of the library into `_rusu/prompts/`, as [install/first-install.md](../install/first-install.md) states. A template for a convention is never copied that way, and [reach.md](reach.md) says how a project reads one.

## Steps

- [x] The prompts that fit any user of Rusu
- [x] Every prompt placed in a project by an install

## Open threads

- Which prompts an install places, once a project should not receive all of them.
- Whether a manual of the engine names a prompt by its path.
