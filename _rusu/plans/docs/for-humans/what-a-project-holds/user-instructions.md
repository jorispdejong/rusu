# The user instructions

## What & why

More than one person works on a project, and some of what an agent must know holds for one of them only. The first page shows the user's own blocks in an outline of their own, and names them only. A reader does not yet know what the user instructions hold, or how they differ from the other instructions. This plan holds the page at `/for-humans/what-a-project-holds/user-instructions`, from `content/80-for-humans/01-what-a-project-holds/04-user-instructions.md`. The manual it explains is `engine/docs/SELF_MAINTENANCE.md`, on the project and the user. The design of the user instructions in the engine is held by [user-instructions/](../../../engine/user-instructions/README.md). How an agent reaches `USER.md` is held by [where-to-start.md](../using-it/where-to-start.md).

## Approach

The user instructions are held by `USER.md`, apart from what every user shares. The page has one figure, under the heading Three kinds of instructions. Its figures live in `src/visual/pages/for-humans/what-a-project-holds/user-instructions/`.

A tool outside the project that one user has is told on this page, as the [README](../README.md) of the section holds.

### Three kinds of instructions

The user asked for "a new figure on that page that shows the differences between the types of instructions and their relations very clearly". The figure draws what the manual of self-maintenance states about the project and the user.

- **The difference is who an instruction holds for.** The three kinds stand as building blocks, the base at the bottom. The Rusu engine is one band with the note "the same in every project". The project instructions are one band on it with the note "committed, for every user". The user instructions stand on top as two outlines, one per user, each with the note "ignored by git". One band against two outlines shows what is shared and what is one user's.
- **The relation is a need and its answer.** A block in the project band says that a convention needs a test user, the user's own example. A line runs from it to each user's outline, where a block holds that user's test user.
- **Where the two disagree, the user instruction holds, for that user.** A block in the project band says the project designs in Paper. A block in the outline of user B says that user designs in code, and a line runs from it down to the block of the project. The block of the project stays as it is.
- **Two agents read the same two bands and one outline each.** Agent `a7f2` stands by user A and agent `e41b` by user B. On arrival each reads the engine, the project instructions and the outline of its own user. Then a check pops on the way of designing it follows, for `a7f2` on the block of the project and for `e41b` on the block of user B.

The story builds in this order: the engine, the project instructions, the two users with their `USER.md`, the need, the two answers, the disagreement, the agent of the first user, and the agent of the second.

Each user outline has two rows, and the second row of user A is empty. In the wide composition the two users stand side by side above the bands, and the notes stand above the right end of each outline. In the tall composition the two users still stand side by side, with their blocks stacked, and each note stands inside the bottom of its outline. In both, the line from the block of user B to the block of the project runs straight down, clear of the lines of the need.

The two users are called user A and user B, as the user asked: "Just say user A and user B."

## Steps

- [x] Write the page.
- [x] Build the figure of the three kinds of instructions.
- [ ] The user reviews the figure.

## Open threads

- How the page tells a tool outside the project that one user has.
