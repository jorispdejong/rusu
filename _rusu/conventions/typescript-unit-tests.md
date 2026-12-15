# TypeScript unit tests

These rules hold for the unit tests of the workspace. A unit test is committed. It mocks the seams and asserts behavior that is the same on every run. The tests run with the test runner of Bun, `bun test`, and import from `bun:test`.

State and async work are the parts most often left untested, because they look hard to test. The method below makes each of them a direct test. Its principle is to test state where it lives. Logic pulled out of React is tested as plain code with no DOM.

## Running and placing tests

- **A package with tests has a `test` script that runs `bun test`.** From the root, `bun run test` runs every package. `bun run --filter @rusu/docs test` runs one. Inside a package, `bun test tests/content-tree` runs one folder or one file.
- **While implementing, run the tests of the files you changed.** Before the session ends, the checks of [PROJECT.md](../PROJECT.md) run once in full.
- **A test mirrors the path of its source.** `src/content-tree/build-tree.ts` has its test at `tests/content-tree/build-tree.test.ts`. A test file ends in `.test.ts`.
- **A test imports its source through the path alias of its package,** `@/` in an app and `#` in a package.
- **The folder `tests/` is covered by the type check and the lint of its package.** A test that does not compile fails `check-types`.

## A plain core, tested without React

The design that is easiest to test keeps the logic in a plain module that imports neither React nor Next.js. A component, a hook or a route only calls it. The test builds the input, calls the module and asserts on what comes back.

```ts
import { describe, expect, test } from 'bun:test';

import { buildTree } from '@/content-tree/build-tree';

describe('buildTree', () => {
  test('orders the pages by the number before each name, depth first', () => {
    const tree = buildTree([
      { path: '01-for-agents/02-reference/index.md', source: '# Reference\n' },
      { path: 'index.md', source: '# Rusu Docs\n' },
      { path: '01-for-agents/index.md', source: '# For agents\n' },
      { path: '01-for-agents/01-install.md', source: '# Install\n' },
    ]);

    expect(tree.pages.map(page => page.route)).toEqual(['/', '/for-agents', '/for-agents/install', '/for-agents/reference']);
  });
});
```

- **A core takes what it reads as an argument.** `buildTree` takes the files as a list. A second module reads them from the disk. The test then needs no disk and no mock, and the edge cases are one literal each.
- **Each refusal has a test.** A core that throws on a bad input, such as a page without a title, has a test that feeds it that input and asserts on the message.
- **A machine with states is asserted on its whole path.** A machine that lands on `ready` after skipping `formatting` is still wrong. Collect the states through its subscription and compare the list.

## Mocking a seam

A seam is where the code under test meets something outside it, such as `fetch`, the disk or the clock. Only a seam is mocked. A mock of a unit's own logic tests the mock.

- **A seam that can be passed in is passed in.** A function that takes its reader, its clock or its fetcher as a parameter is tested with a plain function, and nothing is mocked.
- **A seam that is imported is mocked with `mock.module`.** The call sits at the top level of the test file. The mocked export is a `mock()`, reset in `beforeEach`.

```ts
import { beforeEach, expect, mock, test } from 'bun:test';

import { run } from '@/feature/engine';
import { formatItems } from '@/feature/providers';

mock.module('@/feature/providers', () => ({ formatItems: mock() }));

const formatItemsMock = formatItems as ReturnType<typeof mock>;

beforeEach(() => {
  formatItemsMock.mockReset();
});

test('returns the formatted text', async () => {
  formatItemsMock.mockResolvedValueOnce({ a: 'formatted' });

  expect(await run(['a'])).toEqual({ a: 'formatted' });
  expect(formatItems).toHaveBeenCalledTimes(1);
});
```

`bun:test` has no `jest.mocked`. The cast above is the one place a test names the mock type.

### Order between async steps

The order in which two async steps finish is controlled with a promise the test resolves itself, never with a real wait.

```ts
let resolveWork!: (value: Record<string, string>) => void;
formatItemsMock.mockReturnValueOnce(new Promise(resolve => (resolveWork = resolve)));

const first = run(['a']);
const second = run(['b']);
resolveWork({ a: 'stale' });
```

These cases are awkward through a render and direct against a plain core.

- **Superseded input.** Start one run, then a second before the first resolves. The late result of the first never overwrites the second.
- **Teardown.** Start a run, then dispose. Nothing is emitted afterwards.
- **A cache hit.** Run the same input twice. The seam is called once.
- **A failure.** The seam rejects. The state says so, and work that already resolved survives.

### Time

`bun:test` in the version of Bun this workspace pins cannot move a fake clock forward. `jest.advanceTimersByTime` does not exist in it. So code that waits takes its timer as a parameter, and the test passes one that it fires by hand.

```ts
type Schedule = (callback: () => void, delayMs: number) => void;

export const resetAfter = (schedule: Schedule, reset: () => void) => schedule(reset, COPIED_RESET_MS);
```

