# Self-maintenance

In a project that runs on Rusu, the project explains itself to every agent, and every agent keeps that explanation true. The increasing complexity of a growing project is offset by the agents maintaining both the project and how to work in it.

## Why we need Rusu

Walk into a clean bathroom and you leave it clean; you might even leave it cleaner than you found it. Walk into a dirty one and adding to the mess costs nothing, because the mess was already there. This is how humans works and I hypothesize that it's also how agents work in a project. Every file is written next to existing files and copies them — their shape, their naming, their level of care. A well-structured project is not just pleasant to work in, it is the precedent every future change is measured against. So mess is not a cost you pay once. It compounds, because it authors the next mess.

## The agent

An agent is an expert without context. It's incredibly capable, but it starts every session without knowledge of the project. Rusu provides the knowledge of both the project contains and how to work in it. It provides an agent with the space in which to work, while giving it full freedom once in the space.

## Rusu in a project

Rusu is one folder at the root of a project, called `_rusu/`. An agent gets in through `AGENTS.md`, which sits next to it.

The folder holds two kinds of knowledge.

**What the project is.** The plan folders say what each part of the project is, and why. They pertain to the content of the project.

**How to work in it.** These are the instructions on how to work with the content of the project, and this manual is about keeping them true.

- **The engine** is the same in every project.
    - The manuals in `_rusu/docs/` say how to work. One file there is the project's own, the runbook [SET_UP_THIS_PROJECT.md](SET_UP_THIS_PROJECT.md).
    - The `rusu` commands do the mechanical work.
    - The git hook runs a command after every commit.
- **The project instructions** say how this project wants its work done, for every user of the project. They are committed. `PROJECT.md` is read in every session. A convention covers one kind of work, and `PROJECT.md` says when to read it.
- **The user instructions** say what is true for one user of this project, such as how that user wants an answer written or what is set up on their machine. `USER.md` is read in every session. What is worth detail is a file in `_rusu/user/`, and `USER.md` says when to read it. Both are ignored by git, so each user has their own, and the agents of another user never read them. A fresh clone has neither until the user is set up, and the `rusu` command says when that is needed.

A project starts with the engine alone. Then it adds its own preferences and conventions, the way the engine says to. After a while the instructions are a large set that fits one project, with the engine still underneath.

All these instructions work as one system. So changing them is system design. A change is good when the whole works better afterwards.

## The project and the user

A project often has more than one person working on it. Therefore, the project instructions and the user instructions are kept apart, and these always hold.

- **A project instruction is true for every user of the project.** A value that differs per user, such as a test account or communication preferences, is never written into one.
- **A user instruction is true for one user only.** The user instructions are not a second set of project rules.
- **The project instructions state what it needs from a user, and the user instructions hold that user's answer.** A convention says that a real flow is tested with a test user. Which test user it is belongs to the user.
- **A secret is in neither.** A password or a key lives in a file that git ignores, which is an env file unless the user or the project names another. The user instructions name that file and the place in it. The user enters the secret there.
- **Where the two disagree, the user instruction holds, for that user.** The project instruction stays as it is, because it is still true for every other user.
- **A project instruction changes only when the project changes.** One user who works differently is not the project changing. "The user designs in another tool, so the design convention is rewritten" writes the way of one user into what every user reads.

Whether a statement of the user belongs to the project or to that user is a judgement call. The test is whether it is true for another developer who clones the project.

## How it works

An agent is led to the instructions it must read. `AGENTS.md` sends it to `PROJECT.md`, to the manual of the plan folders and to `USER.md`. From there, each file says when to open the next. A file that nothing points to is never read.

So where a statement lives decides who reads it.

- In `PROJECT.md`, every agent reads it, in every session.
- In a convention, an agent doing that kind of work reads it.
- In `USER.md`, the agents of one user read it, in every session.
- In the engine, agents in every project read it.

Put a statement where the agent who needs it is already reading. Put it there once.

## What good looks like

An agent believes what it reads, and copies it. It cannot tell a stale statement from a true one, and it cannot ask which of two instructions was meant. It also goes only where it is led. So three things have to hold.

- **The system flows.** Rusu is a crafted flow of instructions. Each file leads an agent to the next at the moment it needs it, and the agent arrives knowing what it needs to go on. A true statement that the flow never reaches, or reaches too late, helps nobody.
- **What the system says is true.**
- **The system never contradicts itself.** Two statements contradict when an agent cannot follow both, or cannot tell which one wins.

The rest is judgement. A system is better when an agent finds what it needs quickly, and reads little that it does not need.

## Changing it

Something happens first. The user says something that should last, the work changes how work is done here, or a statement turns out to be wrong.

The first and most important step is to understand the problem. Understand where it happens, what causes it, and what its place is in the rest of the system. The sections on Rusu in a project and on how it works give the high-level idea of that system, and no more. So read the files the problem touches, and the files that send an agent to them. Once the problem is understood, how to change it becomes easy.

Understanding a problem can mean following what an agent actually did. The sessions of an agent are usually recorded on the local machine. Read one when it helps.

Here are a few more things to keep in mind:
- **To change or not to change.** Assess whether this is something worth fixing. Ask whether the next agent would make the same mistake and how warranted it is to fix it.
- **What is written down becomes permanent.** Much of what a user says is meant for now. A no to a question is often a not right now. A user who says no again, and is tired of being asked, means it to last. You judge which of the two it is. When in doubt, write nothing.
- **You make the change, without the user's help.** The user may not know how Rusu works, so a question about Rusu is one they cannot answer. Never ask them where a rule should live or how to write it. Ask them only when you cannot tell what they want.
- **Rewrite, never append.** When a new rule meets an old one, change the old one so that one rule remains. A note at the bottom of a file, or a new notes file, is read by nobody.
- **Write what the user said, not what you think they meant.** A guess reads like a rule the user gave.
- **Prefer the small change.** When in doubt, don't overshoot. Make a small change. A small change that is wrong is easy to fix later.
- **Keep nothing outside `_rusu/`.** The memory of your own tool stays on one machine, and the next agent never sees it.

## How to make a change

Everything in `_rusu/` is an instruction that a later agent follows. Writing one well is a skill of its own, and some files have rules of their own.

- Before you write a statement anywhere, read [HOW_TO_WRITE_INSTRUCTIONS.md](HOW_TO_WRITE_INSTRUCTIONS.md).
- Before you edit `PROJECT.md`, read [HOW_TO_WRITE_PROJECT_MD.md](HOW_TO_WRITE_PROJECT_MD.md).
- When you change `PROJECT.md` or a convention, also update [SET_UP_THIS_PROJECT.md](SET_UP_THIS_PROJECT.md) if necessary.

A change is committed the way every change in the project is. The git rules are in [the manual of the plan folders](recursive-planning/INSTRUCTIONS.md), under Working with git. Other agents work in the same tree, so never restore it. `git checkout -- <path>`, `git restore`, `git reset --hard`, `git clean` and `git stash` undo their uncommitted work.
