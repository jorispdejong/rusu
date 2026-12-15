# Entry files

## What & why

An agent starts a session knowing nothing of Rusu, and it reads only what its own tool loads. Each agent tool looks for its entry file and its hooks in a place of its own. So one tool can start a session inside the system while another starts outside it.

## Approach

`AGENTS.md` at the root is the entry file. It is the same in every project, so it holds only what is true of Rusu in any project. It speaks to the agent that reads it.

- **It opens on what Rusu is to that agent.** The agent is both the user of `_rusu/` and its maintainer.
- **Using it** sends every session to the project manual, to the agent manual and to `USER.md`. It states that `USER.md` holds over the project for its user, and what an agent does when the project needs an answer `USER.md` lacks. `USER.md` can be absent, so the rule is here and not in that file. [user-instructions.md](user-instructions.md) owns both rules.
- **Maintaining it** splits `_rusu/` in two. The agent keeps the plan folders true itself. Everything else says how to work in the project, and its maintenance is always delegated. The section names the moments at which the agent spawns a subagent for it. It also states that nothing is saved to the memory of the agent's own tool. [self-maintenance](self-maintenance/README.md) owns both rules.
- **The rules an agent on any work can break** are stated in full. They are how a subagent is briefed and that a code file holds only code.

A session-start hook copies `AGENTS.md` over `CLAUDE.md`. One of the agent tools reads `AGENTS.md` only when no `CLAUDE.md` exists. So `AGENTS.md` is the source, and the copy is never edited. `CLAUDE.md` is committed. When `AGENTS.md` is missing, the hook says so and names the file to fix.

A prompt hook tells the agent, before it writes code, to read the project manual and to follow its rules and conventions.

Both hooks are stated once per agent tool, in `.claude/settings.json` and in `.codex/hooks.json`.

`.claude/settings.json` also sets `autoMemoryEnabled` to false. That tool offers its own memory to the agent in every session, and the setting takes the offer away. The other tool keeps its memory off unless a user turns it on, so its files hold no such setting.

The source of these files is the folder of the engine that mirrors the root of a project.
