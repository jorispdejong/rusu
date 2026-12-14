# Plan folders

An agent arrives knowing nothing about the part of the project it is asked to work on. The plan folders tell it what that part is, and why.

## Why plan folders exist

The plan folders took their shape need by need.

- **A place to plan.** An agent thinks a problem through as it works: a question, ideas tried and dropped, a solution taking shape. Inside one session all of it is gone when the session ends. Written down in a plan, it stays.
- **A cold agent continues.** An agent that arrives knowing nothing cannot follow loose notes. A plan has a frame, What & why, Approach and where the work stands, and states only what is true now. So a stranger picks up where the last agent left.
- **Several agents need structure.** Agents on one plan get in each other's way and write the same fact two ways. So the plan comes apart by module, one agent on each, and each fact lives in one plan while others point to it. A plan with parts of its own is a plan folder, and a plan with none is a plan file.
- **Kept in sync with the code.** Each plan file is linked to the code it describes. When the code changes, the plan linked to it is flagged, and an agent brings it back in line.

## What the plan folders are

The plan folders live inside the project, beside its code, and each part of them answers one of the needs.

- **A plan** is a place to plan, one file in the plan folders.
- **The frame** every plan has, What & why, Approach and where the work stands, lets a cold agent continue.
- **The tree** gives several agents structure. A plan folder such as `website/` holds the plans of its parts, `sign-in.md` and `account.md`, and the root `README.md` holds the whole project. Each plan stands beside the part of the project it holds.
- **The link** from each plan file to its code keeps the two in sync.

## One path down

An agent asked about refunds reads the root `README.md`, then `payments/`, then `refunds.md`, then the code of refunds. Each level is narrower and more precise, and every plan off the path is left unread.

## The code and the split shape each other

The plan folders make an agent think about the structure of the project before it writes code. A new piece of work first gets a plan of its own, so its code is written as a module of its own. And when the code of one plan grows into two concerns, its plan splits the same way. So the code and the plans come to share one shape.

## In depth

A place to plan:

- [A plan](/how-rusu-works/plan-folders/a-plan): what a plan folder holds, its README, how a status travels up and the life of a plan.

A cold agent continues:

- [What is true now](/how-rusu-works/plan-folders/what-is-true-now): why a plan states what is, and the writing rules that follow from it.
- [Memory and questions](/how-rusu-works/plan-folders/memory-and-questions): notes for later, landmines for the next agent, and questions for the user.

Several agents need structure:

- [A session](/how-rusu-works/plan-folders/session): how one agent enters, finds its plans, works and leaves the tree true.
- [Git](/how-rusu-works/plan-folders/git): how several agents share one project and one history without losing each other's work.

Kept in sync with the code:

- [Plans bound to code](/how-rusu-works/plan-folders/plans-bound-to-code): how a plan is tied to its code, so a plan that falls behind is found.
