# New project

A new project holds no work yet, so everything Rusu needs can be there from the first day.

## The engine comes in

An agent runs `rusu init` at the top of the project's repository. The command copies the engine of the newest version into the project: the front door, the manuals and the hooks. It writes the record, `_rusu/rusu.toml`, last. The record names the source and the version the project took.

A project with a record already holds Rusu, so `rusu init` refuses it. An install that stopped halfway has no record, so running the command again completes it.
