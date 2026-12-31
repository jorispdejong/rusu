# The example and its parts

## What & why

The figures of the section follow one project from page to page. A reader recognizes a part only when it has the same name, the same place in the project and the same look in each figure. This plan holds the project those figures share and the parts they draw it with. The plan of a page holds what its figures do with them. [figure-kit/](../site/figure-kit/README.md) holds the drawings that belong to no example, such as a file or a plan tree.

## Approach

The names, the nesting, the order and the labels of the example come from one module, so they stay the same on every page. It also holds the names of the agents that walk the route of a figure one after another. The lines that name a convention come from one place too. A figure adds the positions. A figure that follows one agent also names that agent itself, by the rule of the [README](README.md).

- **The project's own work** holds the group `website/` with sign-in and account, and the group `payments/` with refunds.
- **The plan tree** nests the same way. `README` stands at the root, with a plan per group under it and a plan per part under the plan of its group.
- **The line of a convention** names the moment to read it. The lines are "when testing a flow, read testing.md", "when tracking work, read issues.md" and "when releasing, read release.md".

### The parts

- **A group of the work** is a box in a light tint of the project's colour, with its name and a slash at the left.
- **A piece of the work** is a small chip with a bar in the colour of its owner. A chip of something outside the project is dashed and stands without the bar.
- **An instruction** is a flat block in a tint of its owner's colour, with its name in the middle. The name of a file is set in the code typeface, and any other name in the text typeface.
- **The project's own work** stands in a box in the lightest tint of the project's colour. The box carries the name code, or no name.
- **The outline of a group** is a dotted line with a label on its top edge. The line and the label share the colour of their owner, which is the engine, the project, the user or the agent. The plan folders belong to the project, so their outline has its colour.
- **A note** stands beside a part and says one thing about it. A note may pop at its step and leave after it.
- **The outline of a user** is the outline of a group in the colour of the user, named after that user. The user stands with it, and it holds the block `USER.md`. A note says that git ignores it, or who it is for. The figure sets where each stands and adds what the user has written down.
- **The chat bubble** is the message of one side in a chat. A bubble of the user is solid ink with light text. A bubble of the agent is a coral tint in a coral line.
- **A choice in the chat** is a bubble of the agent with a title, an optional question and one row per option. Each option stands behind an open circle. Once the user has picked, the picked options get a check and the others fade.

Each part gives the size of its corner. A flash or a sweep over a part takes exactly the corner of the part, so it always fits.

The parts also give the place where an agent stands beside a command chip.

### What happens to a part

- **A part that is added or changed** pops at its step, with a mint flash around it. At every other step it stands still.
- **A part that is kept true** changes at two arrivals of an agent. At the first it falls behind, and at the second it is brought back. When it falls behind, it gets a dashed coral outline and the mark for out of date. Two edits that conflict get the same outline. When it is brought back, it flashes in mint and the mark turns to a check. In a figure that does not move, it shows the check.
- **An agent that keeps several parts true** goes from its home to the right of each part in turn, and returns home after each one.

## Steps

- [x] Build the example and the parts shared by the figures of the section.

## Open threads

No open threads yet.
