# React, Next.js and Zustand

This file covers React, Next.js (App Router), Zustand, and React Testing Library. A project takes it only when it uses them. It adds framework rules on top of the general TypeScript conventions in [typescript-best-practices.md](typescript-best-practices.md) and the general testing method in [typescript-unit-tests.md](typescript-unit-tests.md). It does not repeat them.

## Core philosophy

State belongs in the right layer. Local UI state lives in `useState`, shared domain state in Zustand stores, and server data in query utilities.

No `useMemo`. No optional props for one-off contexts.

## Next.js routes and files

- Route entry points live in the App Router's `app/` tree as `page.tsx`. Route handlers live under `app/api/` as `route.ts`.
- Route files stay thin. They authenticate, redirect, read route params, and hand off to concern-owned code.
- Default exports only for Next.js page files.
- **A dev-only route's entry point is named `page.dev.tsx`.** Workbenches and state galleries exist to be looked at while building. Configure `dev.tsx` as a page extension only outside a production build. Such a route is then absent from the production route table, and its code never reaches a production bundle. The rest of the folder is named normally, since only the entry point decides whether the route exists.
- **An import is never used only after a loop whose body ends in a `return` or `throw`.** The Turbopack dev server reads the statements after such a loop as unreachable. An import used only there gets no binding, so the dev build throws `<name> is not defined` when that code runs. A webpack production build and ts-jest unit tests do not show it. A search that returns from inside a loop lives in its own function, and the caller acts on what it returns.

## Components

- `"use client"` is the very first line of any client component, with no blank lines or imports above it.
- Exported components use PascalCase: `ProjectWorkspace`, `FileRow`.
- Component props interfaces are named `[ComponentName]Props` and use `interface`, not `type`.
- Props are destructured in the component signature.
- Early returns for empty, null or loading states happen **before** any event handler definition:

```typescript
export const ItemActionButtons = ({ items, isInline }: ItemActionButtonsProps) => {
    const { isLoadingItems } = useItemStore();

    if (isLoadingItems) return <Skeleton className='h-[30px] rounded-md' />;
    if (items.length === 0) return null;

    const handleAddAll = async () => { ... };

    return ( ... );
};
```

- Use the project's class-name utility (`cn()`) for dynamic class names, never string concatenation.
- `Suspense` with a skeleton fallback wraps async feature areas.
- Complex derivations (filtering, sorting, deduplication) are extracted to named variables or utility functions, not inline in JSX.
- No `useMemo`. No `React.memo`.

**Avoid:**

- `"use client"` anywhere but the very first line.
- Early returns defined after event handler declarations.
- Inline className string concatenation instead of `cn()`.
- `useMemo` or `React.memo`.
- A props interface defined with `type`.

## Event handlers

- Local handlers are prefixed with `handle`: `handleClose`, `handleDrop`.
- Callback props from a parent are named `on[Action]`: `onOpenChange`, `onDone`.
- Guard clauses at the top: `if (isLoading) return;`.
- Call `e.stopPropagation()` on child elements inside a clickable parent, or wherever event bubbling would trigger an unintended parent handler.
- Call `e.preventDefault()` in form submit handlers.
- Async handlers use try/catch/finally and toast on error.

```typescript
const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    setIsSubmitting(true);
    try {
        await submitAction(formData);
        toast.success("Done");
        onOpenChange(false);
    } catch (error) {
        toast.error(error instanceof Error ? error.message : "Failed");
    } finally {
        setIsSubmitting(false);
    }
};
```

**Avoid:**

- Local handlers named `onClick` or `onChange`. Use the `handle` prefix.
- An async handler with no error handling.
- A child click handler without `e.stopPropagation()` when the parent is also clickable.
- A form submit handler missing `e.preventDefault()`.

## State (Zustand)

- The store interface is named `[Feature]State` and uses `interface`.
- Store files are named like `use-project-tabs-store.ts`.
- The store interface orders its fields in groups: UI, initialization, data, loading, operations, reset.
- Every store has a `resetStore` action.
- Async actions use `try/finally` for loading state, and always reset it in `finally`:

