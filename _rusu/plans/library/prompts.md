# Prompts

Part of [the library](README.md).

## Scope

The reusable prompts in `library/prompts/`.

A user asks an agent for the same kinds of thing again and again. Typing the request out each time loses the wording that worked.

## What exists

A prompt is a request kept in a file, so the user sends it by naming the file. `library/prompts/` is the folder that keeps them, one file each. The prompts are mostly for the user. A user who wants a reflection after an agent wrote code sends the path of the prompt for it, such as `_rusu/prompts/reflect-on-code.md`, as the whole message.

A prompt is specific to the user who wrote it, so the library holds only the ones that fit any user of Rusu. They cover presenting a matter to the user and walking the user through the questions in `QUESTIONS.md` files.

A project keeps its prompts in `_rusu/prompts/`. That folder is the project's own, and it holds prompts the library does not.

## What is missing

The prompt on questions names plan folders of one project.

## Approach

TBD.

## Steps

No steps yet.

## Open threads

- How a project takes a prompt from the library.
- Whether a manual of the engine names a prompt by its path.
