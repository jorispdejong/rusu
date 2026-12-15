# TypeScript Test Scripts

Test scripts are throwaway scripts that exercise implementation code against real dependencies and real inputs. They are not unit tests, not mocked flows, and not permanent fixtures. The goal is quick iteration and manual verification: write a script, run it, observe the output, rewrite, repeat. Committed tests follow [typescript-unit-tests.md](typescript-unit-tests.md).

Test scripts let an agent research and verify behavior that isolated unit tests cannot show. Use them to inspect real database rows and external-service payloads, learn how a backend API behaves, watch a streaming parser handle real chunk boundaries, measure performance over repeated runs, feed weird or unexpected input through the implementation, and deliberately look for ways to break it. They are the right tool when the question is about the real system's behavior rather than one function's mocked contract.

Scripts run on a TypeScript runtime that executes `.ts` files directly, resolves the project's path aliases and package imports, and loads the root's `.env`. A script then imports and runs the exact same modules production does, with no build step and no scaffolding. The project manual names the runtime and its commands: [PROJECT.md](../PROJECT.md).

## Location and naming

A test script lives at the **root that owns the code it exercises**. That root is where the package imports resolve, where the `tsconfig.json` path alias is defined, and where the `.env` is loaded. The same invocation then works on every operating system.

- **The application root is the default home.** Almost all test scripts go there.
- **A workspace package's script lives in that package's root** when it exercises code that lives there directly. The same rules apply. That root's `tsconfig.json` defines its own path alias.

Name scripts `test_*.ts` and JSON caches `tmp_*.json`. Both patterns are git-ignored at the root, and the unit-test runner only picks up files under `tests/`. A root-level `test_*.ts` is never committed and never run as a unit test by accident. Write one script at a time. Do not create several unless a specific file should be kept for later use.

If a root does not yet ignore `test_*.ts` and `tmp_*.json`, add those two patterns to its `.gitignore`, or delete the script before you finish.

## Running

Run the script **from the root it lives in**, with the runtime command from the project manual. Running from that root is what makes imports, the path alias, and `.env` all resolve.

Write the script with the editor, **not** a shell heredoc. TypeScript's `!` (non-null assertion) and other shell metacharacters get mangled inside a heredoc.

Imports use the same package paths as production code:

```ts
import { formatYear } from "@workspace/formatting/years";

import { createNdjsonParser } from "@/streaming/ndjson-parser";
import { matchNames } from "@/settings/name-matching";
```

## Environment variables

There is no central config module to import. Production code reads `process.env.X` directly, and so does a script.

- **The root's `.env` is loaded.** The runtime reads it before running, so the database URL, service keys, API URL and the rest are populated with no setup. A script reads them exactly as production code does.
- **A different env file:** pass it explicitly with the runtime's env-file flag.
- **A workspace package root usually has no `.env`.** Pure-logic code there needs none. If such a script does need env, load the file you want explicitly.

The test user to run against is the user's own. The [user instructions](../USER.md) say which one it is, and name the file and the variables that hold its login. How a script authenticates as a test user is in the project manual.

## What a script can and cannot reach

Scripts exercise **request-independent** code, which runs the same regardless of any HTTP request:

- **Pure logic and utils.** Matching, parsing, branching, a streaming parser, payload builders.
- **A database admin client.** A client that connects with the service credential from `.env` hits the real database. This is the script-friendly database entry point.
- **The backend API.** `fetch` the running API the same way production code does, reading the API URL from the environment. This needs an **API you started yourself**, on a port you chose and confirmed empty, with the API URL set on the script's command line (a shell variable takes precedence over `.env`), stopped again when the script is done. [playwright.md](playwright.md) states why a listener on the default port is never taken to be yours. It also needs a **valid auth token**.

What a script **cannot** reach is code that depends on a live request context: anything reading per-request headers, cookies, or the session. To exercise the database from a script, use the admin client, not the request-scoped client. To reproduce request-scoped behavior, drive it through the running app over HTTP instead.

A query against a nonexistent column can return no data and no error rather than throwing. Always log and check the error. Do not assume an empty result means "no rows" without checking the error first.

## Conventions

These scripts are for debugging, verification, and exploration only. Normal production conventions are relaxed:

- **Types can be loose.** `as any` on a hand-built fixture is fine. You are feeding the real function shaped-enough input, not satisfying the type checker. There is no need to import and fully construct production types.
- **No doc comments or comments.** The script is short-lived and self-evident from context.
- **`console.log()` is the output mechanism.** Logging conventions do not apply here.
- **No error handling** unless you specifically want to observe how errors behave. Let exceptions surface naturally. They are useful signal.
- **Hardcoded values are fine.** IDs, paths, names: inline them directly. There is no need for named constants.
- **Naming can be loose.** `data`, `result`, `res` are fine in this context.
- **Top-level `await` works.** The runtime runs a `.ts` file as a module, so no `async function main()` wrapper and no `.then()` chain is needed.
- **Top-of-file imports still apply.** They cost nothing and keep the script readable.

## Debugging app modules with console.log

When tracing execution through app or package modules, add `console.log()` calls directly inside those modules to observe intermediate state. This is a normal part of the test-script flow. Once the investigation is done, **delete every added `console.log` statement from the source modules** before considering the session complete.

## Avoiding repeated heavy database calls

Initial heavy reads from the database, or other slow or stateful operations, can be cached to a local JSON file so later runs skip them. No helper or dependency is needed:

```ts
import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";

import { createAdminClient } from "@/database/admin-client";

const CACHE = "tmp_projects.json";

async function load() {
    if (existsSync(CACHE)) return JSON.parse(await readFile(CACHE, "utf8"));

    const db = await createAdminClient();
    const { data } = await db.from("projects").select("id, name").limit(50);
    await writeFile(CACHE, JSON.stringify(data, null, 2));
    return data;
}

const projects = await load();
console.log(projects);
```

The typical flow:

1. Write a script that hits the database and stores the results in a `tmp_*.json` file.
2. Run it once to populate the cache.
3. Iterate on the logic. Later runs read from `tmp_*.json` and skip the fetch.

Cache files named `tmp_*.json` are git-ignored at the root and are never committed.

## Browser-driven verification

Some UI behavior cannot be confirmed by a fetch-based script, such as real client state across a real navigation. Drive the app with Playwright against a server you started on a port you chose, per [playwright.md](playwright.md), instead of guessing from a read-through of the code. Delete the script and any screenshots when done. Nothing here is committed, as with any other test script.

A dev server that fails to bind its listen port, or a headless browser that fails at launch with a permission error, can be hitting a sandbox restriction rather than a bug in the command. Rerun with the sandbox disabled rather than debugging the command itself.
