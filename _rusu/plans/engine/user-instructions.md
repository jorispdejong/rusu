# User instructions

## What & why

Some of what an agent must remember is true for one user only, such as how that user wants an answer written. The project manual, the conventions and the plans are committed and shared. A fact about one user written there steers the agents of every other user wrong. The memory of an agent tool is never used in Rusu, so such a fact has no home.

The project instructions and the user instructions depend on each other. A convention of the project can rest on something that is true on one machine only, such as the browser binary that a Playwright convention expects in a per-machine cache. That fact about the machine has meaning only through the convention that uses it. The two are stated apart, and nothing ties one to the other.

Where each kind of fact about a project lives belongs to [self-maintenance](self-maintenance/README.md).

## Approach

The design is not settled. The user instructions are ignored by git by default.

The user gave a direction to design from, and said of it "I don't have it fully laid out".

- **What each side holds.** Project-specific things are "ways of working places or tools to consult and use but also information about the background of the project". User-specific things are "machine-specific ways of working" and "preferences in communication style". The user said "there is not a clear boundary between project and user instructions".
- **A `USER.md` beside `PROJECT.md`.** The user's intuition is "that agents.md should point to the recursive planning instructions the project.md file and an additional user.md file". `USER.md` is "roughly similar to the project.md file", "the summary and collection of all the things pertaining to the user instructions". What is worth detail "is in a separate folder, the same way that project.md points to conventions".
- **A tool one user has.** The user designs in paper.design first, and "other users in the project might not have paper MCP set up". So the flow is "when designing any UI use paper, if it is available, as per the user instructions".
- **A value one user holds.** A test user differs per developer. A convention on testing a real flow says that "the test user credentials must be fetched from the user instructions".

The user settled these.

- **The project states the need, and the user holds the answer.** A convention says what it needs from a user, such as a test user. The user instructions hold that user's value. The project never holds a user's value, and the user instructions never restate a rule of the project.
- **A user instruction wins over a project instruction.** The user said "User instructions win over project instructions, But then it needs to be clear that they are user instructions overriding project instructions and therefore temporary." An override is marked as one. The user said "What I want to avoid is that the project instructions get overwritten by temporary user instructions", and that this "is part of the self-maintenance that we then need to be clear on". An override has no marking and no mechanism of its own. The user said "the override could be much cleaner. In self-maintenance, we should simply explain how user and project instructions work as part of the whole", and "the crux here is to define the world in which the agent lives as opposed to a path to follow". So the manual of self-maintenance explains that the user instructions are specific to one user and the project instructions to the project, and how the two interact. An agent that keeps the instructions works out from that which side a statement belongs to.
- **Everything about a user lives inside the project, ignored by git.** A fact about the person, about the machine and about this user in this project share that one home. The user said "As a future step, we can think later about how new projects are set up and if we can reuse anything. But that is a future step, and definitely not for now."

## Steps

No steps yet.

## Open threads

- The words in which the manual of self-maintenance describes the two sides and how they interact.
- The default for a statement that could belong to either side.
- What sends an agent to read the user instructions.
- What a fresh clone holds in their place.
- A project's own value for one kind of work lives in the user instructions, such as the command that runs a script, a test account or the tracing settings. The templates of the library send such a value to the project manual. How the user instructions hold it, how a convention points at it, and what a second user of the project gets are part of the design.
- What a convention brings beyond its text, such as a staged-file rule, a check, a tool on the machine or access to an outside tool. Which of those the project holds and which the user holds, and who sets each up.
- How the project instructions and the user instructions weave together, so that a fact is easy to split between them and each side finds the other.
