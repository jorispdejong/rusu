# React Testing Library

This file covers tests that render React with React Testing Library. It adds to the general testing method in [typescript-unit-tests.md](typescript-unit-tests.md) and the React conventions in [typescript-react.md](typescript-react.md). It does not repeat them.

Keep the stateful logic in a framework-agnostic core and test it there. This file covers the React layers on top. They need a DOM, so the test runner runs these tests in an environment that provides one, such as jsdom.

## Hooks and thin React bindings: render and act

A hook, or a thin store or adapter binding, is tested with `renderHook` from `@testing-library/react`. Wrap every state-changing call in `act`. Use `waitFor` for async settling. When the binding's only job is lifecycle over a separately tested core, the tests are lifecycle assertions:

- Mount triggers one run on the mocked core.
- An input change re-runs and disposes or aborts the prior run.
- Unmount disposes the core.
- An unrelated re-render, such as a prop the core ignores, does **not** re-run.

```tsx
import { renderHook, waitFor } from "@testing-library/react";

const { result, rerender, unmount } = renderHook(({ input }) => useEngine(input), {
    initialProps: { input: inputA },
});
await waitFor(() => expect(result.current.status).toBe("ready"));
rerender({ input: inputB });
expect(mockEngine.dispose).toHaveBeenCalledTimes(1);
unmount();
expect(mockEngine.dispose).toHaveBeenCalledTimes(2);
```

Mock the core here. The binding test verifies wiring, not the core's logic, since the core has its own tests. Each layer's test stays focused on that layer's responsibility.

## Components

Component tests (`.test.tsx`) use `render`, `screen`, `fireEvent` and `waitFor`. A part the test is not about, such as a heavy child component, can be stubbed with a component that only passes its children through.

Query by accessible role or label (`getByLabelText`, `getByRole`, `getByTitle`), assert on what the user sees, and drive interactions with `fireEvent`. For a status-driven component, feed each status as a prop and assert the rendered branch rather than reaching into internal state.

```tsx
render(<StatusTrigger status='loading' />);
expect(screen.getByLabelText("Loading")).toBeTruthy();
```
