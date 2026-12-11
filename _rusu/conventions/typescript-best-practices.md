# TypeScript Best Practices

These conventions apply to all TypeScript code in the project. Read and apply them before writing TypeScript. A project that uses React, Next.js or Zustand also follows [typescript-react.md](typescript-react.md), which builds on this file.

## Core philosophy

**Explicit, pragmatic, scope-aware.** Code is readable without comments. Do not build for hypothetical reuse. Build for the current call site.

No premature abstraction. No barrel files.

Clarity over cleverness. Composition over configuration. Small focused files over large generic ones.

## 1. Modularity and file organization

The allowed structures are:

**1. A single file** named after its responsibility (for example `format-date.ts`):

- Keep when: under about 200 lines, with a single umbrella concern.
- Split when: over about 200 lines, or it mixes concerns (logic, query functions, types).

**2. A feature folder with a single entry point:**

- The `index` file contains the main piece and exports exactly one thing.
- Other files are subordinate to it.
- This pattern can repeat recursively.
- Flatten the folder if it only contains a small `index` file.

**3. An umbrella folder** named after what it groups:

- No `index` file. Each file is imported directly.
- It groups genuinely shared code used across multiple features.

**A concern's code is grouped by job, following the plan tree.** Folders are named after jobs, never after kinds of file such as `hooks/` or `store/`. A concern splits recursively into child concerns: a folder when it splits further, a file when it is one piece. When in doubt, split. A concern's code path mirrors its plan path in [the plan tree](../plans/README.md). The one access layer to the database is the exception: it holds every query function, whichever concern's plan covers it. Code stays in the one concern that uses it until another concern depends on it.

**Code is reshaped into job folders as it is touched.** A move is its own commit. It changes files only in their import paths, and each test moves with its source. Type check, tests and test coverage are clean after it.

**Avoid:**

- An `index` file that exports more than one thing.
- A feature folder where the `index` file contains logic that belongs in a subordinate file.
- Relative path imports beyond the immediate folder (`../../`). Use the project's path alias instead.
- Barrel files (an `index.ts` that re-exports siblings).

## 2. Naming conventions

- Boolean variables are prefixed with `is`: `isOpen`, `isAdding`.

**Avoid:**

- Ambiguous names like `handleAction`, `data`, `result`.

## 3. Type system

- Full TypeScript. No `any`.
- `type` for union types, string literal sets, and derived types.
- Derive types from const arrays:

```typescript
const VALID_VIEWS = ["all", "archived", "duplicates"] as const;
type SelectedView = (typeof VALID_VIEWS)[number];
```

- Use a generated type alias when one exists. Use the full generated schema only in low-level helpers that need it.
- Type-only imports use `import type`: `import type { Item } from "@/items/types"`.

**Avoid:**

- `any`. It is always a violation.
- Redefining types that already exist in the project's shared types.
- An options object as the sole parameter to a utility function. Use individual parameters.

## 4. Comments and documentation

Code holds no comments and no doc comments. The only exception is a directive a tool needs to function, such as a lint or type-checker directive. Intent and reasons live in the plan folders.

**Avoid:**

- A comment that restates what the code does. Fix the naming or split the function instead.
- A section or banner comment.
- A doc comment on a function, type or module.
- Commented-out code, TODOs, or notes to a future reader.

## 5. Imports and path conventions

Import order:

1. Framework imports
2. Third-party packages
3. Workspace packages
4. Internal imports through the path alias
5. Relative imports (`./`)

- Workspace packages are imported by their full module path, not through a barrel.
- Never use relative paths beyond the immediate folder. Use the path alias for anything going up.
- Named exports everywhere. Default exports only where the framework requires them.
- Type-only imports use `import type`.

**Avoid:**

- Relative paths going up one or more levels (`../`, `../../`).
- Default exports where the framework does not require them.
- A missing `type` keyword on a type-only import.

## 6. Constants and magic values

- Named const arrays for valid string enumerations, with derived types (see [Type system](#3-type-system)).
- Cross-cutting constants live in the concern that owns them.
- No inline magic numbers or strings in logic.

**Avoid:**

- Inline string comparisons against values that should be a const.
- Magic numbers in logic without a named constant.
- A valid-values array defined inline in a condition.
