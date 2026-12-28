# jest

This file covers TypeScript tests that run with jest. It adds to the general testing method in [typescript-unit-tests.md](typescript-unit-tests.md), which says what is mocked and what a test asserts. It does not repeat it.

## Mocking an import

An import is mocked with `jest.mock(path, factory)` at module scope. `jest.mocked()` gives the mock its type. Each mock is reset before each test, so no test inherits the answers of another.

```ts
import { createEngine } from "@/feature/engine/engine";
import { formatItems } from "@/feature/providers";

jest.mock("@/feature/providers", () => ({
    formatItems: jest.fn(),
}));

beforeEach(() => {
    jest.mocked(formatItems).mockReset();
});

it("emits ready with formatted text", async () => {
    jest.mocked(formatItems).mockResolvedValueOnce({ a: "formatted" });
    const engine = createEngine();
    await engine.run({ items, settings });
    expect(engine.getOutput()["a"]).toBe("formatted");
});
```

**`{ virtual: true }` is only for a module that jest cannot resolve, never for an installed npm package.** A virtual mock is registered without resolving the module. A source file that imports the real package by name resolves past it and gets the real one. The test then exercises the real library while appearing to mock it, and fails in whatever way that library fails on a stub input. Without the flag, jest registers the mock against the resolved path. That is what makes the source file's own import see it.

## Fake timers

```ts
jest.useFakeTimers();
engine.run(input);
jest.advanceTimersByTime(2000);
expect(engine.getState().status).not.toBe("formatting");
jest.useRealTimers();
```

## A DOM

jest runs a test without a DOM by default. A test that renders runs in the `jest-environment-jsdom` environment, which is a package of its own.
