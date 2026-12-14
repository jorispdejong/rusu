# Plan folders

An agent arrives knowing nothing about the part of the project it is asked to work on. The plan folders tell it what that part is, and why.

## Why plan folders exist

The plan folders took their shape need by need.

- **A place to plan.** An agent thinks a problem through as it works: a question, ideas tried and dropped, a solution taking shape. Inside one session all of it is gone when the session ends. Written down in a plan, it stays.
- **A cold agent continues.** An agent that arrives knowing nothing cannot follow loose notes. A plan has a frame, What & why, Approach and where the work stands, and states only what is true now. So a stranger picks up where the last agent left.
- **Several agents need structure.** Agents on one plan get in each other's way and write the same fact two ways. So the plan comes apart by module, one agent on each, and each fact lives in one plan while others point to it. A plan with parts of its own is a plan folder, and a plan with none is a plan file.
- **Kept in sync with the code.** Each plan file is linked to the code it describes. When the code changes, the plan linked to it is flagged, and an agent brings it back in line.

## The code follows the split

Each plan file is one modular piece of work. As each is built, its code lands in the project in a place of its own. So the project's own work takes the shape of the tree, as a result of the split.

## From the project down to the code

One path runs through the tree: the root `README.md`, then `payments/`, then `refunds.md`, then the code of refunds. Each level is narrower and more precise. The root holds the whole project, a folder one area, and a plan file the intent and design of one piece. The code is the raw implementation. The plan holds the why, which the code cannot show, and the code is the final truth of what the project does.

## An agent reads down the tree

An agent asked to work on refunds reads down the tree to `refunds.md`. It works on refunds in the project, and comes back to leave the plan true. The next agent arrives and reads what it left.

## In depth

- [A plan](/how-rusu-works/plan-folders/a-plan): what a plan folder holds, its README, how a status travels up and the life of a plan.
- [What is true now](/how-rusu-works/plan-folders/what-is-true-now): why a plan states what is, and the writing rules that follow from it.
- [Memory and questions](/how-rusu-works/plan-folders/memory-and-questions): notes for later, landmines for the next agent, and questions for the user.
- [Plans bound to code](/how-rusu-works/plan-folders/plans-bound-to-code): how a plan is tied to its code, so a plan that falls behind is found.
- [A session](/how-rusu-works/plan-folders/session): how one agent enters, finds its plans, works and leaves the tree true.
- [Git](/how-rusu-works/plan-folders/git): how several agents share one project and one history without losing each other's work.
