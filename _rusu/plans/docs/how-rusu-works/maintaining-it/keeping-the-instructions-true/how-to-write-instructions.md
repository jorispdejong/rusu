# How to write instructions

## What & why

An instruction is read by an agent that knows nothing and wants to keep moving. An instruction that is written poorly is skipped or misread, and the way of working it states is lost. This plan holds the page at `/how-rusu-works/maintaining-it/keeping-the-instructions-true/how-to-write-instructions`, from `content/80-how-rusu-works/03-maintaining-it/02-keeping-the-instructions-true/01-how-to-write-instructions.md`. The manual it explains is `engine/docs/HOW_TO_WRITE_INSTRUCTIONS.md`. When an agent changes the instructions is held by [overview.md](overview.md).

## Approach

The page shows the two ideas the manual builds on: a manual is a box and not a path, and its reader arrives cold. Its reader knows the terms of the pages before it, among them the subagent of self-maintenance, `testing.md` as a convention, a rule as a line in a file, and rewriting a rule in place.

The page has two figures, each under a heading of its own. They live in `src/visual/pages/how-rusu-works/maintaining-it/keeping-the-instructions-true/how-to-write-instructions/`. They draw the row of a rule from the folder of [overview.md](overview.md). The rest of the manual, the home of a fact, who decides, the parts of a rule, staying true and the prose, is named by the prose of the page and has no figure.

### A box, not a path

The figure draws the contrast the manual argues by, as [docs-ui.md](../../../../../conventions/docs-ui.md) allows. On the left a manual for refunds is three numbered stones on a dotted line: "open the refund", "refund the card", "send the email". `e41b` walks them to the last one. A dashed coral case, "a partial refund", pops beyond the last stone with a sign of what is stale, and the path ends there. On the right the same manual is a box with a thick cyan wall, the colour of the project. Its rules are pills on the wall: "never more than paid", "store credit only" and "tested with the test card". `3c9e` enters the box and moves freely. It meets the same case inside the walls, the case turns into a held card, and a check pops. At rest `e41b` stays stuck at the end of the path, and `3c9e` circles inside the box.

The wide composition sets the path on the left and the box on the right. The phone composition stacks the path above the box.

**New:** a manual as a world whose rules are walls.

### Written for a cold reader

A subagent, `8c21`, stands by a note of its session: "the user: a real card got charged" and "the user: use the test card". It types a rule into `testing.md`, "refunds are tested as discussed". It reads the rule cold, as the next agent will: the session fades, "as discussed" turns coral, and a sign of what is stale pops. It rewrites the rule to stand alone, "refunds use the test card", and types the reason under it, "because a real card gets charged". Then `e41b` arrives, reads only `testing.md`, and a check pops. At rest agent after agent arrives and reads only `testing.md`, while the session stays faded.

The wide composition sets the session on the left and `testing.md` in the middle, with the reader on the right. The phone composition stacks the session above the file.

**New:** the cold reader, a rule that stands alone with the reason that names what breaks, the cold read as the check.

The figures hide their narrated line.

## Steps

- [x] Write the page.
- [x] Build the figures of the page.
- [ ] The user reviews the figures.

## Open threads

No open threads yet.
