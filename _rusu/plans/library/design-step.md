# Design step

## What & why

A project that draws screens wants a rule that a screen is researched and drawn before it is built. Most such projects want much the same rule, and each one writes it from nothing. The rule as one project states it names the design tool, the app and the files of one team, so it fits no other project.

How an agent works in one design tool, and which design tools the library covers, belongs to [templates.md](templates.md).

## Approach

The rule stands inside the template of each design tool, and no general template holds it. Paper is the design tool the library covers, so `paper` holds the rule. A template for a second design tool states the rule again in its own words. A project without a design tool gets no design step from the library.

### What the rule holds

The projects that already draw first agree on this, so the template of every design tool holds it.

- A change to what a screen looks like or how it behaves is designed before it is built. A code change that leaves every screen looking and behaving the same needs no design.
- An agent that cannot reach the design tool skips the step, and the change goes straight to code.
- The part is searched for among the existing designs first, and every part is drawn in one place.
- A drawing that no longer matches the code is redrawn from the code before a design starts on it.
- The maker reviews the finished design once before any code is written.
- A plan names no design file, page or board, because a design changes without a commit.

Research comes before drawing, for a part that respected products already solve well. The template also holds how such a part is researched and where the research is kept. A novel or trivial part is not researched, because no product shows how it is done or it has nothing to teach.

An agent that never opens the template can still build a screen that nobody designed. So the first of these rules is stated in full in the project manual of a project that takes the template. The template names this itself, so the agent that takes it adds the rule there, as [conventions.md](../engine/project-instructions/conventions.md) holds for such a rule.

The projects differ on these, and the template takes one side, as [templates.md](templates.md) holds for a matter of choice.

- **The yes of the user.** A design waits for a yes only when the plan of the work says so.
- **The sizes.** A board is as wide as its part renders.
- **The states.** Every state a part takes is drawn, also the empty one and the error.

## Steps

- [x] The rule inside the template of Paper, with its table in the index

## Open threads

No open threads yet.

## Supporting docs

- Before changing the rule or writing the template of another design tool, read [design-rules-of-projects.md](_docs/design-rules-of-projects.md), which holds what the projects share and where they differ.
