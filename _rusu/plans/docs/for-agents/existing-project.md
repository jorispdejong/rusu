# Existing project

## What & why

Code that grew without Rusu gets little from an install alone. A user who asks for Rusu may not know this. This plan holds the page an agent reads before it installs Rusu in a project that holds code. How a person is told about existing projects is held by [existing-project.md](../for-humans/add-to-project/existing-project.md).

## Approach

The page stands at `/for-agents/existing-project`. The agent explains and the user decides. Nothing is installed before that decision, even when the user already asked for Rusu. The page gives the agent the facts below to explain in its own words. The agent looks at the project first, so it can say what each fact means for this one.

- `rusu init` works in a project that holds code, and leaves the code unchanged. The page names the files it places outside `_rusu/`, and says that one of them turns off the memory of Claude Code. Which files these are is held by [first-install.md](../../install/first-install.md). It also holds how a file that the project already has is settled with the user.
- The install leaves the existing code undescribed. The plans start as one blank root plan.
- The existing code lacks what Rusu requires of it, as the [existing-project.md](../for-humans/add-to-project/existing-project.md) of For humans holds. Adding what is missing is manual work that no command does.
- The user can go on, leave the project as it is, or start a new project with Rusu and keep this one without it. When they go on, new work gets its plans from the start. The existing code is described over time or not at all.

A user who goes on gets the same install as a new project, so the page then leads to [Install the command](install.md) and to [New project](new-project.md).

## Steps

- [x] Design and write the page.

## Open threads

No open threads yet.
