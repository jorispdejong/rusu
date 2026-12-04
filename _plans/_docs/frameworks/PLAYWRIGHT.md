# Driving a web app with Playwright

This manual covers Playwright. A project takes it only when it uses Playwright to verify UI behavior in a real browser.

Unit tests and database read-backs cannot observe runtime behavior. Async fetches, render loops, navigation and what actually paints are visible only in a running browser. A headless browser observes them. This manual is the generic recipe: start the app, sign in past the auth wall, and drive any authenticated surface. Driving notes that belong to one feature live with that feature's plan.

The project's own values live in the [project manual](../../../_docs/PROJECT.md): the dev server commands, the env file that holds the test account, the sign-in route and the git-ignored prefixes for throwaway files.

## What is already in place

- Playwright is a dev dependency of the web app. You do not install the package.
- The browser binary lives in a shared per-machine cache, not in `node_modules`. Confirm a `chromium-*` folder is present in that cache. If it is absent, install it once with `playwright install chromium` through the project's package runner.
- The test account's credentials live in an env file that git ignores. The project manual names that file and its variables. Never inline credentials. Credentials are never written into a manual, a plan or a script that is committed.

## Start the app on ports you choose

Other repositories on the same machine often run servers on common ports. A process answering on such a port may belong to another codebase. The driver talks only to servers this run started, on ports this run chose, so every result is about this product.

Pick ports that are free. A port with a listener is taken. Pick another. When the project runs several services, derive their ports from one number so they read as one run.

Services that call each other each hold the next one's address, so every address moves with the ports. A value already in the process environment usually wins over the env file, so the launch command carries the override for each address.

If the dev server writes a build directory, give the run its own directory so it shares nothing with a plain dev server from the same checkout. Check that the run leaves no tracked file modified. Some dev servers rewrite a config file on start. A change they make there must not be left behind for the next agent to commit by accident.

A surface that calls a backend needs that backend running on the paired port, or its requests fail. Start every service the surface uses.

A redirect, callback or CORS rule registered with an outside provider against a fixed origin works only on that origin. A flow that depends on one runs on that origin. The password sign-in form follows the chosen port, and it is the sign-in the driver uses.

For a sandboxed agent, binding a port, reaching localhost and launching Chromium all need the sandbox disabled. A `curl` from inside the sandbox returns `000` even when the server is up. Run the server starts, the health checks and the driver with the sandbox off.

Write each server's output to its own log file.

A dev server takes several seconds to bind. A health check before then returns `000`, which is curl's "could not connect". A server that failed to start gives the same answer. Poll rather than sleeping a fixed amount, so a slow start does not read as a failure:

```bash
for i in $(seq 1 12); do
  code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/sign-in)
  [ "$code" = "200" ] && { echo "app ready"; break; }
  sleep 10
done
```

Ready means the sign-in page returns `200`, an authenticated route returns the auth redirect, and every backend's health route returns `200`. The log files show the real cause when a check stays at `000`.

The servers you started are the only ones you drive and the only ones you stop. Stop them by pid when the run ends. A server you did not start is someone else's. Leave it running.

## Running a driver

- Write the driver as an `.mjs` file so Node runs it directly, with no build step.
- The driver reads the app's port from an environment variable and refuses to run without it. No default can then point it at a server the run did not start.
- Run it with `node --env-file=<env file> <driver>.mjs`. On Windows, Playwright must run under Node, not Bun. Bun's Node compatibility layer hangs the launch handshake.
- Name drivers and screenshot folders with the project's git-ignored prefixes, so they never commit. They are throwaway. Delete the driver, its screenshots and any temporary log line you added to source when the verification is done.

## Authenticating

Authenticated routes are often gated by middleware that redirects an unauthenticated request to the sign-in page before the page renders. When the session lives in server-set cookies rather than local storage, the browser must hold a real signed-in session. The robust way is to drive the real sign-in form. It produces correct cookies with no hand-crafting:

```js
import { chromium } from "@playwright/test";

const BASE = `http://localhost:${process.env.APP_PORT}`;
const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
const page = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage();

