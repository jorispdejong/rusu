# Linear

This adds to [issues.md](issues.md), which holds what an issue is and who moves it. This file holds how that is done in Linear.

An agent works in Linear through the Linear MCP. The [project manual](../PROJECT.md) names the workspace and the team that hold the issues of the project.

## Statuses

A status in Linear belongs to a team. It has a name the team chose and a type Linear fixes. Two statuses of one team can share a type, so the type alone does not say which role a status plays.

The team has one status for each role of [issues.md](issues.md).

| Role            | Status          | Type      |
| --------------- | --------------- | --------- |
| Idea            | Ideas           | backlog   |
| Accepted        | Backlog         | unstarted |
| In progress     | In Progress     | started   |
| Ready           | Ready           | started   |
| In verification | In Verification | started   |
| Done            | Done            | completed |
| Dropped         | Canceled        | canceled  |
| Dropped         | Duplicate       | canceled  |

- **A status is set by its name.** `save_issue` takes a name or a type as `state`. A type picks one of several statuses, so the name is passed.
- **The statuses of the team are read before the first move of a session,** with `list_issue_statuses`. A role without a status is a broken setup. Tell the user, and move nothing to a status that stands in for it.
- **A duplicate is closed through `duplicateOf`,** which names the issue that keeps the problem.

## Writing an issue

- **Search first, with `list_issues` and its `query`.** The search matches titles and descriptions. Issues that are Canceled or Duplicate are left out of the match.
- **A new issue is created from the template `Issue` of the team.** The template holds the two parts of a description, What & why and Where it lives. Read it with `get_template`, fill it in, and pass both `template` and the filled `description` to `save_issue`. The description replaces the body of the template.
- **Linear applies a template only when an issue is created.** A rewrite of a description keeps the two headings by hand.
- **A missing template is a broken setup.** Tell the user, and write no issue without it.
- **The status is always passed on creation.** Without it the issue lands in the default status of the team, which is the status of no role in particular.
- **Where it lives is empty before pickup,** or holds the plan folders the writer thinks of as a hint.

## Relations

A related issue is linked with `relatedTo`, a blocking one with `blockedBy`, and a parent with `parentId`. Work that falls apart into several pieces is a parent issue with sub-issues.

## The name of an issue

An issue has an identifier of the team key and a number, such as `ENG-46`. The identifier is how the user names an issue to pick up, and how an agent reads it.
