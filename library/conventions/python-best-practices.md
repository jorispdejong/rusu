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
- Use modern union syntax on Python 3.10 and later: `X | None`, not `Optional[X]`.
- Prefer built-in types (`list`, `dict`) unless stricter modeling is required.
- Use `TypedDict` for structured dictionaries when appropriate.
- Use `@dataclass` for domain models with behavior.
- Use `field(default_factory=...)` for mutable defaults.
- A dispatch over a union covers every member and closes with `assert_never`, from `typing` on Python 3.11 and later and from `typing_extensions` before that. A member added later then fails at the dispatch instead of falling through.

**Avoid:**

- Missing type hints.
- `Optional` or `Union` where the Python version has `|`.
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
- Fail explicitly. Do not mask errors with defaults.

**Avoid:**

- `except Exception: pass`
- Returning `None` or an empty value that hides a failure.

---

## 8. Data Models & Configuration

- Use structured models (for example dataclasses or validation libraries) for well-defined data.
- Fields are required unless truly optional.
- Centralize configuration in a single settings object.
- Avoid scattered environment variable access.

**Avoid:**

- Multiple configuration entry points.
- Optional fields that are always provided.
- Direct environment access instead of centralized config.

---

## 9. Constants & Magic Numbers

- Define named constants at the top of the module.
- Avoid embedding magic numbers or strings in logic.

**Avoid:**

- Inline thresholds or limits (`if len(x) > 300`).
- Hardcoded values with no name that says what they mean.

---

## 10. Layout

Where the project has a formatter, the formatter owns the layout, also that of a fluent call chain. A chain that fits the line length stays on one line. A chain that does not fit is broken across lines with one operation each:

```python
name = path.stem.strip().lower()

report = (
    orders.filter(is_open_at(closing_date))
    .exclude(is_test_order)
    .group_by(customer_region)
    .sort_by(total_amount)
)
```

Both forms are what the formatter produces, so neither is a style choice. Run the formatter rather than hand-wrapping.

**Avoid:**

- Hand-wrapping a chain the formatter would collapse.

---

## 11. What Good Code Looks Like

- Clear, focused functions with explicit inputs and outputs.
- Strong typing throughout.
- Minimal, intentional abstractions.
- No unnecessary flexibility.
- Errors handled explicitly.
- Structure reflects domain, not implementation detail.
