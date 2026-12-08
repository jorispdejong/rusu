# Python Best Practices

These are the conventions for Python code in this project. Read and apply them before writing Python code.

---

## Core Philosophy

**Explicit, pragmatic, operationally-minded.**

- Code is understandable without explanatory comments.
- Structure reflects responsibility. Names and locations show ownership.
- Prefer clarity over cleverness.
- Prefer composition over inheritance.
- Prefer small, focused files over large ones.

---

## 1. Imports

- All imports appear at the top of the file, before any other code.
- Never place imports inside functions, methods, or conditionals.

**Avoid:**

- Inline imports (`from x import y` inside a function body).
- Deferred imports used to work around circular dependencies. Restructure the code instead.

---

## 2. Modularity & File Organization

- Files generally stay under about 200 lines.
- Each file or module has a single, clear responsibility.
- Put exposed or public functions, classes, and constants before private helper functions.
- Group code by domain or feature, not by technical pattern.
- Avoid catch-all modules like `utils.py` unless scoped to a clear domain.
- Shared utilities live in a common location. Otherwise, keep logic close to where it is used.

**Avoid:**

- Files that mix unrelated concerns (for example business logic, API, and helpers in one file).
- Oversized files that should be split.
- Private helpers at the top of a file.
- Utilities used across modules but defined locally.
- Over-abstracted folder structures with no clear entry point.

---

## 3. Naming Conventions

- Use `snake_case` everywhere (files, functions, variables).
- Functions are verb-based and descriptive (`process_pdf`, `resolve_duplicates`).
- Private helpers use the `_` prefix.
- Module names reflect a single concern (`retry.py`, `merge.py`, not `helpers.py`).

**Avoid:**

- Generic names (`handle`, `process`, `data`, `result`) without context.
- Modules named after patterns instead of domain.

---

## 4. Type System

- All functions have full type hints (parameters and return types).
- Use modern union syntax: `X | None`, not `Optional[X]`.
- Prefer built-in types (`list`, `dict`) unless stricter modeling is required.
- Use `TypedDict` for structured dictionaries when appropriate.
- Use `@dataclass` for domain models with behavior.
- Use `field(default_factory=...)` for mutable defaults.
- A dispatch over a union covers every member and closes with `typing.assert_never`. A member added later then fails at the dispatch instead of falling through.

**Avoid:**

- Missing type hints.
- `Optional` or `Union`. Use `|` instead.
- Mutable defaults (`= []`, `= {}`).

---

## 5. Comments & Documentation

- Code holds no comments and no docstrings.
- The only exceptions are a pragma or directive a tool needs, and a docstring a framework requires to function.
- Intent and reasons live in the plan folders, not in the code.
- If code is unclear, fix the naming or split the function.

**Avoid:**

- Comments of any kind outside the exceptions above, including comments that explain why.
- Section or banner comments.
- Commented-out code.
- Docstrings a framework does not require.

---

## 6. Function Signatures & Optionality

- Parameters are required unless they are genuinely optional.
- Remove defaults if all call sites provide a value.
- Avoid boolean flags that change behavior. Split into separate functions or use explicit enums.
- Keep function signatures minimal and intentional.

**Avoid:**

- Unused optional parameters.
- Boolean flags controlling logic flow.
- Overloaded or overly flexible signatures.

---

## 7. Error Handling

- Never silently swallow exceptions.
- Always log errors before returning fallback values.
- Use `exc_info=True` when logging exceptions.
- Catch and re-raise `asyncio.CancelledError` in cancellable flows.
- Fail explicitly. Do not mask errors with defaults.

**Avoid:**

- `except Exception: pass`
- Logging without `exc_info=True`.
- Returning `None` or empty values without logging the failure.
- Swallowing cancellation errors.

---

## 8. Logging

- Use a single module-level logger.
- Include structured context via `extra={}`.
- Use appropriate log levels (`info`, `warning`, `error`).
- Errors always include `exc_info=True`.

**Avoid:**

- Logging without structured context.
- Missing `exc_info=True` on errors.
- Using `print()` instead of logging.

---

## 9. Async Patterns

- Use `async` for all I/O-bound operations.
- Avoid blocking calls inside async functions.
- Use `async with` for resource management.
- Streaming functions yield incrementally, not in batches.
- Check cancellation signals in long-running loops.

**Avoid:**

- Blocking operations in async code (`time.sleep`, sync I/O).
- Missing cancellation handling in long loops.
- Collecting results before yielding in streaming contexts.

---

## 10. Data Models & Configuration

- Use structured models (for example dataclasses or validation libraries) for well-defined data.
- Fields are required unless truly optional.
- Centralize configuration in a single settings object.
- Avoid scattered environment variable access.

**Avoid:**

- Multiple configuration entry points.
- Optional fields that are always provided.
- Direct environment access instead of centralized config.

---

## 11. Database & External Calls

- Prefer safe, parameterized queries.
- Keep query construction readable and structured.
- Avoid inline string construction for queries.

**Avoid:**

- SQL built with string interpolation.
- Overly dense or unreadable query chains.

---

## 12. Constants & Magic Numbers

- Define named constants at the top of the module.
- Avoid embedding magic numbers or strings in logic.

**Avoid:**

- Inline thresholds or limits (`if len(x) > 300`).
- Hardcoded values with no name that says what they mean.

---

## 13. What Good Code Looks Like

- Clear, focused functions with explicit inputs and outputs.
- Strong typing throughout.
- Minimal, intentional abstractions.
- No unnecessary flexibility.
- Errors handled explicitly and logged properly.
- Structure reflects domain, not implementation detail.