await page.goto(`${BASE}/sign-in`, { waitUntil: "networkidle" });
await page.fill("#email", process.env.TEST_USER_EMAIL);
await page.fill("#password", process.env.TEST_USER_PASSWORD);
await Promise.all([page.waitForURL((u) => !u.pathname.startsWith("/sign-in"), { timeout: 30000 }), page.click('button[type="submit"]')]);
```

Read the field selectors from the project's sign-in form. The project manual names which test account to sign in as. Before a driver sends a live request that acts on the account, read the signed-in identity from the browser context and assert it is the expected test account.

## Make your own fixture instead of borrowing one

Driving against whatever data happens to exist is the most common way a run produces a confident but meaningless result. It fails in two ways:

- The state you need may already be gone. A bug that only reproduces on an empty record cannot be reproduced on a record you already wrote into. Re-running the same driver against the same fixture silently exercises a different code path, such as an update instead of an insert, and reports success.
- The data you land on may not contain what you need at all.

So create a disposable fixture per run with a privileged admin client, and delete it afterwards. A small helper script is easier than doing this through the UI. See [TypeScript test scripts](../typescript/TEST_SCRIPTS.md). Pass the fixture's name into the driver, not its id, and have the driver click by name.

Deletes need the privileged client. When row-level access rules grant no delete, an authenticated delete can return no error and remove nothing. Cleanup then silently does nothing and the next run inherits dirty state. Always clean up with the admin client, and verify the delete actually happened rather than trusting a success log.

## Finding what to drive

Do not hardcode ids. Ids are not stable. They change when the development database is reseeded, and a fixture created per run has a fresh id anyway. Navigate by intent:

- To reach a record the run already created, land on its list page and open it by name. Read `page.url()` afterwards if later navigations need the id.
- To exercise a create-first flow, you need no fixture at all. Drive the creation and read the resulting id from the URL.

```js
await page.goto(`${BASE}/example-list`, { waitUntil: "domcontentloaded" });
await page.getByRole("button", { name: "New item" }).first().click();
await page.waitForURL((u) => u.pathname.startsWith("/example-list/"), { timeout: 30000 });
const itemId = new URL(page.url()).pathname.split("/").pop();
```

## Observing and asserting

- Wait on what the surface actually renders, not on timeouts: `page.getByText("...").waitFor()`, `page.waitForSelector("...")`, `page.waitForURL(...)`.
- A first screenshot can catch a surface mid-load while an async read is still resolving. If an assertion on loaded content is flaky, wait for a concrete loaded marker, such as a real row or a resolved label, before the screenshot. Do not use a fixed delay.
- Capture console errors and failed requests. They catch runtime problems the DOM hides. A React render loop prints `Maximum update depth exceeded`. A broken read shows a failed request.

```js
page.on("console", (m) => {
    if (m.type() === "error") console.log("[browser:error]", m.text());
});
page.on("requestfailed", (r) => console.log("REQFAIL", r.url(), r.failure()?.errorText));
```

Not every `net::ERR_ABORTED` is a bug. Prefetches and polling queries abort on navigation and teardown. Judge by whether the surface actually works, not by the presence of aborts.

- Take a screenshot with `page.screenshot({ path: "<screenshot folder>/NN-step.png", fullPage: true })` and read the image back. Confirm the layout, the copy and the state look right, not only that selectors matched.

## Verifying writes: watch the requests, not only the DOM

For any surface that persists data, the DOM is not evidence that a write succeeded. A local-first surface renders the user's input immediately and only fails later, in a background request. A screenshot can look perfect while nothing has been saved. Assert on the request and response pairs:

```js
const writes = [];
const fails = [];
page.on("request", (r) => {
    const u = r.url();
    if (!u.includes("/api/")) return;
    let body = null;
    try {
        body = JSON.parse(r.postData() ?? "null");
    } catch {}
    writes.push({ url: u, body });
});
page.on("response", async (res) => {
    if (!res.url().includes("/api/") || res.status() < 400) return;
    fails.push({ url: res.url(), status: res.status(), body: (await res.text().catch(() => "")).slice(0, 300) });
});
console.log("FAILURES:", fails.length, JSON.stringify(fails, null, 2));
```

What this catches that nothing else does:

- A 4xx on a background write. `page.on("requestfailed")` does not fire for these. The request completed and the server rejected it. You need the `response` handler.
- The absence of an expected request. No new request is itself the symptom of a client-side guard silently refusing to send. Count the calls you expected.
- The actual payload. Logging the request body turns "saving is broken" into the exact wrong value that was sent.

Finally, read the persisted rows back from the database with a privileged script. Rendering correctly and persisting correctly are different claims.

## Instrumentation that lies

When you add temporary log lines to source to trace a bug, log the value at the moment it is consumed, not after. A value passed into a function and then reassigned on the next line looks correct when logged after the reassignment. The stale value that was passed in is the bug, and the log hides it.

- Log the arguments at the call site, not the object afterwards.
- State can be correct in several places and wrong in one more. Print every structure that carries the value, not only the one you suspect.
- Mark every added log line with one searchable marker. Search for it and remove every one before committing, including any inspection hook added to the global object.

## Test at the interleaving, not the happy path

Bugs in async persistence live in the timing between operations. Drive phases that deliberately vary it rather than one clean pass:

1. An action, then a pause longer than the debounce or idle timer. The work completes in isolation.
2. A second action immediately after, before the first settles. Two operations queue together.
3. Sustained input with no pause. Operations overlap continuously.
4. A return to something edited earlier. A second operation runs against already persisted state.

Each phase exercises a different path. A single "type and check it saved" pass often finds nothing.

Use a delay on typing: `page.keyboard.type(text, { delay: 25 })`. Instant typing is one large transaction and never reproduces the per-keystroke behavior a real user triggers.

## When you are done

Stop the servers you started. Delete the driver, its screenshot folder and every temporary log line you added to source. These are verification scaffolding, not committed tests.
