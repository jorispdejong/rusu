# Entry files

## What & why

An agent starts a session knowing nothing of Rusu, and it reads only what its own tool loads. Each agent tool looks for its entry file by a name of its own. So one tool can start a session inside the system while another starts outside it. A tool can also offer the agent a memory of its own, which stays on one machine where the next agent never sees it.

## Approach

`AGENTS.md` at the root is the entry file. It is the same in every project, so it holds only what is true of Rusu in any project. It speaks to the agent that reads it.

- **It opens on what Rusu is to that agent.** The agent is both the user of `_rusu/` and its maintainer.
- **Using it** sends every session to the project manual, to the agent manual and to `USER.md`. It states that `USER.md` holds over the project for its user, and what an agent does when the project needs an answer `USER.md` lacks. `USER.md` can be absent, so these rules stand here and not in that file. [user-md.md](user-instructions/user-md.md) owns both rules.
- **Asking the user** holds the rules that must hold before an agent knows it is asking: what is the user's, that presence is declared, which manual to read, and that an unanswered question blocks the work that hangs on it. [asking.md](communication/asking.md) owns them.
- **Maintaining it** splits `_rusu/` in two. The agent keeps the plan folders true itself. Everything else says how to work in the project. Its maintenance is always delegated. The section names the moments at which the agent spawns a subagent for it. It also states that nothing is saved to the memory of the agent's own tool. [self-maintenance](self-maintenance/README.md) owns both rules.
- **The rules that any work can break** are stated in full. These are how a subagent is briefed and that a code file holds only code.

`CLAUDE.md` at the root holds one line, `@AGENTS.md`. Claude Code loads `CLAUDE.md`, and the line makes it load `AGENTS.md` too. Codex loads `AGENTS.md` itself. So `AGENTS.md` is the one file that holds the entry, and every tool reads the same text. A project may keep lines of its own in `CLAUDE.md` beside the import. How an install and an upgrade treat a `CLAUDE.md` the project already holds belongs to [first-install.md](../install/first-install.md) and [upgrade.md](../install/upgrade.md).

`.claude/settings.json` holds one setting, `autoMemoryEnabled` set to false. Claude Code offers its own memory to the agent in every session. The setting takes that offer away. Codex keeps its memory off unless a user turns it on, so only Claude Code needs the setting.
