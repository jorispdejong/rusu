# How to write PROJECT.md

[PROJECT.md](../PROJECT.md) is a manual. Read and follow [HOW_TO_WRITE_INSTRUCTIONS.md](HOW_TO_WRITE_INSTRUCTIONS.md) before you write a sentence of it. This file states only where `PROJECT.md` differs from every other manual.

## Every session reads it

Other manuals are read when applicable, but `PROJECT.md` is read at the start of every session. It gives the agent a short intro of the project and how to work in it (e.g. rules, conventions, checks).

## Structure

`PROJECT.md` starts with one sentence that says what the project is, and a pointer to the root plan. Somewhere after that it has a section named Checks and a section named Conventions, wherever they read best. Everything else is the project's to fill in.

```md
# <project name>

<one sentence that says what the project is>. See [plans/README.md](plans/README.md).

## <a section of the project's own, such as its git workflow>

## <another section of the project's own>

## Checks

<the checks of the project, and how to run them>

## Conventions

- When <moment>, read [<convention>.md](conventions/<convention>.md).
```

Checks and Conventions keep their names in every project, because the other manuals send an agent to the project's checks and conventions. If there aren't any, say so explicitly.

The project chooses the name, the content and the order of every other section.