```ts
let fire!: () => void;
const schedule: Schedule = callback => (fire = callback);
const reset = mock();

resetAfter(schedule, reset);
expect(reset).not.toHaveBeenCalled();
fire();
expect(reset).toHaveBeenCalledTimes(1);
```

A test never waits on a real `setTimeout`. A real wait makes the test slow, and it fails on a loaded machine.

## An expected value never flows through the logic it judges

A test that computes its expected answer by calling the code under test reproduces that code's defects and certifies them. It reads as a passing test forever, and the greener the suite the more it is trusted. This is the one test defect that gets worse with age, so it is stated precisely.

**The rule.** A test may share the implementation's **data**: the same table, the same committed artifact, the same theme object, the same fixture document. It may call implementation functions to **construct an input** or to **read a result back**. It may not obtain its **expected value** by calling, or by transcribing, the function whose output it is judging. A test is self-confirming when the expected and the actual flow through the same decision, not when they flow from the same bytes.

**What an expected value may be instead:** a literal written by hand, a value derived arithmetically from raw data the implementation also reads, a property of the output that holds independently (a gap, a containment, an ordering, a ratio the mathematics fixes), or a committed artifact a person approved.

The distinction is sharp in practice. Copy the examples below rather than reasoning from the sentence alone.

### Legitimate, and not to be "fixed"

- **Sharing a data table, deriving the answer from it.** A text-measuring test reads the same font-metrics table the `measure()` function reads. It then re-derives every expected width arithmetically from raw font fields: advances, kerning pairs, units per em. `measure()` never appears on an expected side. That is what lets the test genuinely check face selection and kern suppression.
- **Calling the implementation to build an input.** A line-wrapping test calls `measure()` to compute the width budget it then wraps against. The assertions are line counts and word integrity. Constructing an input is not borrowing an expectation.
- **Calling the implementation to read a result back.** A test that applies a patch, reads the written value with the resolver, and expects a hand-written literal is reading, not predicting.
- **Passing a value in and asserting it came out.** A serializer test hands a theme to the serializer over a hand-built scene and asserts the emitted colour is the one it passed. That is a data-flow claim, and it shares no formatting logic.
- **A committed artifact as the expected side.** Golden files, approved images, and reference corpora. Their authority comes from a person having approved them. The test holds the code to what was approved.
- **Determinism and idempotence.** `f(x) === f(x)` is tautological by construction. It is correct when that _is_ the claim, such as no hidden mutable state or agreement across two runtimes, and when a neighbouring assertion against a committed baseline carries the correctness.
- **A cross-field invariant over resolved output.** Asserting that a resolved element's tracking equals its own tracking-em times its own size catches a cascade that resolved the two fields from different ancestors.

### Self-confirming, and to be rewritten

- **Predicting a coordinate with the projection that placed it.** Computing a category's expected pixel centre by calling the band scale's own `toUnit` cannot fail, whatever `toUnit` does.
- **Restating a definition.** Asserting `digestStatistics(doc, labels)` equals `digestRecorded(recordStatistics(doc, labels))` when that composition _is_ the definition.
- **Transcribing a formula line.** Asserting `toUnit(c)` equals `bandStart(c) + bandwidth / 2` when that expression is the implementation's own body, character for character.
- **Minting a fixture's checked field with the checker's producer.** A fixture whose digest is produced by the very function the validator compares it against makes that validation rule unfalsifiable everywhere the fixture is used.

A formula that must be encoded in a test is written with **test-side literal constants**, never imported from the implementation. Spelling `2 + Math.sqrt(24.1) * 0.9` rather than importing the two tuning constants is what makes changing a constant break the test.

### The worked example

Every series label on a line chart was drawn about fourteen pixels from the curve it named, on a chart whose series are twenty-four pixels apart. Each label sat nearer a neighbouring series than its own. The test asserting a label sits at its series' end computed that end with the engine's own comparison and its own tie-break. It produced the same wrong endpoint and passed.

The rewrite kept the same fixture and the same document, which is the shared data. It changed where the expectation came from: each label's own type box, measured through `measure()`, must contain its series' curve end and no other series' end. That is a property of the drawing, independently computed, and it fails on the defect.

The same move fixed a bracket test. It had computed a category's expected centre through the band scale's `toUnit`. It now reads the category list from the document (data) and computes the centre from the geometric rule that a band's centre sits at `(index + 0.5) / count` of the plot width (logic). The padding terms cancel out of that expression, so the test states the placement rule rather than the implementation's arithmetic.

## What a test avoids

- **Core logic tested through a render.** It is slow and indirect, and it hides which layer broke.
- **A mock of the unit's own internals.** Only a seam is mocked.
- **An expected value computed with the code under test.** See [the section above](#an-expected-value-never-flows-through-the-logic-it-judges).
- **A real wait.** A promise the test resolves and a timer the test fires make the test instant and the same on every run.
- **Only the final state of a machine.** The wrong path can reach the right end.
