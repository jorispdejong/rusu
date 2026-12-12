# Rust Best Practices

These rules hold for all Rust code in the project, which is the crate in `cli/`. The crate builds the `rusu` binary. Its tests run in parallel threads of one process, and some of its commands run inside git hooks.

Read [cli/command.md](../plans/cli/command.md) before you add or change a command. It states how a command is laid out as a module, how it is dispatched and how it reports its result.

## The crate

- **The crate depends on nothing beyond the standard library.** A parser or a hash the crate needs is written inside it, as JSON, TOML and SHA-256 already are. "One small crate from crates.io saves a day" is still a dependency. The plan in [cli/command.md](../plans/cli/command.md) is where that changes, and a change there is a decision for the user.
- **`main.rs` only turns the result of `rusu::run` into output and an exit code.** Every other line sits in the library, because a test in `cli/tests/` reaches only the library.
- **Only `main.rs` decides the exit code.** No code calls `std::process::exit`.
- **A module that holds child modules is a folder with a `mod.rs`,** as `hooks/` and `plans/` are. A module without children is one file named after its concern.
- **No command reads or changes the state of the process.** The current directory is read once in `lib.rs` and handed down. No code calls `std::env::set_current_dir`, `std::env::set_var` or `std::env::remove_var`, because each one changes every test that runs beside it.

## Naming

- **Casing follows the Rust API guidelines.** Types, traits and enum variants are `UpperCamelCase`. Modules, functions and local variables are `snake_case`. Constants and statics are `SCREAMING_SNAKE_CASE`.
- **An acronym in a type name is one word,** such as `Sha256` and `Json`, never `SHA256` and `JSON`.
- **A method that reads a field is named after the field,** without a `get_` prefix.
- **A method that converts names its cost.** `as_` borrows a cheap view. `to_` builds a new value and may allocate. `into_` consumes the value.

## Errors

A panic prints a Rust message to standard error and exits with code 101. The binary promises `rusu: <message>` and exit code one, so every failure an input can cause travels as a `Result`.

- **A function that can fail returns `Result<_, Error>`,** with the one `Error` enum of `cli/src/error.rs`. A new kind of failure is a new variant. Its message is written in the `Display` of that enum, in lower case.
- **An error of the file system names the path it failed on.** "permission denied" alone leaves the user to guess which of many files it was.
- **Code outside the tests never calls `unwrap()`,** and never calls `panic!`, `todo!` or `unimplemented!`. This holds also when the value looks safe, such as a file the command wrote a moment ago.
- **`expect` is kept for a value that an invariant of the code itself guarantees.** Its message states that invariant, such as `expect("a string starts at a quote")`. Input from a file, an argument, the network or git is never such a value.

## Running git

- **A git process that must act on the repository of a folder starts with `GIT_DIR` and `GIT_WORK_TREE` removed from its environment.** A git hook exports both. With them set, git acts on the repository of the hook and ignores the folder the process runs in. This holds for discovering a repository, for a clone or a remote listing, and for every git process a test starts in a repository of its own.

## Formatting and lints

- **Code is formatted by `rustfmt` with `cli/rustfmt.toml`,** at a line width of 200. The pre-commit hook runs it on every staged `.rs` file, so a layout made by hand is rewritten at the commit. `cargo fmt --check` in `cli/` shows whether a file is formatted.
- **`cargo clippy --all-targets -- -D warnings` passes,** as the Checks of the project manual state.
- **A lint is silenced with `#[expect(...)]` on the smallest item that needs it.** An expectation that no longer fires is a warning, so the clippy check fails and the stale attribute goes. `#[allow(...)]` is kept for a lint that fires in some builds of the code and not in others. `#![allow(dead_code)]` in `cli/tests/support/mod.rs` is that case, because each test file uses a different part of it.
- **A lint attribute carries no `reason`.** The reason lives in the plan of the code, as every note about code does.

## Tests

- **A private function is tested in a `#[cfg(test)] mod tests` at the end of its file.** The behavior of a command is tested in `cli/tests/`, through the library. [shared-code.md](../plans/engine/recursive-planning/shared-code.md) states how the files of `cli/tests/` are split.
- **A helper that more than one test file uses lives in `cli/tests/support/mod.rs`.** A test file takes it with `mod support;`. A helper copied into two test files drifts apart at the next edit to one of them.
- **Each test works in a folder of its own under `std::env::temp_dir()`, and removes it when done.** The name of the folder carries the id of the process and a number from an atomic counter. Tests run in parallel threads, so two tests that share a folder see each other's files.
- **A test may call `unwrap()` and `expect`.** A panic fails the test, and that is the intent.
