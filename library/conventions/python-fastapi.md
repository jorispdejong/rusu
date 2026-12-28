# FastAPI Backend Best Practices

This manual covers backend services built on FastAPI. It adds to the general Python manual at [python-best-practices.md](python-best-practices.md) and to the manual on services at [python-service.md](python-service.md), which holds logging, async code, cancellation and retries. Read all of them before writing backend code.

The rules assume an async-first service, FastAPI endpoints, and production deployment constraints.

## Architecture

- Backend code is async-first. All I/O is non-blocking, as the async rules in the manual on services require.
- Each kind of work has one home. Domain behavior, the operations the service exposes, route handlers and database access are separate modules.
- The folders follow the plan tree, as everywhere else. This manual prescribes no folder names.

**Avoid:**

- Business logic inside endpoint files.
- Cross-domain leakage, such as database logic or domain behavior inside route handlers.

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
- A folder that only contains a trivial function. Flatten it.

## Import Rules

- Imports within the same package are explicit and sibling-relative:
    ```python
    from .catalog import Catalog
    ```
- Imports across packages are absolute:
    ```python
    from app.files.download import download_file
    ```
- Parent-relative imports are forbidden:
    ```python
    from ..utils import parse_header
    ```

## Endpoint Patterns

- An endpoint validates its input through request models.
- An endpoint delegates its logic to the modules that own the domain behavior, the exposed operations, or the database queries.
- An endpoint handles errors consistently, with the pattern below.
- An endpoint never contains business logic.

```python
try:
    ...
except HTTPException:
    raise
except Exception:
    logger.error("Request failed", exc_info=True, extra={"item_id": item_id})
    raise HTTPException(status_code=500, detail="Internal server error")
```

## Review Mindset

When writing backend code:

- Assume production impact.
- Prefer strictness over flexibility.
- Optimize for debuggability, observability, and predictability.
- Keep consistent with existing patterns.
