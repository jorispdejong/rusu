# User instructions

## What & why

Some of what an agent must remember is true for one user only, such as how that user wants an answer written. The project manual, the conventions and the plans are committed and shared. A fact about one user written there steers the agents of every other user wrong. The memory of an agent tool is never used in Rusu, so such a fact has no home.

The project instructions and the user instructions depend on each other. A convention of the project can rest on something that is true on one machine only, such as the browser binary that a Playwright convention expects in a per-machine cache. That fact about the machine has meaning only through the convention that uses it. The two are stated apart, and nothing ties one to the other.

Where each kind of fact about a project lives belongs to [self-maintenance](self-maintenance/README.md).

## Approach

TBD. The user instructions are ignored by git by default.

## Steps

No steps yet.

## Open threads

- Where the user instructions live, and what sends an agent to read them.
- Whether a fact that is true on one machine only, such as a local path or an installed tool, has the same home.
- What a fresh clone holds in their place.
- A project's own value for one kind of work lives in the user instructions, such as the command that runs a script, a test account or the tracing settings. The templates of the library send such a value to the project manual. How the user instructions hold it, how a convention points at it, and what a second user of the project gets are part of the design.
- What a convention brings beyond its text, such as a staged-file rule, a check, a tool on the machine or access to an outside tool. Which of those the project holds and which the user holds, and who sets each up.
- How the project instructions and the user instructions weave together, so that a fact is easy to split between them and each side finds the other.
