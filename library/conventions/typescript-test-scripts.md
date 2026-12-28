# TypeScript Test Scripts

Test scripts are throwaway scripts that exercise implementation code against real dependencies and real inputs. They are not unit tests, not mocked flows, and not permanent fixtures. The goal is quick iteration and manual verification: write a script, run it, observe the output, rewrite, repeat.

Test scripts let an agent research and verify behavior that isolated unit tests cannot show. Use them to inspect real data and external-service payloads, learn how an API behaves, watch a streaming parser handle real chunk boundaries, measure performance over repeated runs, feed weird or unexpected input through the implementation, and deliberately look for ways to break it. They are the right tool when the question is about the real system's behavior rather than one function's mocked contract.

Scripts run on a TypeScript runtime that executes `.ts` files directly, resolves the project's path aliases and package imports, and loads the env file of the root when there is one. A script then imports and runs the exact same modules production does, with no build step and no scaffolding. The project manual names the runtime and its commands: [PROJECT.md](../PROJECT.md).

## Location and naming

A test script lives at the **root that owns the code it exercises**. That root is where the package imports resolve, where the `tsconfig.json` path alias is defined, and where the env file is loaded. The same invocation then works on every operating system.

In a workspace with several packages, that is the root of the package that holds the code.

Name scripts `test_*.ts` and JSON caches `tmp_*.json`. Both patterns are git-ignored at the root, so neither is ever committed. Write one script at a time. Do not create several unless a specific file should be kept for later use.

If a root does not yet ignore `test_*.ts` and `tmp_*.json`, add those two patterns to its `.gitignore`, or delete the script before you finish.

## Running

Run the script **from the root it lives in**, with the runtime command from the project manual. Running from that root is what makes imports, the path alias, and the env file all resolve.

Write the script with the editor, **not** a shell heredoc. TypeScript's `!` (non-null assertion) and other shell metacharacters get mangled inside a heredoc.

Imports use the same package paths as production code:

```ts
import { createNdjsonParser } from "@/streaming/ndjson-parser";
import { matchNames } from "@/settings/name-matching";
```

## Environment variables

A script reads its configuration the way production code does, so it runs against the same settings.

- **A different env file** is passed explicitly with the runtime's env-file flag.
- **A script that signs in as a user** uses the test account of the user. The [user instructions](../USER.md) say which one it is, and name the file and the variables that hold its login.

## What a script can and cannot reach

Scripts exercise **request-independent** code, which runs the same regardless of any HTTP request:

- **Pure logic and utils.** Matching, parsing, branching, a streaming parser, payload builders.
- **An outside system,** such as a database or an API, through a client that takes its credential from the environment.
- **A server of the project,** called over HTTP. Start it yourself, on a port you chose and confirmed empty, and pass its address on the script's command line. A listener that was already there can belong to another project. Stop the server when the script is done.

What a script **cannot** reach is code that depends on a live request context: anything reading per-request headers, cookies, or the session. To reproduce request-scoped behavior, drive it through the running app over HTTP instead.

Some clients return an error in the result and do not throw. Always log and check the error. Do not assume an empty result means "no rows" without checking the error first.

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

## Avoiding repeated heavy reads

A slow or stateful read, such as one from a database or an outside service, can be cached to a local JSON file so later runs skip it. No helper or dependency is needed:

```ts
import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";

import { fetchProjects } from "@/projects/fetch-projects";

const CACHE = "tmp_projects.json";

async function load() {
    if (existsSync(CACHE)) return JSON.parse(await readFile(CACHE, "utf8"));

    const projects = await fetchProjects();
    await writeFile(CACHE, JSON.stringify(projects, null, 2));
    return projects;
}

const projects = await load();
console.log(projects);
```

The first run fills the cache. Later runs read from it, so the logic is iterated on without fetching again.
