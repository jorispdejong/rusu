# Python Test Scripts

These are throwaway scripts for manually exercising implementation code against real dependencies and real inputs. They are not unit tests, not mocked flows, and not permanent fixtures. The goal is quick iteration and manual verification: write a script, run it, observe the output, rewrite, repeat. Committed unit tests follow [python-unit-tests.md](python-unit-tests.md).

Test scripts let an agent research and verify behavior that isolated unit tests cannot show. Use them to inspect real external-service payloads, learn how an API behaves, measure pipeline performance, check reliability over repeated runs, stress-test expensive or stateful flows, feed weird or unexpected input through the implementation, and deliberately look for ways to break it. They are the right tool when the question is about the real system's behavior rather than one function's mocked contract.

## Location and naming

A test script lives in the root of the Python service it exercises, where the required modules are installed and the required environment variables are already loaded. A script for another Python service lives in that service's root. Test scripts follow a file name pattern that the repository ignores in git, so they never commit. A script kept for later is added with `git add -f`. Keep one file at a time. Do not create several scripts unless a specific file should be kept for later use.

## Running

The project's command for running a script is in the [project manual](../docs/PROJECT.md).

Imports use the same package paths as production code for the service where the script runs:

```python
from app.some.module import something
```

## Conventions

These scripts are for debugging, verification, and exploration only. Normal production conventions from [python-best-practices.md](python-best-practices.md) are relaxed:

- **No type hints.** Functions and variables do not need type annotations.
- **No docstrings or comments.** The script is short-lived and self-evident from context.
- **`print()` is the output mechanism.** Logging conventions do not apply here.
- **No error handling** unless you specifically want to observe how errors behave. Let exceptions surface. They are useful signal.
- **Hardcoded values are fine.** Inline IDs, paths, and names directly. Named constants are not needed.
- **Naming can be loose.** `data`, `result`, `res` are fine in this context.
- **`snake_case` and top-of-file imports still apply.** They cost nothing and keep the script readable.
- **The async pattern still applies.** Use `async def main()` and `asyncio.run(main())` for async code.

## Debugging app modules with print statements

When tracing execution through service modules, add `print()` calls directly inside those modules to observe intermediate state. This is a normal part of the test script flow. Once the investigation is done, delete every added print statement from the service modules before the session is complete.

## Output

Results go to the console via `print(...)` or to a JSON file.

## Avoiding repeated heavy db calls

Initial heavy reads from the database or other slow or stateful operations can be cached to a local JSON file, so later runs skip them.

The first run fetches from the database and writes the cache:

```python
data = await fetch_from_db(...)
Path("tmp_data.json").write_text(json.dumps(data))
```

Later runs read from the cache:

```python
data = json.loads(Path("tmp_data.json").read_text())
```

The typical flow is:

1. Write a script that hits the database and stores the results in a JSON file.
2. Rewrite the script to read from the cached file instead.
3. Iterate on the logic without re-fetching.

Temporary JSON files (`tmp_*.json`) are never committed.
