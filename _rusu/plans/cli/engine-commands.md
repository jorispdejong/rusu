# Engine commands in the binary

## What & why

The commands of the engine are Python scripts under `engine/scripts/`, and the binary is Rust. The two do not meet. A project needs `uv` and an interpreter for every commit, while the binary that serves the project sits beside them and carries none of the commands.

A move one command at a time leaves the manuals, the hooks and the install pointing at two toolings at once. A move without a fixed shape gives every command its own way to read a file, call git and report.

This plan holds the move alone. What a command does belongs to the plan of its concern under [engine/recursive-planning/](../engine/recursive-planning/README.md), and that plan covers the code of the command. This plan is removed when its steps are done.

## Approach

### The Python is the specification

Each Python module is ported with its behaviour unchanged, apart from what this plan names. Each Python test has a Rust test that checks the same behaviour. The wording of a message may follow the new command names.

### Dependencies

The crate keeps its rule of [command.md](command.md) and uses the standard library alone. The scripts need three things the standard library lacks.

- **JSON.** The crate holds its own reader and writer. The writer prints an indent of two spaces, the keys in the order given, characters outside ASCII as they are, and a line feed at the end.
- **TOML.** The crate holds a reader for the part of TOML that `_rusu/project.toml` uses. That part is the array of tables, a string in double or single quotes, and an array of strings.
- **The `files` of a staged-file rule is a glob.** A regular expression needs an engine the standard library lacks. Every rule in use selects by the ending of a file name.

A glob without a slash is matched against the file name. A glob with a slash is matched against the path from the repository root. `*` matches any run of characters inside one path segment. `**` matches any run of characters, slashes included. `?` matches one character that is not a slash. Every other character matches itself.

A `files` that holds a backslash, starts with `^` or ends with `$` is a regular expression of a project that predates the glob. The rule is refused with its name, because read as a glob it selects nothing and the rule stops running without a sign.

### Names

A command of the engine takes a noun for its concern and then a verb, as [command.md](command.md) states.

| Python script          | Command of the binary  |
| ---------------------- | ---------------------- |
| `add_to_coverage`      | `rusu coverage add`    |
| `remove_from_coverage` | `rusu coverage remove` |
| `set_boundary`         | `rusu boundary set`    |
| `run_coverage`         | `rusu drift check`     |
| `find_plans`           | `rusu plans find`      |
| `cleanup_status`       | `rusu cleanup status`  |
| `mark_cleaned`         | `rusu cleanup mark`    |
| `doc_lint`             | `rusu cleanup lint`    |
| `install_hook`         | `rusu hooks install`   |
| `format_staged`        | `rusu hooks format`    |

The arguments and flags of a command stay as the script has them. A message that names a script names the command instead.

### Results

A command returns the text it prints, or an error. Some commands complete and still report something to act on, such as drift or a broken link. Such a command returns its text as findings. The binary prints findings to standard output without a prefix and exits with one.

A command that prints nothing prints no empty line.

A command that fails prints `rusu: <message>` to standard error, where the script prints `error: <message>`.

### The shape of the code

The commands of the plan system are modules under `cli/src/plans/`, and the hook commands are modules under `cli/src/hooks/`. Each command is one module with a `run` function. The code several commands share sits beside them: git access, path resolution, the JSON reader and writer, the files of the plan tree, the plan argument and the history of a commit range.

A command receives the folder it starts from as an argument and never reads the current directory of the process. So the tests of the crate run side by side in one process.

A path is compared in its real form, with every symbolic link followed. The repository root that git names and a path argument both go through the same function. A path that exists nowhere takes the real form of its nearest folder that exists.

The sources of the two git hooks sit beside the hook commands, and the binary carries them. `rusu hooks install` writes them from the binary. The hooks call `rusu`, and the `uv` cache probe of the post-commit hook goes with the call to `uv`.

The tests sit in `cli/tests/`, one file per group of commands, and share one helper module that builds a git repository in a temporary folder. A test that runs a hook script is built on Unix alone.

### The order

The move is made beside the Python, and the switch is one change.

1. **The foundation.** The shared code, the dispatch of every command, the usage and one whole command, `rusu plans find`. Every other command is a module that refuses with its usage.
2. **The groups, side by side.** Each group is worked on a branch of its own, in a working tree of its own, and merged with a merge commit. A group writes its own modules and its own test file and nothing else. So two groups never write one file.
    - Coverage: `rusu coverage add`, `rusu coverage remove`, `rusu boundary set`.
    - Drift: the detector, the drift report and `rusu drift check`.
    - Cleanup: the ledger, `rusu cleanup status`, `rusu cleanup mark`, `rusu cleanup lint`.
    - Hooks: the staged-file rules, `rusu hooks format`, `rusu hooks install` and the two hook scripts.
3. **The switch.** It has three parts, and no two of them write one file.
    - The manuals. Every manual under `engine/docs/`, every prompt under `library/prompts/` and the `README.md` at the repository root name the commands of the binary. A command runs from any folder of the repository, so no manual sends an agent to the scripts folder. What a manual says about `uv`, a Python environment or the tests of the scripts goes. The manual that describes a staged-file rule describes `files` as a glob.
    - The install and the upgrade. A version of the engine holds its manuals and may hold a scripts folder. The install places what the version holds. An upgrade to a version without a scripts folder removes the files of the one a project holds, and leaves what tools wrote there.
    - The removal of `engine/scripts/`.
4. **The plans.** Each plan that describes a script describes the Rust module, and its coverage points there. The drift the move left is reconciled with it. This step carries the following.
    - [scripts.md](../engine/recursive-planning/scripts.md) gives way to `shared-code.md` beside it, which states the shared code of the commands as the crate holds it. That file sits in the working tree, drafted and not committed.
    - A plan that covered a Python module covers the Rust module of the same concern, with its test file. The history of a commit range stays with the drift plan. The hook scripts stay with the plans that held them.
    - [command.md](command.md) takes the section Results of this plan, the two folders of modules, and the helper that dispatches a group and reads the flags of a command.
    - The plan of the staged-file rules takes the glob of the section Dependencies, the TOML reader and the refusal of a regular expression.
    - The post-commit hook runs when the repository holds `_rusu/plans/`.
    - `rusu hooks install` returns its text when it is done. So when the second hook is refused, the line on the first hook is not printed, while its file is written.
    - Two faults came over from the scripts unchanged, and each is an open thread of the coverage plan. A file refused only because an exclude covers it gets a `rusu boundary set` line without a flag. `rusu coverage add <plan.md> .` covers the files under `_rusu/` too, because only a path that itself sits inside `_rusu/` is refused.
    - This plan is removed last, with its line in the README, and the last step of [command.md](command.md) is done.

Coverage is stamped once, on `main`, after the last merge. A branch of a group carries no stamp, because two branches that stamp one folder both write its `coverage.json`.

The `_rusu/` folder of this repository is an installed copy. It runs the Python scripts until the engine is installed again, and its `_rusu/project.toml` keeps a regular expression in `files` until then.

## Steps

- [x] The foundation
- [x] The coverage group
- [x] The drift group
- [x] The cleanup group
- [x] The hooks group
- [x] The switch of the manuals
- [x] The switch of the install and the upgrade
- [x] The removal of `engine/scripts/`
- [ ] The plans and their coverage brought to the Rust modules
- [ ] The engine installed again in this repository, with `files` as a glob in `_rusu/project.toml`

## Open threads

- Whether the tests that run a hook script pass on Windows, where the release runs the tests of the crate.
