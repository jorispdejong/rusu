# Versions

## What & why

A project holds a copy of the engine. The copy carries neither its version nor the place it came from. So a project cannot tell whether a newer version exists. An upgrade then has no starting point to compare from.

Producing a release belongs to [release.md](../cli/release.md).

## Approach

### A version

A version is three numbers, such as `0.4.0`. It is ordered by number and never by text, so `0.10.0` is newer than `0.9.0`. A leading zero, a fourth number and a suffix such as `-beta.1` make a text no version.

In the source, a version is a tag made of `v` and the version, such as `v0.4.0`. Every other tag is ignored.

### The record

A project records what it holds in `_rusu/rusu.toml`. The file has two lines, each a key and a quoted value.

- **`source`** is the address of the Rusu repository, as git reads it. It is a local path or a URL.
- **`version`** is the version the project took. A project only ever holds a numbered release, so a branch or a commit is never recorded.

A command finds the record by walking up from the current folder. A folder with no record above it is not a project. A line that breaks the format or holds another key is refused with its line number. An empty line is skipped. A record that lacks one of the two values is refused. A backslash or a quote inside a value stands behind a backslash. The record is written to a sibling temporary file and moved into place.

### The check

`rusu upgrade --check` takes the newest version of the source, as [source.md](source.md) holds. It prints one line. The line says the project is up to date, or it names the newer version beside the recorded one. The command writes nothing.

`--source <address>` checks another source than the recorded one.

When the binary is older than the version the project records, the check adds a line that says so and names `rusu self update`. A command that would place a version newer than the binary is refused with the same advice, as [first-install.md](first-install.md) and [upgrade.md](upgrade.md) hold.
