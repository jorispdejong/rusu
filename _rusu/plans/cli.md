# Command line tool

Part of [Rusu](README.md).

## Scope

The way a project receives the engine and keeps it current. This covers the first install, a later update, and the install of Rusu into its own repository.

## What exists

The installed copy of the engine in this repository is made by hand, by copying `engine/` to `_rusu/engine/` and the root files to the root. An engine edit reaches the installed copy only when someone copies it again, and that happens only when the user asks for it.

## What is missing

A way to put the engine into a project that is not this repository. A source for the files a new project starts with, which are the blank project manual, the setup manual and the blank root plan. [engine/project-manual.md](engine/project-manual.md) says what the first two are. A way to tell whether an installed copy is behind the source. A way to take a template from the library into a project.

## Approach

TBD.

## Steps

No steps yet.

## Open threads

- Whether a project starts with a command line tool or a one-line download.
- The entry file and the hook files at the root hold a project's own lines beside the engine's. An install has to keep them.
- Whether this repository installs its own engine on each change or on a release, once a command does the copy.
