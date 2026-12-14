# The plan folders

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

## The code and the split shape each other

The plan folders make an agent think about the structure of the project before it writes code. A new piece of work first gets a plan of its own, so its code is written as a module of its own. And when the code of one plan grows into two concerns, its plan splits the same way. So the code and the plans come to share one shape.

## In depth

- [A plan](/how-rusu-works/what-a-project-holds/plan-folders/a-plan): what a plan folder holds, its README, how a status travels up and the life of a plan.

How an agent finds its way in the plan folders is shown in [Where to work](/how-rusu-works/using-it/where-to-work). How the plans stay true is shown in [Keeping the plans true](/how-rusu-works/maintaining-it/keeping-the-plans-true).
