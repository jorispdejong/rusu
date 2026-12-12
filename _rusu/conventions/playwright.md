# Driving a site with Playwright

A unit test cannot see what a page paints, what it logs in the browser or what a click does. A headless browser can. This file holds how an agent starts an app of the workspace and drives it with Playwright to check its own work. A driver is throwaway. It is never a committed test.

Both apps are open sites. Nothing here signs in, and nothing writes to a database.

## What is in place

- `playwright` is a dev dependency of the root `package.json`. A driver imports `chromium` from `playwright`.
- The browser itself lives in a cache of the machine, shared by every project on it, and not in `node_modules`. A driver that fails with "Executable doesn't exist" needs the browser of this Playwright version, which `bunx playwright install chromium` fetches once.

## The servers a driver talks to are the ones the run started

Other projects on the same machine run servers on common ports. A process that answers on port 3000 may belong to another codebase, and a check against it says nothing about Rusu. So a run starts its own servers on ports it chose, drives only those, and stops only those.

- **Pick a port with no listener.** `lsof -iTCP:<port> -sTCP:LISTEN` prints nothing for a free port. A port with a listener is taken, whoever holds it.
- **Start the app on that port,** such as `bun run --filter @rusu/docs dev -- --port 3101`. The ports in the `dev` scripts, 3000 and 3001, are for a person. A driver uses its own.
- **Write the output of each server to its own log file** in the scratch folder of the session. The log holds the real cause when the server does not come up.
- **Wait for the server by polling, not by sleeping a fixed time.** A dev server takes seconds to bind. Until then `curl` answers `000`, which is also its answer for a server that failed to start.

```bash
for i in $(seq 1 30); do
  code=$(curl -s -o /dev/null -w "%{http_code}" "http://localhost:$PORT/")
  [ "$code" = "200" ] && break
  sleep 2
done
```

- **Stop the servers you started, by process id, when the run ends.** A server you did not start is someone else's and stays up.
- **A run leaves no tracked file changed.** `git status --short` is clean of the run's traces when it ends.

A sandboxed agent cannot bind a port, reach localhost or launch Chromium. The server, the polling and the driver run with the sandbox off.

To check the built site and not the dev server, run `bun run build` and then `next start` on the chosen port. A header, a redirect or a file that Next.js only produces in a build is checked there.

## A driver

- A driver is an `.mjs` file that `node` runs directly. It stands at the root of the repository under a name that starts with `test_`, such as `test_docs_outline.mjs`. Git ignores that name, and from the root the driver finds `playwright`. A driver in a folder outside the repository cannot import it. Its screenshots go to the scratch folder of the session.
- A driver reads the port from an environment variable and refuses to run without it. No default can then point it at a server the run did not start.
- The driver, its screenshots and every log line added to source for it are deleted when the check is done.

```js
import { chromium } from 'playwright';

const port = process.env.APP_PORT;
if (!port) throw new Error('APP_PORT is not set');
const base = `http://localhost:${port}`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

page.on('console', message => {
  if (message.type() === 'error') console.log('[browser:error]', message.text());
});
page.on('pageerror', error => console.log('[page:error]', error.message));
page.on('response', response => {
  if (response.status() >= 400) console.log('[http]', response.status(), response.url());
});

await page.goto(`${base}/install`, { waitUntil: 'networkidle' });
await page.getByRole('heading', { level: 1, name: 'Install' }).waitFor();
await page.screenshot({ path: `${process.env.SHOTS}/01-install.png`, fullPage: true });

await browser.close();
```

## Observing

- **Find an element the way a reader does,** by its role and its name or by its text. A class name is no contract and changes with the next restyle.
- **Wait on what the page renders, never on a fixed delay.** `page.getByText(...).waitFor()` and `page.waitForURL(...)` end the moment the page is ready, and fail with a reason when it never is.
- **Listen for errors of the browser console, page errors and failed responses.** A page can look right while React reports a hydration mismatch or an image answers 404.
- **Read every screenshot back.** A selector that matched proves an element exists. Only the image shows that the layout, the copy and the state are right.
- **Check the widths the page promises.** A page is looked at at a phone width near 390 pixels and at 1440 pixels, since each has its own layout.
- **A state that needs an action is reached by doing the action.** Click, press the key, scroll, and then assert. A copy button is checked by clicking it and reading its label, and the clipboard needs the `clipboard-read` permission on the context.
- **Not every aborted request is a bug.** A prefetch aborts when the page navigates. Judge by whether the page works.