```typescript
fetchItems: async () => {
    set({ isLoadingItems: true });
    try {
        const { data, error } = await fetchItemsQuery();
        if (error || !data) throw new Error(error?.message || "Failed to fetch items");
        set({ items: data, isInitialized: true });
    } finally {
        set({ isLoadingItems: false });
    }
},
```

- Store actions that fail `throw`. The calling component handles the toast.
- Per-item loading uses a record named `is[Action][Subject]: Record<string, boolean>`. It is set before the operation and cleared in `finally`.
- Cross-store calls use `.getState()`. Never call another store's hook inside a store.
- Components destructure only what they need from a store.

**Avoid:**

- A store without `resetStore`.
- Loading state reset inside `catch` instead of `finally`.
- A store action that catches an error silently. Always throw, toast, or log.
- Using `useOtherStore()` inside a store. Use `.getState()` instead.

## Hooks

- Custom hooks are arrow function constants: `export const useItemNotes = (itemId: string | null) => { ... }`.
- Hook files are named like `use-file-uploads.ts`.
- A hook returns a named object, never a tuple with more than two elements.
- Loading states are granular per operation: `isLoadingNotes`, `isCreatingNote`, `isUpdatingNote: Record<string, boolean>`.
- Error state is typed as `string | null`.
- Async operations use `console.error` for logging and `toast.error` for user feedback.
- Early returns for missing preconditions sit at the top of each operation: `if (!itemId) return;`.
- CRUD operations are named `onCreate[Subject]`, `onUpdate[Subject]`, `onDelete[Subject]`.
- `useState` carries a generic where the type is not inferable: `useState<Note[]>([])`.

**Avoid:**

- A hook returning a tuple with more than two elements.
- A single `isLoading` boolean in a hook that performs multiple async operations.
- CRUD operations named `add`, `remove` or `edit` instead of `onCreate`, `onDelete`, `onUpdate`.
- A caught error with no logging and no user feedback.
- A missing generic on `useState` where the type is not inferable.

## Loading and error states

- Use the project's one shared loading icon component for spinners.
- Use the shadcn `Skeleton` for skeleton placeholders.
- Use the project's shared `toast` utility for user feedback.
- A loading button is disabled, shows the loading icon, and changes its action text ("Adding...", "Creating...").
- A list uses per-item loading via `Record<string, boolean>`, not a single `isLoading`.
- Error messages use `err instanceof Error ? err.message : "fallback"`. Never expose raw unknown values.
- Empty states are dedicated components, not inline JSX.
- State check priority: loading, then error, then empty, then normal render.

**Avoid:**

- A second spinner component beside the shared loading icon.
- A single `isLoading` boolean for a list that needs per-item loading.
- `toast.error(String(error))`. Use the `instanceof Error` check instead.
- Inline JSX for empty states. Use a dedicated component.

## API routes and data fetching

- Route handlers are typed: `async function POST(request: NextRequest): Promise<NextResponse<SuccessType | ErrorResponse>>`.
- The auth check is the first thing in a route handler.
- Parse and validate the request body after auth. Return `{ status: 400 }` for missing required fields.
- Catch all errors at the route level. Never let the route throw unhandled.
- Use `console.error` for error logging in route handlers.
- Client-side and server-side database queries go through the project's query wrappers in the database access layer.
- Browser calls to the backend API go through one shared request helper. It adds the address, the session token, the JSON body and the refusal message.
- Query functions return `QueryResult<T>`. Callers always check `if (error || !data)`.

```typescript
export async function POST(request: NextRequest): Promise<NextResponse<ItemResponse | ErrorResponse>> {
    try {
        const authHeader = request.headers.get("authorization");
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return NextResponse.json({ error: "Missing or invalid authorization header" }, { status: 401 });
        }
        await verifyToken(authHeader.replace("Bearer ", ""));

        const body = await request.json();
        if (!body.item) {
            return NextResponse.json({ error: "item is required" }, { status: 400 });
        }

        const result = await processRequest(body.item);
        return NextResponse.json(result);
    } catch (error) {
        console.error("Error:", error);
        return NextResponse.json({ error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
    }
}
```

**Avoid:**

