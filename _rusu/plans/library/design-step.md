# Design step

## What & why

A project that draws screens wants a rule that a screen is researched and drawn before it is built. Most such projects want much the same rule, and each one writes it from nothing. The rule as one project states it names the design tool, the app and the files of one team, so it fits no other project.

How an agent works in one design tool, and which design tools the library covers, belongs to [templates.md](templates.md).

## Approach

The design step is offered as a template of the library. The form of it waits for q-eb08, and each answer leads to a different set of files.

- **Research and drawing apart.** One template holds the research and one holds the drawing. A template per design tool adds to the one on drawing.
- **One general template.** It holds both, and a template per design tool adds to it.
- **Only per design tool.** The rule stands inside the template of each tool. It then waits for a design tool among the answers to q-b681, and without one the library offers no design step.

### What the rule holds

The projects that already draw first agree on this, so it holds in every form.

- A change to what a screen looks like or how it behaves is designed before it is built. A code change that leaves every screen looking and behaving the same needs no design.
- An agent that cannot reach the design tool skips the step, and the change goes straight to code.
- The part is searched for among the existing designs first, and every part is drawn in one place.
- A drawing that no longer matches the code is redrawn from the code before a design starts on it.
- The maker reviews the finished design once before any code is written.
- A plan names no design file, page or board, because a design changes without a commit.

Research comes before drawing, for a part that respected products already solve well. A novel or trivial part is not researched, because no product shows how it is done or it has nothing to teach.

An agent that never opens the template can still build a screen that nobody designed. So the first of these rules is stated in full in the project manual of a project that takes the template, as [conventions.md](../engine/project-instructions/conventions.md) holds for such a rule.

Whether a design waits for a yes of the user, at which sizes it is drawn and which states it covers differ per project. They are matters of choice, so the answer to q-2adf in [templates.md](templates.md) decides how the template treats them.

## Steps

- [!] The form of the template, awaiting answer to q-eb08
- [!] The text of the template and its table in the index, awaiting answers to q-eb08 and q-2adf

## Open threads

No open threads yet.

## Supporting docs

- Before writing the template, read [design-rules-of-projects.md](_docs/design-rules-of-projects.md), which holds what the projects share and where they differ.
