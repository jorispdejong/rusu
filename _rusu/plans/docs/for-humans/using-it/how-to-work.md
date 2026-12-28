# How to work

## What & why

An agent that has found its part of the project still has to learn how this project wants the work done. The instructions are many, and most do not apply to the work in front of it. This plan holds the page at `/for-humans/using-it/how-to-work`, from `content/80-for-humans/02-using-it/03-how-to-work.md`. It explains `engine/docs/HOW_TO_WRITE_PROJECT_MD.md` on the moment to read each convention, and `engine/docs/SELF_MAINTENANCE.md` on the project and the user. The project instructions are held by [project-instructions/](../what-a-project-holds/project-instructions/README.md). The user instructions, and how one holds over a project instruction, are held by [user-instructions.md](../what-a-project-holds/user-instructions.md). How the agent found its part is held by [where-to-work.md](where-to-work.md).

## Approach

The page shows an agent that knows its part and its work, and learns how to do that work. The agent reads only the rules its work needs. What the project leaves to each user, it takes from its own user. The reader of the page already knows `PROJECT.md`, the conventions and `USER.md` as components, and the front door that leads to them.

The page has two figures that tell one story. In the first, the agent finds the one convention its work needs. The second goes one step deeper into that convention. Their figures live in `src/visual/pages/for-humans/using-it/how-to-work/`. Agent `a7f2` works on refunds in both. The instructions take their names from the first page of the section. The project has `testing.md` and `issues.md`, and the user has a test user, as [user-instructions.md](../what-a-project-holds/user-instructions.md) holds. `release.md` is added as a third convention, so that most of the conventions stay unread.

Neither figure draws a line from an instruction to the code. The [MEMORY.md](../MEMORY.md) of the section holds why.

### The rules this work needs

The work is `payments/` with refunds, and carries the note "writes a test". The project is a dotted outline, with `PROJECT.md` in it as a sheet. The lines of the sheet are the moments "writing a test", "filing issues" and "releasing". A dotted way leads from each line to its convention, a block in the same row.

The story builds in these steps.

1. Agent `a7f2` stands beside refunds.
2. `PROJECT.md` appears with its lines, and the agent reads it.
3. The conventions appear with their dotted ways.
4. The agent finds the line that fits its work, "writing a test", and the other lines fade.
5. Light flows along the way to `testing.md`, and the agent reads it. The other conventions fade with their ways.

At rest agent after agent takes the same way, and the unread conventions stay faded.

The conventions stand right of the sheet in both compositions, and the agent stands left of the sheet while it reads it. In the wide composition the work stands left of the project, and the agent reads `testing.md` from its right. In the tall composition the work stands above the project, the conventions are narrow blocks, and the agent reads `testing.md` from above.

### What holds for this user

The figure takes the drawing of [user-instructions.md](../what-a-project-holds/user-instructions.md) and shows one user of it. The project is a band with the note "for every user". It holds `testing.md` and the need, a block that reads "needs a test user". User A has a band of their own above it, with the note "for user A only". It holds `USER.md` and the answer, a block that reads "test user: a", and the user is drawn with it. A line runs from `testing.md` to the need, and another from the need up to the answer. The other user is left out, because an agent works for one user and a `USER.md` stays on its own machine.

The story builds in these steps.

1. Agent `a7f2` reads `testing.md`.
2. The need appears and flashes.
3. User A appears with `USER.md`.
4. The agent follows the line up to the band of user A and reads it.
5. The answer pops.

At rest agent `a7f2` and then `3c9e` take the same way.

In both compositions the band of user A stands above the band of the project, and the agent stands below the project while it reads there. In the wide composition the bands stand in the middle, with each note above the right end of its band. The agent reads `USER.md` from inside the band of user A, right of the answer. In the tall composition each note stands under its band, and the user stands above theirs. The agent reads `USER.md` from above that band.

## Steps

- [x] Write the page.
- [x] Build the figures of the page.
- [!] The user reviews the figures. Awaiting the action "Review the figures on how an agent finds its instructions on the docs", `0a8e67f0-742f-42a5-a78a-7f343d099c21`.

## Open threads

- q-cb35 asks whether the moments in `PROJECT.md` are worded the same on every page. This page and the pages of [project-instructions/](../what-a-project-holds/project-instructions/README.md) word them differently.
