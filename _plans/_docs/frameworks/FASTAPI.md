# FastAPI Backend Best Practices

This manual covers backend services built on FastAPI. It adds to the general Python manual at [../python/BEST_PRACTICES.md](../python/BEST_PRACTICES.md). Read both before writing backend code. A project takes this manual only when it uses FastAPI.

The rules assume an async-first service, FastAPI endpoints, and production deployment constraints. Agent code inside the service follows [LANGGRAPH.md](LANGGRAPH.md). Database access follows [SUPABASE.md](SUPABASE.md) when the project uses Supabase.

## Architecture

- Backend code is async-first. All I/O is non-blocking, as the async rules in the Python manual require.
- The folder structure reflects domain ownership:
    - `core/` holds domain behavior.
    - `interface/` holds the operations the service exposes through one uniform result boundary.
    - `agent/` holds the agent wrapper, prompts, tools, messages, and streaming.
    - `api/` holds FastAPI routes and endpoint functions.
    - `database/` holds the database clients, shared database helpers, and table and RPC query modules.
    - `utils/` holds utilities shared across domains.

**Avoid:**

- Business logic inside endpoint files.
- Cross-domain leakage, such as tool logic inside graph nodes, database logic inside agents, or domain behavior inside route handlers.

## Folder and Entry Point Patterns

### Single-responsibility file

Use a single file when the logic is small and cohesive.

- The file has one clear responsibility and stays within the file size limit of the Python manual.
- It may include small helper functions.

### Feature folder with entry point

```
feature_name/
    __init__.py
    classes.py
    utils.py
    <subfolders>/
```

- `__init__.py` is the public entry point. It exposes the narrow public surface the folder owns.
- All other files are supporting implementation details.
- Subfolders may follow the same pattern recursively.

**Avoid:**

- Broad barrel exports in `__init__.py`.
- Logic in a subfile that is reusable elsewhere. Move it to `utils/`.
- A folder that only contains a trivial function. Flatten it.

### Shared utility folders

- A `utils/` folder groups truly shared logic.
- Its `__init__.py` is empty.
- Each file has a clear, narrow responsibility.

**Avoid:**

- Barrel exports in `__init__.py`.
- Files used by only one module.
- Mixed concerns inside a single file.

## Import Rules

- Imports within the same package are explicit and sibling-relative:
    ```python
    from .catalog import Catalog
    ```
- Imports across packages are absolute:
    ```python
    from app.core.files.download import download_file
    ```
- Parent-relative imports are forbidden:
    ```python
    from ..utils import parse_header
    ```

## Endpoint Patterns

- An endpoint validates its input through request models.
- An endpoint delegates its logic to the core, interface, or database query modules.
- An endpoint handles errors consistently, with the pattern below.
- An endpoint never contains business logic.

```python
try:
    ...
except HTTPException:
    raise
except Exception:
    logger.error("Request failed", exc_info=True, extra={"user_id": user_id})
    raise HTTPException(status_code=500, detail="Internal server error")
```

## Cancellation and Long-Running Flows

- A function in a long-running or streaming flow accepts `cancellation_event: asyncio.Event | None`.
- It checks the event regularly.
- It passes the event downstream.

**Avoid:**

- Missing cancellation propagation.
- Long loops without cancellation checks.

## Logging

These rules are stricter than the logging rules of the Python manual.

- The logger name comes from a shared constant. It is never typed as a literal:
    ```python
    from app.observability.logger import SERVICE_LOGGER_NAME

    logger = logging.getLogger(SERVICE_LOGGER_NAME)
    ```
- Every `logger.*(...)` call carries the id of the user it concerns in `extra={"user_id": ...}`.
- This holds for admin, batch, and system-triggered flows too. When the actor differs from the user being acted on, `user_id` stays the user acted on, and a separate field such as `admin_user_id` names the actor.
- A log call includes the other relevant identifiers when they are available, such as the ids of the records the operation touches.
- Successful operations are not logged excessively.

**Avoid:**

- A log call without `user_id`.
- A logger name written as a literal.
- Logging success noise.

## Retry and Resilience

- A retry is explicit and bounded, with backoff.
- A retry fires only on errors that warrant it, never on every exception.
- Retry logic stays local to the operation it retries.

**Avoid:**

- Infinite or unclear retry loops.
- Retrying all exceptions blindly.
- Retry logic hidden in shared utilities without context.

## Review Mindset

When writing backend code:

- Assume production impact.
- Prefer strictness over flexibility.
- Optimize for debuggability, observability, and predictability.
- Keep consistent with existing patterns.
