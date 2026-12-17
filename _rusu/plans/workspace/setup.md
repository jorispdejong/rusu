# Setup

## What & why

Each app and package needs a type checker, a linter, a formatter and a way to run its tasks. Set up per package, the settings differ within a month, and a rule that holds in one site is silently off in the other. This plan holds the root of the workspace and the one setup every package points at. What a package does with it is held by the plan of that package.

## Approach

### The root

The root `package.json` names `apps/*` and `packages/*` as the workspaces. It pins the version of Bun that runs them.

Its `catalog` holds the version of every dependency that more than one package uses. A package names such a dependency as `catalog:`. So a version is raised in one place. The catalog holds TypeScript, React, Next.js, Tailwind with its PostCSS plugin, ESLint and the type packages.

The root holds what runs over the whole repository as its own dev dependencies: Turborepo, Prettier with its plugin that sorts imports, Lefthook and Playwright. Its `prepare` script runs `lefthook install`, so `bun install` writes the pre-commit hook into the clone.

### The tasks

`turbo.json` names the tasks and the one environment variable the code reads, `NODE_ENV`. The root has one script per task, and each runs the task in every package that has a script of that name.

- `check-types` runs after the `check-types` of the packages a package depends on.
- `lint` and `test` do the same with their own task.
- `build` runs after the `build` of the packages a package depends on, and after the `check-types` of its own package. Its output is `.next/`, without the cache folder inside it.
- `dev` is never cached and keeps running.

`format` writes every file Prettier covers, and `format:check` fails when one differs.

### The shared setup

`packages/config` is the package `@rusu/config`. It exports settings and holds no code that runs in a site.

**TypeScript.** `typescript/base.json` is strict. It also treats an indexed read as possibly undefined, requires `import type` for a type, allows only syntax that can be erased, and lets an import name a `.ts` file. It emits nothing, since no package builds. `react-library.json` adds the DOM and JSX to the base. `nextjs.json` adds the DOM, JSX, JavaScript files, incremental checking and the Next.js plugin.

**ESLint.** The rules are flat configs, each a named export that holds the one before it.

- `base` holds the recommended rules of ESLint and of `typescript-eslint`. It fails an environment variable that `turbo.json` does not declare, a type imported without `import type`, and an import that climbs to a parent folder with `../`. It ignores `.next/`, `.turbo/` and `next-env.d.ts`. It switches off every rule that Prettier decides, last.
- `reactLibrary` adds the browser globals and the recommended rules of React hooks.
- `nextApp` adds the Node globals and the rules of Next.js, the recommended set and the Core Web Vitals set.

**PostCSS.** `postcss.mjs` holds the one plugin a site needs, that of Tailwind.

### Formatting

`.prettierrc.json` at the root is the one Prettier setup. It sets single quotes, also in JSX, two spaces, a line of 120 characters, no parentheses around a single arrow parameter and a trailing comma everywhere. It sorts imports into groups with an empty line between them: React and Next.js, other packages, the packages of the workspace, the path alias, and relative imports. It sorts the names inside one import.

`.prettierignore` limits Prettier to `apps/`, `packages/` and the setup files of the root. It leaves out `packages/brand`, Markdown, and generated folders. `.editorconfig` gives an editor the same indent.

`lefthook.yml` at the root sets up the pre-commit hook of the repository. It runs Prettier over the staged files under `apps/` and `packages/`, and `rustfmt` over the staged `.rs` files under `cli/`, which takes its settings from `cli/rustfmt.toml`. It stages again what a formatter rewrote. So committed code is always formatted, and a later format run changes no covered file.

## Steps

- [x] Set up the workspace, its tasks, the shared setup and the formatting.

## Open threads

No open threads yet.
