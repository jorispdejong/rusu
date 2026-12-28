# Where to work

## What & why

An agent is asked about one part of a project that holds far more. Reading all of it would fill its head before it starts. This plan holds the page at `/for-humans/using-it/where-to-work`, from `content/80-for-humans/02-using-it/02-where-to-work.md`. The manual it explains is `engine/docs/recursive-planning/INSTRUCTIONS.md`, under Navigation. What the plan folders are is held by [overview.md](../what-a-project-holds/plan-folders/overview.md). How a session starts, finds the plans of its request and ends is held by [a-session.md](../a-session.md).

## Approach

The page shows that the plan folders give an agent one path down to the part its work is about. Its reader already knows the plan folders as a tree inside the project. The reader also knows that each plan stands beside the part it holds, and that a plan file is linked to its code.

The page has one figure, under the heading One path down. Its figures live in `src/visual/pages/for-humans/using-it/where-to-work/`. The figure draws the whole picture of the project that [project-picture.md](../what-a-project-holds/plan-folders/project-picture.md) holds. It leaves out the open plan that the page Plan folders draws with that picture, because the open plan has no role on the path. So the project is narrower here in the wide composition.

### One path down

The request is a change to refunds. It waits in the top row of the project, as a card from outside. Agent `a7f2` starts beside it and knows nothing. The agent goes down these levels, each narrower and more precise than the one before.

1. It reads the root `README.md`, and the whole of the project's own work lights up.
2. It reads `payments/`, and only `payments/` lights up.
3. It reads `refunds.md`, and only refunds lights up.
4. It walks the line to the code of refunds, and that code lights up.

The plans off the path stay unread. They fade with their lines from the second level on. At rest the agent is gone, those plans stay faded, and the levels light up in turn.

## Steps

- [x] Write the page and build its figure.

## Open threads

No open threads yet.