- A route handler missing the auth check.
- A route handler missing a return type.
- A route handler that does not catch errors at the top level.
- Manual database client instantiation outside the database access layer.
- A hand-built `fetch` to the backend API with its own token and error-body parsing.
- A query function that does not return `QueryResult<T>`.

## Testing

The general method in [typescript-unit-tests.md](typescript-unit-tests.md) applies. Keep the stateful logic in a framework-agnostic core and test it there. This section covers the React layers on top. The toolchain is jest with ts-jest, the `jest-environment-jsdom` test environment, `@testing-library/react`, and `@testing-library/jest-dom`. A global setup file imports `jest-dom`, mocks `global.fetch`, and runs `jest.resetAllMocks()` before each test.

### Zustand stores: drive getState() directly

A Zustand store is tested without rendering. Call actions and read state through `getState()`. The `beforeEach` essentials:

- `useStore.getState().resetStore()`. Every store has `resetStore` (see [State](#state-zustand)), and it is what makes each test start clean.
- `window.localStorage.clear()` if the store persists. jsdom provides `localStorage`.

Mock the store's external seams (the API client, streaming, database queries) with `jest.mock` at module scope, and reset them per test. Seed mid-flow state with `useStore.setState({...})` when reaching it through actions is noisy. Act with `getState().action()`. Assert with `getState().field`.

```ts
beforeEach(() => {
    window.localStorage.clear();
    jest.mocked(fetchRecentSettings).mockReset();
    useSettingsStore.getState().resetStore();
});

it("falls back to the bundled setting when no recent one resolves", async () => {
    jest.mocked(fetchRecentSettings).mockResolvedValueOnce({ data: [], error: null });
    await useSettingsStore.getState().initialize();
    expect(useSettingsStore.getState().selectedSetting.id).toBe(BUNDLED_FALLBACK_ID);
});
```

### Hooks and thin React bindings: render and act

A hook, or a thin store or adapter binding, is tested with `renderHook` from `@testing-library/react`. Wrap every state-changing call in `act`. Use `waitFor` for async settling. When the binding's only job is lifecycle over a separately tested core, the tests are lifecycle assertions:

- Mount triggers one run on the mocked core.
- An input change re-runs and disposes or aborts the prior run.
- Unmount disposes the core.
- An unrelated re-render, such as a prop the core ignores, does **not** re-run.

```tsx
import { act, renderHook, waitFor } from "@testing-library/react";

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

### Components: React Testing Library with virtual package mocks

Component tests (`.test.tsx`) use `render`, `screen`, `fireEvent` and `waitFor`. Stub the project's own workspace packages with `jest.mock(path, factory, { virtual: true })`, so a component renders without pulling in the real UI kit, toast, or formatters. Mock `cn` to a simple class joiner, `Button` and `Textarea` to `forwardRef` passthroughs, and `toast` to `jest.fn()`s.

**`{ virtual: true }` is for the project's own workspace packages only, never for an installed npm package.** A virtual mock is registered without resolving the module. A source file that imports the real package by name resolves past it and gets the real one. The test then exercises the real library while appearing to mock it, and fails in whatever way that library fails on a stub input. Drop the flag for anything in `node_modules`, and jest registers the mock against the resolved path. That is what makes the source file's own import see it.

Query by accessible role or label (`getByLabelText`, `getByRole`, `getByTitle`), assert on what the user sees, and drive interactions with `fireEvent`. For a status-driven component, feed each status as a prop and assert the rendered branch rather than reaching into internal state.

```tsx
jest.mock(
    "@workspace/ui/lib/utils",
    () => ({
        cn: (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(" "),
    }),
    { virtual: true }
);

render(<StatusTrigger status='loading' />);
expect(screen.getByLabelText("Loading")).toBeInTheDocument();
```

### Test scripts and the request scope

A [test script](typescript-test-scripts.md) cannot run Next.js request-scoped code. A request-scoped database client that calls `cookies()` from `next/headers` throws `` `cookies` was called outside a request scope `` when run outside Next.js.

### What not to do

- **Don't skip `resetStore()` or `localStorage.clear()`** in store tests. Cross-test state leakage makes failures order-dependent and unreproducible.
