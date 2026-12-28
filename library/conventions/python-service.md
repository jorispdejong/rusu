# Python Services

This manual covers Python code that runs as a service, such as a backend, a worker or an agent. It adds to the general Python manual at [python-best-practices.md](python-best-practices.md). Read both before writing service code.

## Logging

- Use a single module-level logger.
- Include structured context via `extra={}`, such as the ids of the records the operation touches.
- Use appropriate log levels (`info`, `warning`, `error`).
- An error is logged before a fallback value is returned.
- Errors always include `exc_info=True`.
- Successful operations are not logged excessively.

**Avoid:**

- Logging without structured context.
- Missing `exc_info=True` on errors.
- Returning `None` or empty values without logging the failure.
- Using `print()` instead of logging.
- Logging success noise.

## Async Patterns

- Use `async` for all I/O-bound operations.
- Avoid blocking calls inside async functions.
- Use `async with` for resource management.
- Streaming functions yield incrementally, not in batches.
- Catch and re-raise `asyncio.CancelledError` in cancellable flows.

**Avoid:**

- Blocking operations in async code (`time.sleep`, sync I/O).
- Swallowing cancellation errors.
- Collecting results before yielding in streaming contexts.

## Cancellation and Long-Running Flows

- A function in a long-running or streaming flow accepts `cancellation_event: asyncio.Event | None`.
- It checks the event regularly.
- It passes the event downstream.

**Avoid:**

- Missing cancellation propagation.
- Long loops without cancellation checks.

## Retry and Resilience

- A retry is explicit and bounded, with backoff.
- A retry fires only on errors that warrant it, never on every exception.
- Retry logic stays local to the operation it retries.

**Avoid:**

- Infinite or unclear retry loops.
- Retrying all exceptions blindly.
- Retry logic hidden in shared utilities without context.

## Database Queries

- Prefer safe, parameterized queries.
- Keep query construction readable and structured.
- Avoid inline string construction for queries.

**Avoid:**

- SQL built with string interpolation.
- Overly dense or unreadable query chains.
