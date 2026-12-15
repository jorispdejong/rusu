# Entry files

## What & why

An agent starts a session knowing nothing of Rusu, and it reads only what its own tool loads. Each agent tool looks for its entry file by a name of its own. So one tool can start a session inside the system while another starts outside it. A tool can also offer the agent a memory of its own, which stays on one machine where the next agent never sees it.

## Approach

`AGENTS.md` at the root is the entry file. It is the same in every project, so it holds only what is true of Rusu in any project. It speaks to the agent that reads it.

- **It opens on what Rusu is to that agent.** The agent is both the user of `_rusu/` and its maintainer.
- **Using it** sends every session to the project manual, to the agent manual and to `USER.md`. It states that `USER.md` holds over the project for its user, and what an agent does when the project needs an answer `USER.md` lacks. `USER.md` can be absent, so the rule is here and not in that file. [user-instructions.md](user-instructions.md) owns both rules.
- **Maintaining it** splits `_rusu/` in two. The agent keeps the plan folders true itself. Everything else says how to work in the project, and its maintenance is always delegated. The section names the moments at which the agent spawns a subagent for it. It also states that nothing is saved to the memory of the agent's own tool. [self-maintenance](self-maintenance/README.md) owns both rules.
- **The rules an agent on any work can break** are stated in full. They are how a subagent is briefed and that a code file holds only code.

`CLAUDE.md` at the root holds one line, `@AGENTS.md`. Claude Code loads `CLAUDE.md`, and the line makes it load `AGENTS.md` too. Codex loads `AGENTS.md` itself. So `AGENTS.md` is the one file that holds the entry, and every tool reads the same text. A project may keep lines of its own in `CLAUDE.md` beside the import. How an install and an upgrade treat a `CLAUDE.md` the project already holds belongs to [first-install.md](../install/first-install.md) and [upgrade.md](../install/upgrade.md).

`.claude/settings.json` sets `autoMemoryEnabled` to false and holds nothing else. Claude Code offers its own memory to the agent in every session, and the setting takes the offer away. Codex keeps its memory off unless a user turns it on, so only Claude Code needs the setting.

The source of these files is the folder of the engine that mirrors the root of a project.
