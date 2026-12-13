# Inside Rusu

A repository that runs on Rusu holds a folder, `_rusu/`. Every agent reads it when it arrives and leaves it true when it goes. These pages show how that folder works inside, one part at a time. They are written for a person. An agent reads the main pages of the docs.

## The loop over sessions

Every agent arrives cold and knows nothing of the session before it. It reads `_rusu/` as the last agent left it. It works, and the project grows. When its work changes what `_rusu/` describes, or the user says something that holds beyond the session, it has that written back. So it leaves `_rusu/` true.

The folder an agent leaves is the folder the next agent reads. Reading is the use of the folder, and writing is its maintenance. The agents do both, and nobody else keeps the folder. [A session](/inside/recursive-planning/session) follows one lap of this loop from start to end.

## What `_rusu/` holds

`_rusu/` holds two things. The instructions say how the work is done: `PROJECT.md` and the conventions are the rules of this project, and `docs/` is the manual of the engine. The plans say what each part of the project is, and why. They stand as a tree, and a cursor marks where the work stands. When the plan at the cursor is done, its parent is updated with it, and the cursor moves on to what is next.

[Recursive planning](/inside/recursive-planning) shows the tree of plans, and [Project instructions](/inside/project-instructions) shows the rules of a project.

## Three layers of instructions

A project starts with the engine alone. The engine is the same in every project. The project then adds its own rules on top, the way the engine says to, and the engine stays underneath. The two layers have the same shape: one file is read in every session, and the files beside it are read when they apply. In the engine that file is the manual of the plans, and in the project it is `PROJECT.md`.

The engine names a third layer, the user instructions, and leaves it open for now. [Conventions](/inside/project-instructions/conventions) shows the files of the project that are read when they apply.

## How an agent finds its way

An agent arrives cold and enters through `AGENTS.md` at the root of the repository. `AGENTS.md` sends it to two files: `PROJECT.md`, the rules of this project, and the manual of the plans in the engine. The manual leads it into the plans, to where the work stands. From there, each file says when to open the next, and a file that nothing points to is never read.

## Working and maintaining

Working and maintaining are two paths. At a moment to maintain, when something is told, caused or found, the agent hands a brief to a subagent and goes on working. The subagent follows the self-maintenance manual, and it may write to any part of `_rusu/`. [Self-maintenance](/inside/self-maintenance) shows how the agents keep the folder true, and [How to write instructions](/inside/self-maintenance/how-to-write-instructions) shows how a manual is written.

## The pages of Inside Rusu

Each page shows one part of the folder, in this order.

- [Recursive planning](/inside/recursive-planning): the tree of plans, how a plan is bound to its code, and how the tree stays clean.
- [A session](/inside/recursive-planning/session): how a session enters the tree, finds its plans, works and leaves the tree true.
- [Git](/inside/recursive-planning/git): what recursive planning needs from git, and what each project decides.
- [Project instructions](/inside/project-instructions): what every session reads, what `PROJECT.md` holds and where a fact lives.
- [Conventions](/inside/project-instructions/conventions): how a convention is found, written, kept and retired.
- [Self-maintenance](/inside/self-maintenance): how the agents keep `_rusu/` true.
- [How to write instructions](/inside/self-maintenance/how-to-write-instructions): how a manual for an agent is written.
- [How Rusu is installed](/inside/install): how Rusu reaches a project and is upgraded.

Start with [Recursive planning](/inside/recursive-planning).
