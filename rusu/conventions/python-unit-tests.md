# Python Unit Tests

How the project runs and writes its committed pytest unit tests. These are hermetic tests that mock every external seam. They are distinct from the throwaway real-dependency scripts in [python-test-scripts.md](python-test-scripts.md).

## Running

The project's exact test commands are in the [project manual](../docs/PROJECT.md).

- **While implementing, run the folder that mirrors the code being changed.** The test folder mirrors the source folder path for path, so a change in one source folder is checked by running its mirrored test folder.
- **Before closing out, run everything once.** It is the only run that sees a break in a domain other than the one being changed.
- **Before closing out, run for real any tests that skip inside the agent sandbox and cover what the session changed.** Run them outside the sandbox. That run fails instead of skipping when a dependency cannot start, and every test must pass. An agent that cannot leave the sandbox says in its report that this run is still owed.
- **Read failures from one run.** Leave out `-x` and do not pipe the output through `tail`. The report already lists every failing test, and cutting it off costs a second run.
- **Rerun a failure by naming its file.** After a plain pytest run, `pytest --lf` reruns only what failed.
- **Run in a single process when a flag needs it.** `--pdb` and `-s` need one process, so with `pytest-xdist` pass `-n 0`.

## Where a test module lives

- **A test module sits in the test folder that mirrors the folder of the code it tests.** A test that touches several modules sits beside its subject, the module whose behavior it asserts.
- **A package counts as its own folder.** A test of what a package exports lives in the test folder that mirrors that package.
- **Helper modules and fixture files stay beside the tests that read them.** A test in another folder imports a helper by its absolute package path and reaches a fixture file through `Path(__file__).parents[n]`.
- **Every folder that holds a test module is a package.** It carries an `__init__.py`, so two test modules with the same name in different folders import without clashing.

## Writing tests that stay fast and parallel-safe

- **Never wait in real time.** A retry, backoff, or spacing delay is patched to zero through its module constant, or `asyncio.sleep` is replaced with a recorder when the test asserts the delay itself. A folder whose tests all cross the same retrying transport patches the delay once in an autouse fixture in its own `conftest.py`.
- **Build an expensive input once.** A generated document or a parsed hostile source that several tests read is produced by a `functools.cache`d module-level builder, so the file pays for it once.
- **Size an input by the boundary it crosses, not by scale.** An input a few dozen times over the limit under test proves the same contract as one a thousand times over, in a fraction of the time.
- **Give every parametrized case a stable id.** A case whose value holds a generated identifier or a timestamp is wrapped in `pytest.param(..., id="...")`. Workers that collect different ids refuse to run.
- **Share no state across files.** Files run in separate processes in no fixed order, so a test relies only on what its own file and fixtures set up.
