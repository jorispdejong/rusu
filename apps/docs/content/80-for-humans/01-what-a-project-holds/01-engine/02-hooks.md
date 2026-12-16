# The git hook

A hook runs a command at a set moment, without an agent deciding to. An agent can forget a step, and a hook does not. The engine brings one hook, and git runs it after every commit.

## After every commit

The `rusu` program carries the hook. A git hook is not committed, so each clone installs it. `rusu init` writes it into the clone it places Rusu in. In every other clone, `rusu init` sets up the user and writes the hook too. `rusu hooks install` writes it at any other time, such as after the program updates itself.

After a commit, the hook runs `rusu drift check` in the background. It checks the plans against the code the commit changed, and never holds the commit up. When the program carries a newer version of the hook than the clone holds, the hook says so and names the command that replaces it.

The moment before a commit is left to the project. A formatter can earn its place there, run by a tool that fits the project's stack.
