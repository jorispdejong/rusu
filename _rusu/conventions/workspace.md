# The workspace

The JavaScript side of the repository is one Bun workspace, run through Turborepo. It holds apps in `apps/` and packages in `packages/`. Several apps share one setup, and a setting that lives in two apps comes apart at the next edit. So every shared thing has one home in a package, and an app holds only what is its own.

The Rust crate in `cli/` and the folders `engine/` and `library/` are no part of the workspace.

## What lives where

- **`packages/config`** holds the setup every app and package shares: the TypeScript settings, the ESLint rules and the PostCSS setup. It is `@rusu/config`.
- **`packages/brand`** holds the brand as files: the tokens and the logo. It is `@rusu/brand`. Its scripts write its files, and [brand/tokens.md](../plans/brand/tokens.md) holds how.
- **`packages/ui`** holds what more than one app shows: the theme, the fonts, the shared components and the shared motion. It is `@rusu/ui`.
- **`packages/utils`** holds what more than one app knows and does not show, such as the address of the docs. It is `@rusu/utils`.
- **`apps/website`** and **`apps/docs`** are Next.js apps. Each is one site.

Code stays in the one app that uses it until a second app needs it. "This header might be reused" moves nothing. The test is a second app that imports it today.

A package never imports from an app. `packages/config` and `packages/brand` import from no other package of the workspace.

## A package is its source

- **A package has no build step.** Its `exports` in `package.json` point at its TypeScript source. An app compiles it, through `transpilePackages` in its `next.config.ts`. A package that an app imports is listed there.
- **An import names one file of a package.** `import { cn } from '@rusu/ui/class-names'` is right. A package has no entry file that hands out everything, because one would be a barrel file.
- **A file a package offers is listed in its `exports`.** A file that is not listed cannot be imported from outside, which is how a package keeps a file to itself.
- **Inside a package, a file reaches another through the `#` alias with its extension,** such as `import { cn } from '#class-names.ts'`. Inside an app, it uses `@/`, without an extension. Node resolves the `#` alias itself, and the bundler of an app resolves `@/`.

## One version of each dependency

A dependency that more than one package uses has its version in the `catalog` of the root `package.json`, and each package names it as `catalog:`. A version written into two `package.json` files is two versions at the next upgrade. A dependency that one package alone uses keeps its version in that package.

A package of the workspace is named as `workspace:*`.

`bun install` runs from the root and writes `bun.lock`, which is committed. No other lockfile exists. An `npm install` or a `pnpm install` writes a second lockfile and a second set of versions, so neither is run.

## The setup of an app is one line per tool

Each of these files in an app or a package only points at `@rusu/config`.

- `tsconfig.json` extends `@rusu/config/typescript/nextjs.json`, `react-library.json` or `base.json`. It adds only the path alias and the files it covers.
- `eslint.config.mjs` exports `nextApp`, `reactLibrary` or `base` from `@rusu/config/eslint/`.
- `postcss.config.mjs` exports the default of `@rusu/config/postcss`.

A rule or a setting that every app needs is added in `packages/config`. A rule switched off in one app's own file hides a difference between the apps that nobody decided.

Prettier has one setup, `.prettierrc.json` at the root. It sorts imports. The commit hook formats every staged file under `apps/` and `packages/`. `packages/brand` is left out, because its files are covered by plans and were formatted before the workspace existed.

## Tasks

The root `package.json` holds one script per task, and each runs the task in every package through `turbo`. `turbo.json` names the tasks and their order.

- `check-types` checks the types. In an app it first runs `next typegen`, which writes the types of the routes.
- `lint` runs ESLint.
- `test` runs the unit tests of every package that has them.
- `build` builds each app. It runs after `check-types` of the same app, because both write into `.next/` and collide when they run together.
- `dev` starts each app. The website listens on port 3000 and the docs on port 3001.

A task of one package runs through a filter, such as `bun run --filter @rusu/docs test`.

A package gets a script only for a task it has. A package without tests has no `test` script.

## TypeScript is version 6

The workspace uses TypeScript 6 and not 7. TypeScript 7.0 ships no programming interface, and both `typescript-eslint` and the type check of `next build` need one. "Bump it, 7 is the newest" breaks `lint` in every package. The version moves to 7 only when `typescript-eslint` supports it, and the checks of the whole workspace pass on it.

## A change to a package is checked in everything that uses it

A change in `packages/` can break an app that the change never opened. So after a change to a package, the checks run for the whole workspace and not for that package alone. Run from the root, `bun run check-types`, `bun run lint`, `bun run test` and `bun run build` cover every app. A filter that names only the changed package proves nothing about the apps.

## Colour and type come from the brand tokens

The colours, the typefaces and the text sizes have one home, `packages/brand/tokens/tokens.json`. `tokens.css` is written from it. `packages/ui/src/styles/theme.css` hands each token to Tailwind, and an app imports that theme in its `globals.css`.

- **A colour in an app or in `packages/ui` is a token.** It is written as a Tailwind class such as `text-ink` or `bg-blue/10`, or as `var(--color-ink)` in a CSS file. A raw value such as `#2452E0` in a class or a style is a second home for a colour. A tint is the token with an opacity, never a new value.
- **The palette of Tailwind is switched off.** `text-red-500` and `bg-slate-100` produce nothing. A colour the tokens do not hold is added to the tokens first, which is a change to the brand and a decision for the user.
- **A typeface is `font-display`, `font-text` or `font-code`.** The fonts themselves are loaded once, in `packages/ui/src/fonts.ts`, with the weights the tokens name. An app imports that file in its root layout and loads no font of its own.
- **Body text, small text and a label take a text size of the brand.** It is `text-body`, `text-small` or `text-label`, or `var(--text-body)` in a CSS file, and it brings its line height, and for a label its letter spacing. The sizes of Tailwind are switched off, so `text-sm` produces nothing. A headline takes its size where it is used, such as `text-[56px]`, because the size of a headline is free per page.
- **A token added to `tokens.json` is also added to `theme.css`.** A test in `packages/ui` fails when the two lists differ. A text size is also named in `packages/ui/src/class-names.ts`, so that `cn` keeps it beside a colour, and a test fails when it is not.
- **The dark theme changes values, never names.** `tokens.json` holds under `dark` the colours whose value differs there, and an app turns the theme on with `data-theme='dark'` on its root element. A class that applies only in the dark theme takes the `dark:` variant, which `theme.css` binds to that attribute.

Spacing and radii are not tokens yet. They are written as Tailwind values where they are used.
