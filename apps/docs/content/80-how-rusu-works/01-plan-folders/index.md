# Plan folders

An agent arrives knowing nothing about the part of the project it is asked to work on. The plan folders tell it what that part is, and why.

## A plan splits into its parts

Every piece of work is a plan, and a plan splits into the plans of its parts. The root `README.md` is the plan of the whole project. It splits into a plan for the website and a plan for payments, and the website splits again into sign-in and account. Payments stands as one file, `payments.md`, until refunds needs a part of its own. Then `payments.md` becomes the folder `payments/`, with `refunds.md` inside. A plan with parts of its own is a plan folder, and a plan with none is a plan file.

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
