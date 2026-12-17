# Reaching a machine

## What & why

The binary lives outside every repository, so a machine that works on a project needs it installed. A machine fetches it from the internet, and a binary that is not the published one runs with the rights of whoever installed it.

Keeping it current belongs to [self-update.md](self-update.md). Building and publishing it belongs to [release.md](release.md).

## Approach

A machine holds one binary, and it serves every project on that machine. It is the newest release, and a newer binary works on a project that records an older version.

Two install scripts sit beside the crate. Every release publishes both, and a machine fetches one from the newest release and runs it. So a change to a script reaches a machine only through a release, and never through a push to `main`. `https://rusu.app/install.sh` and `https://rusu.app/install.ps1` lead to them, as [app.md](../website/app.md) holds. The same files stand at `https://github.com/jorispdejong/rusu/releases/latest/download/`, for when the website is down. `install.sh` serves Linux, macOS and a POSIX shell on Windows. `install.ps1` serves PowerShell on Windows. Both do the same things in the same order.

- They pick the archive of the machine by its system and its chip.
- They download the archive and `checksums.txt` from the newest release. A version as the first argument selects that release.
- They verify the archive against its line in `checksums.txt`, and stop when the line is missing, the checksum differs, or the machine has no tool to compute one. An unverified binary is never installed.
- They unpack the binary into `~/.rusu/bin`. `RUSU_INSTALL_DIR` names another folder.
- They print the version the installed binary reports.

The newest release is reached through the address GitHub redirects to its latest release. So a script calls no API and meets no rate limit.

`install.ps1` adds the folder to the `PATH` of the user when it is not there. `install.sh` edits no shell file. It prints the folder when the `PATH` lacks it.

A machine that works on a project has `rusu` installed and on its `PATH`. Installing it is a small task, so nothing fetches a missing binary. A git hook that finds no binary says so, as [git/hooks.md](../engine/recursive-planning/git/hooks.md) states.

## Steps

- [x] The two install scripts

## Open threads

- The macOS binary is unsigned, and macOS may refuse to start a downloaded one.
