# Existing project

Rusu can be added to a project that already holds code, and the user has to know what that does and does not give them. Explain it, and let them decide. Install nothing before they have, also when they already asked you to add Rusu, because they may not know this.

## What to explain

Say it in your own words, and look at the project first so that you can say what it means for this one.

- **Adding Rusu is safe for the code.** It changes no code. It places the folder `_rusu/` and a few files outside it: `AGENTS.md`, `CLAUDE.md`, `.claude/settings.json`, which turns off the memory of Claude Code, and a git hook that runs after each commit. One that the project already holds is changed only together with the user.
- **It does not describe the code that is there.** Rusu works through plans that say what each part of a project is and why. After the install there is one blank plan. An agent can then write down what the project is, but not yet what its parts are.
- **Describing the existing code is manual work.** Rusu needs code that is split into clear parts, and the reasons behind it. Most projects that grew without Rusu lack both. Parts have to be pulled apart and reasons recovered, often from the user's memory. No command does this, and in a large project it is a lot of work.

## What the user can choose

- **Go on.** New work gets its plans from the start, and the existing code is described over time or not at all. Read [Install the command](/for-agents/install.md), then [New project](/for-agents/new-project.md). The install is the same.
- **Leave the project as it is.** Nothing was changed, so nothing has to be undone.
- **Start a new project with Rusu** and keep this one without it. Read [New project](/for-agents/new-project.md).
