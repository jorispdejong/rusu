# TypeScript Unit Tests

This file owns how stateful TypeScript is unit-tested. Unit tests are committed tests. They are distinct from the throwaway real-dependency scripts in [typescript-test-scripts.md](typescript-test-scripts.md). A unit test mocks the seams and asserts deterministic behavior. A test script hits the real system.

State management and async lifecycles are the parts most often left untested because they look hard to test. They are not. The method below makes each tricky flow a direct, deterministic test. The guiding principle is **test state where it lives**. A state machine extracted out of the UI framework is tested as plain async logic with no DOM. Only the framework binding is tested with a render. How a project that uses React tests its stores, hooks and components is in [typescript-react.md](typescript-react.md#testing).

The examples use jest.

## Running and placing tests

The project manual names the test commands: [PROJECT.md](../docs/PROJECT.md).

- **While implementing:** run only the suites related to the files you changed.
- **A folder or a single file:** run that path only.
- **Before closing out:** run every suite once, and the test coverage report.

Tests mirror the source path. A source file `src/feature/engine/engine.ts` has its test at `tests/feature/engine/engine.test.ts`. Use `.test.ts` for non-render logic and `.test.tsx` for anything that renders. A workspace package with its own test setup follows the same patterns in that package's `tests/`.

## Prefer a framework-agnostic core, then test it without the UI framework

The highest-value, easiest-to-test design keeps a stateful pipeline's logic in a plain async **core** with no UI framework import. A thin binding wraps it. The core's state transitions are then tested as ordinary async logic, with no render and no DOM. Construct the core, feed it inputs, drive its clock, and assert its emitted states and output. Mock only the true external seams, such as a `fetch` or a database query. Never mock the core's own logic.

```ts
import { createEngine } from "@/feature/engine/engine";
import { formatItems } from "@/feature/providers";

jest.mock("@/feature/providers", () => ({
    formatItems: jest.fn(),
}));

describe("engine state machine", () => {
    beforeEach(() => {
        jest.mocked(formatItems).mockReset();
    });

    it("emits ready with formatted text on the happy path", async () => {
        jest.mocked(formatItems).mockResolvedValueOnce({ a: "formatted" });
        const engine = createEngine();
        const states: string[] = [];
        engine.subscribe((s) => states.push(s.status));

        await engine.run({ items, settings });

        expect(states).toEqual(["resolving-settings", "formatting", "ready"]);
        expect(engine.getOutput()["a"]).toBe("formatted");
    });
});
```

Assert the **transition sequence**, not just the final state. A machine that lands on `ready` having skipped `formatting` is still wrong. Collect states through the subscription and compare the array.

### The hard async-state cases this makes testable

These flows are awkward to test through a render but trivial against a plain core. Each is a direct test:

- **Superseded input.** Start `run(A)`, then `run(B)` before the work of A resolves. Assert the late result of A never overwrites the output of B. Resolve the two mocked promises out of order to force it.
- **Mid-flight dependency change.** Change a dependency, such as a selected setting, while work is in flight. Assert the affected cache invalidates and the machine re-enters without leaking the old dependency's output.
- **Abort and teardown.** Call `run`, then `dispose()` or change the input before resolution. Assert no state is emitted after teardown and that the abort signal fired.
- **Cache hit.** Call `run(A)` and await it. Call `run(A)` again. Assert the second run restores synchronously, so the mocked seam is called once.
- **Failure or partial result.** Mock the seam to reject or to return a partial result. Assert the status, and that already-resolved work survives.

Control async ordering with **deferred promises** rather than real time:

```ts
let resolveWork!: (v: Record<string, string>) => void;
jest.mocked(formatItems).mockReturnValueOnce(new Promise((r) => (resolveWork = r)));
const runA = engine.run(inputA);
engine.run(inputB);
resolveWork({ a: "stale" });
await runA;
expect(engine.getOutput()).not.toHaveProperty("a");
```

### Bounded timeouts and debounce: fake timers

Any loading timeout, debounce, or delay is tested with fake timers, never a real wait. It makes the test instant and deterministic:

```ts
jest.useFakeTimers();
engine.run(input);
jest.advanceTimersByTime(2000);
expect(engine.getState().status).not.toBe("formatting");
jest.useRealTimers();
```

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

## What not to do

- **Don't test core logic through a UI render.** It is slow, indirect, and hides which layer broke. Test the core directly. Test the UI for rendering only.
- **Don't mock a unit's own internals.** Mock only the external boundary: `fetch`, a database query, or the core when testing its binding. Mocking internals tests the mock.
- **Don't compute an expected value with the code under test.** See [the section above](#an-expected-value-never-flows-through-the-logic-it-judges). A test whose expectation flows through the logic it judges passes on every defect in that logic.
- **Don't use real timers or real `setTimeout` waits.** Fake timers make timeout and debounce tests instant and deterministic.
- **Don't assert only a machine's final state.** Assert the transition path. The wrong path can reach the right end state.
