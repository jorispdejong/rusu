# Memory

## TypeScript stays on version 6

The catalog pins TypeScript 6. **Why:** TypeScript 7.0 ships no programming interface. `typescript-eslint` refuses to run on it, and the type step of `next build` cannot read its output. The documented way to run both versions side by side, an alias of `typescript` to `@typescript/typescript6`, resolves to an empty module under Bun. **Mistake it prevents:** raising the version to 7 because it is the newest, which breaks `lint` in every package, or adding the alias, which breaks `build` as well.

## The ESLint setup holds no `eslint-plugin-react`

The React rules are those of `eslint-plugin-react-hooks` and of the Next.js plugin. **Why:** `eslint-plugin-react` does not run on ESLint 10, which the workspace uses. **Mistake it prevents:** adding the plugin because a React project usually has it, which makes every `lint` task crash on start.

## A build waits for the type check of its own app

In `turbo.json` the `build` task depends on `check-types` of the same package. **Why:** in an app `check-types` runs `next typegen`. It and `next build` both write into `.next/`, and run together one of them fails on a file the other removed. **Mistake it prevents:** dropping the dependency to make a build faster or because a build checks types itself.

## The theme registers the tokens as `inline reference`

`theme.css` hands the brand tokens to Tailwind in an `@theme inline reference` block. **Why:** the tokens already exist as custom properties under the names Tailwind uses. With `inline` alone Tailwind writes each property again as a reference to itself, which makes it invalid. With `reference` alone a utility falls back to the property it is reading. Both together make a utility read the property of the brand and write nothing else. **Mistake it prevents:** simplifying the block to a plain `@theme`, which leaves every colour of the site empty.
