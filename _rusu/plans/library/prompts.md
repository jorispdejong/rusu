# Prompt snippets

Part of [the library](README.md).

## Scope

The reusable snippets a user pastes into a session to steer it.

A user asks an agent for the same kinds of thing again and again. Typing the request out each time loses the wording that worked.

## What exists

The snippets are single files in `library/prompts/`. Each one is a request the user pastes as it is. A snippet is specific to the user who wrote it, so the library holds only the ones that fit any user of Rusu. They cover presenting a matter to the user and walking the user through the questions in `QUESTIONS.md` files.

A project keeps snippets of its own in `_rusu/prompts/`, and the library plays no part in those.

## What is missing

The snippet on questions names plan folders of one project.

## Approach

TBD.

## Steps

No steps yet.

## Open threads

- How a project takes a snippet from the library.
