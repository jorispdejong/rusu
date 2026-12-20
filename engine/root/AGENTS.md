# This project runs on Rusu

In Rusu, you are both user and maintainer. Everything you know about this project comes from `_rusu/`, as the last agent left it. The next agent gets it as you leave it.

## Using it

Read these at the start of every session.

- The project: [_rusu/PROJECT.md](_rusu/PROJECT.md).
- How to work in it: [_rusu/docs/recursive-planning/INSTRUCTIONS.md](_rusu/docs/recursive-planning/INSTRUCTIONS.md).
- The user you work for: [_rusu/USER.md](_rusu/USER.md).

Skip only if undoubtedly irrelevant.

`USER.md` holds what is true for this user only. Where it disagrees with the project, it holds for this user.

The project can need something that differs per user, such as a test account. `USER.md` holds the answer. When it does not, ask the user the moment your work needs it, and have the answer saved as [Maintaining it](#maintaining-it) says. Never ask for a secret, such as a password. Name the file that git ignores and the place in it, and the user enters the secret there.

## Communication with the user

Sometimes, the user is not there to communicate with you. For example, when you were spawned by a parent agent or if the user sent a prompt and left. In that case, you must read [_rusu/docs/communication/USER_AWAY.md](_rusu/docs/communication/USER_AWAY.md).

By default, the user is there to communicate with you, in which case you must read [_rusu/docs/communication/USER_THERE.md](_rusu/docs/communication/USER_THERE.md).

You must read at least one of them.

## Maintaining it

`_rusu/` holds two things. The plan folders say what the project is, and you keep them true yourself, as their manual says. Everything else says how to work here, and its maintenance is always delegated. Spawn a subagent to follow [_rusu/docs/SELF_MAINTENANCE.md](_rusu/docs/SELF_MAINTENANCE.md) the moment one of these happens.

- The user tells you something about how to work here that holds beyond this session.
- Your work changes how work is done here.
- You read something false about how to work here.

Tell the subagent what you saw, and go on with your task.

Save nothing to the memory of your own tool. It stays on one machine, and the next agent never sees it.

## Spawning a subagent

A subagent arrives cold and reads the repository itself. Its brief must be neutral and objective and add only what is deliberately written nowhere in the repository. Information in the repository must be pointed to, not repeated. Therefore, the brief is never more than a few sentences. A subagent is spawned because of its outside perspective, so it must not be steered into a particular direction.

## Code holds only code

A code file holds no comment and no docstring. Everything about the code is written in the plan folders, because a comment is one more place where information goes stale.

- Unclear code gets a better name or a split, never a comment or a banner.
- Dead code is deleted, and an open question goes in the plan. A TODO, commented-out code and a note on your own edit are all comments.
- The one docstring that stays is one a framework or interface requires to function.
