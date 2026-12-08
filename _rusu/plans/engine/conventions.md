# Conventions

Part of [the engine](README.md).

## Scope

The place a project keeps its own instructions on how it is built, and the way an agent finds and changes them. The templates a convention can start from belong to [library.md](../library.md).

## What exists

A plan says what a part of the repository is and why. A convention says how it is built, such as how Python is written, how a screen is designed or how work is tracked. Some conventions reach outside the repository, to a design tool, an issue tracker or the remote.

The project manual is `_rusu/PROJECT.md`, at the top of the folder. `AGENTS.md` sends every session to it and to the agent manual. A convention reaches an agent in one of these ways.

- **Stated in full in the project manual.** Every session reads that file, so the rule is in front of the agent with no link to follow. This is for a rule every session holds, such as the rule against comments in code.
- **Behind a line in the project manual.** The convention is one file in the flat folder `_rusu/conventions/`. Its line names the moment to read it and links to the file. This is for a rule that matters only in some work, such as how one framework is used.

The test is whether an agent that never opens the file does harm. When it does, the rule is stated in full. A rule behind a link is broken by every reader who skips the link.

The lines are prose, and no tooling fires them. The prompt hook tells the agent, before it writes code, to hold the rules the project manual states and to read each convention it lists for that code.

The conventions are a living set. A part of the stack that arrives brings its conventions, and a part that leaves takes them out.

A `_docs/` folder inside a plan folder holds material for that one plan and no convention.

## What is missing

A manual in the engine that states how a convention is written into a project.

## Approach

A convention reaches a project from a template in the library, from the developer's own documents, or from something the developer tells the agent to remember. None of them is copied in. An agent writes each one into the project, following the manual on how to write instructions.

Writing has these outcomes. A file and its line are added. An existing file is rewritten, when the rule belongs in a file that is already there. A file and its line are removed, when the convention no longer holds.

When a new rule contradicts an existing convention, the agent judges which one holds and carries out the rewrite itself. When it is unclear which rule wins, the agent asks the user.

The engine does not sort conventions into kinds. The project manual is the one fixed piece, because the engine points at it by name.

## Steps

- [x] The flat folder and the lines in the project manual
- [ ] The manual on writing a convention into a project

## Open threads

- How a convention that holds for one area of a project states its scope.
- What a convention brings beyond its text, such as a staged-file rule, a check or access to an outside tool, and who sets that up.
- The setup manual tells a project to replace the whole project manual, which removes the lines.
