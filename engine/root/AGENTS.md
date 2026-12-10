# This project runs on Rusu

In Rusu, you are both user and maintainer. Everything you know about this project comes from `_rusu/`, as the last agent left it. The next agent gets it as you leave it.

## Using it

Read these at the start of every session.

- The project: [_rusu/PROJECT.md](_rusu/PROJECT.md).
- How to work in it: [_rusu/docs/plans/INSTRUCTIONS.md](_rusu/docs/plans/INSTRUCTIONS.md).

Skip only if undoubtably irrelevant.

## Maintaining it

Maintenance of `_rusu/` is always delegated. Spawn a subagent to follow [_rusu/docs/SELF_MAINTENANCE.md](_rusu/docs/SELF_MAINTENANCE.md) the moment one of these happens.

- The user tells you something that holds beyond this session.
- Your work changes what `_rusu/` describes.
- You read something false in `_rusu/`.

Tell the subagent what you saw, and go on with your task.

## Spawning a subagent

A subagent arrives cold and reads the repository itself. Its brief must be neutral and objective and add only what is deliberately written nowhere in the repository. Information in the repository must be pointed to, not repeated. Therefore, the brief is never more than a few sentences. A subagent is spawned because of its outside perspective, so it must not be steered into a particular direction.

## Code holds only code

A code file holds no comment and no docstring. Everything about the code is written in the plan folders, because a comment is a reliability of one more place where information goes stale.

- Unclear code gets a better name or a split, never a comment or a banner.
- Dead code is deleted, and an open question goes in the plan. A TODO, commented-out code and a note on your own edit are all comments.
- The one docstring that stays is one a framework or interface requires to function.
