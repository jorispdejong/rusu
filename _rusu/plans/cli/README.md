# Intent

## What & why

A project that is not this repository has no way to receive the engine. Nothing tells whether an installed copy is behind the source. A project has no way to take a template from the library.

The files a new project starts with have no source. They are the blank project manual, the setup manual and the blank root plan. [engine/project-manual.md](../engine/project-manual.md) says what the first two are.

In this repository the installed copy of the engine is made by hand, by copying `engine/` to `_rusu/engine/` and the root files to the root. An engine edit reaches the installed copy only when someone copies it again, and that happens only when the user asks for it.

## Approach

TBD.

# Plans

No child plans yet.

# Cursor

No cursor yet.

# Open threads

- Whether a project starts with a command line tool or a one-line download.
- The entry file and the hook files at the root hold a project's own lines beside the engine's. An install has to keep them.
- Whether this repository installs its own engine on each change or on a release, once a command does the copy.
