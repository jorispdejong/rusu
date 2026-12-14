# How to work

## What & why

An agent that has found its part of the project still has to learn how this project wants the work done. The instructions are many, and most do not apply to the work in front of it. This plan holds the page at `/how-rusu-works/using-it/how-to-work`, from `content/80-how-rusu-works/02-using-it/03-how-to-work.md`. The manuals it explains are `engine/docs/HOW_TO_WRITE_PROJECT_MD.md`, on the moment to read each convention, and `engine/docs/SELF_MAINTENANCE.md`, on the project and the user. The project instructions are held by [project-instructions/](../what-a-project-holds/project-instructions/README.md), and the user instructions by [user-instructions.md](../what-a-project-holds/user-instructions.md). How the agent found its part is held by [where-to-work.md](where-to-work.md).

## Approach

The page shows an agent that knows its part and its work, and learns how to do it. It reads only the rules its work needs, and takes from its own user what the project leaves to each user. Its reader knows `PROJECT.md`, the conventions and `USER.md` as components, and the front door that leads to them.

The page has two figures, one story in two steps. The first finds the one convention the work needs, and the second goes one step deeper into that convention. Their figures live in `src/visual/pages/how-rusu-works/using-it/how-to-work/`. Agent `a7f2` works on refunds in both, and the instructions take the names of the first page: `testing.md` and `issues.md` for the project, and a test user for the user, as [user-instructions.md](../what-a-project-holds/user-instructions.md) holds. `release.md` is the third convention, so that most of the conventions stay unread.

Neither figure draws a line from an instruction to the code, as the `MEMORY.md` of the [section](../MEMORY.md) holds.

### The rules this work needs

`payments/` with refunds stands on the left, with the note "writes a test". The project stands on the right, as a dotted outline. It holds `PROJECT.md` as a sheet, whose lines are the moments "writing a test", "filing issues" and "releasing". Each line leads by a dotted way to its convention, a block in the same row.

The story builds in this order: agent `a7f2` beside refunds, `PROJECT.md` with its lines read by the agent, the conventions with their dotted ways, the line "writing a test" that fits the work, and the flow along its way to `testing.md`, which the agent reads. From the fourth step the other lines fade, and from the fifth the other conventions with their ways. At rest agent after agent takes the same way, and the unread conventions stay faded.

In the wide composition the work stands left of the project, and the conventions stand right of the sheet. In the tall composition the work stands above the project, and the conventions stand right of the sheet in narrow blocks. The agent stands left of the sheet while it reads it, and above `testing.md` when it reads it.

### What holds for this user

The figure takes the drawing of [user-instructions.md](../what-a-project-holds/user-instructions.md) for one user. The project is a band with `testing.md` and the block "needs a test user", and the note "for every user". User A stands above it as a band of their own with the user, `USER.md` and the answer "test user: a", and the note "for user A only". A line runs from the need up to the answer. The other user stays out, because an agent works for one user, and a `USER.md` stays on its own machine.

The story builds in this order: `a7f2` reads `testing.md`, the need appears and flashes, user A appears with `USER.md`, the agent follows the line up to user A and reads it, and the answer pops. At rest agent `a7f2` and then `3c9e` take the same way.

In the wide composition the two bands stand in the middle, the user above the project, and the agent stands below the project and right of the user. In the tall composition the bands stand one above the other with the notes under them, and the agent stands above the user.

## Steps

- [x] Write the page.
- [x] Build the figures of the page.
- [ ] The user reviews the figures.

## Open threads

- The figure shows one user and no override. Whether a figure shows a user instruction holding over a project instruction is open, as [user-instructions.md](../what-a-project-holds/user-instructions.md) holds.
