# How to write PROJECT.md

[PROJECT.md](../PROJECT.md) is the project manual. The entry file sends every session to it, before the agent knows what its task is. So every line in it is read by every agent, in every session, whatever the work. A line that only some agents need costs all the others their attention. A wrong line misleads all of them.

The other manuals are the same in every project, so they name nothing of one project. They ask the project manual for its rules, its checks and its conventions, and for nothing else. Everything else about the file is the project's to shape.

The project manual is a manual, so [HOW_TO_WRITE_INSTRUCTIONS.md](HOW_TO_WRITE_INSTRUCTIONS.md) holds for every sentence of it. Read that file before you write one. This file adds what is particular to the project manual.

## What earns a place

A fact about a project is usually true, useful and interesting to someone. None of that puts it in front of every agent.

The test is to picture an agent that never reads the statement and works on something unrelated to it. When that agent does harm, the statement is a rule of the project and is stated here in full. When only an agent on one kind of work does harm, the rule is a convention, and one line here sends that agent to it. When no agent does harm, the statement goes.

The test holds for a statement that orients the reader, for one that is short, and for one that was hard to find out. "It helps to understand the project" names no agent and no harm.

Tooling that works in the background fails the test too. "A commit formats the staged files and stages them again" changes nothing an agent does, so it stays out.

The check is to cover each statement and name the agent that goes wrong without it. "An agent that wants the background" is not an answer.

## Where the other facts live

A fact that is left out of the project manual is not lost. It has a home that its own readers open, and a second statement of it here comes apart from the first.

| Fact                                               | Home                                                          |
| -------------------------------------------------- | ------------------------------------------------------------- |
| Why the project exists and how it is built up      | The root plan, [plans/README.md](../plans/README.md)          |
| What a folder of the repository holds              | The plan that describes the folder                            |
| Which code the plans cover                         | `_rusu/plans/boundary.json`, which the scripts read and write |
| What a script reads, such as the staged-file rules | `_rusu/project.toml`                                          |
| How one language, framework or tool is used        | A convention in `_rusu/conventions/`                          |
| What holds in every project                        | The other manuals in this folder                              |

The check is a search. Take each statement and look for it in the root plan, in the other manuals and in the conventions. A second full statement is a copy, and the one here goes.

## The shape

The project manual is free in structure. A project has the sections it needs, under the headings it chooses, in the order that reads best. These things are fixed.

- **The file opens with one sentence that says what the project is, followed by a link to the root plan.** `See [plans/README.md](plans/README.md).` is that link. The root plan is the entry point for everything the project knows. A description longer than one sentence is a copy of the root plan's Intent.
- **Each rule is a section of its own, and its heading states the rule.** "Code files hold only code" is such a heading. A heading such as "General rules" names nothing, and an agent that looks for one rule reads the whole group. A rule is built as The rule in [HOW_TO_WRITE_INSTRUCTIONS.md](HOW_TO_WRITE_INSTRUCTIONS.md) says, with its reason, the wrong action quoted and the likely excuse closed.
- **The checks are in a section named Checks.** The other manuals send an agent to "the project's checks", and the heading is how it finds them. The section names, per area of the repository, the folder to run from and the command. It says when a check has to pass.
- **The conventions are in a section named Conventions.** It holds one line per convention. A line names the moment and links to the file, such as `When writing a migration, read [migrations.md](conventions/migrations.md).` It carries no summary of the convention.

A project with no checks has no Checks section, and a project with no conventions has no Conventions section.

What a rule section is about is the project's own matter. A project that works on task branches states its git flow as a rule. A project where one language runs through one tool states that as a rule. No list of topics exists for a project to fill in.

## Staying true

A project changes its tools, its checks and its ways of working, and the project manual is the only place that says so. The agent that changes one of them rewrites the section in the same session.

- **A choice of the project is the user's to make.** An agent never fills a section with a likely answer. "Pushes go to `origin`" written by an agent that only saw a remote in the git config reads as a decision nobody took. A choice the user has not made is asked of the user.
- **The file states what is true now.** A convention that leaves the project takes its line with it. A rule that no longer holds is removed, with no note that it once held.
- **The file does not grow by default.** A new statement passes the test of What earns a place like every statement already there. A statement that stopped passing it leaves.

The check is to picture the most likely next change to the project, such as a second language or a first remote. Every sentence that this change makes false is in one section, and its heading names it.
