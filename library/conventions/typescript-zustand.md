# Zustand

This file covers the Zustand stores of a React app. It adds to the React conventions in [typescript-react.md](typescript-react.md) and the general TypeScript conventions in [typescript-best-practices.md](typescript-best-practices.md). It does not repeat them.

## Stores

- Shared domain state lives in Zustand stores. State that one component uses stays in that component.
- The store interface is named `[Feature]State` and uses `interface`.
- Store files are named like `use-project-tabs-store.ts`.
- The store interface orders its fields in groups: UI, initialization, data, loading, operations, reset.
- Every store has a `resetStore` action.
- Async actions use `try/finally` for loading state, and always reset it in `finally`:

```typescript
loadItems: async () => {
    set({ isLoadingItems: true });
    try {
        const items = await fetchItems();
        set({ items, isInitialized: true });
    } finally {
        set({ isLoadingItems: false });
    }
},
```

- Store actions that fail `throw`. The calling component shows the user the error.
- Per-item loading uses a record named `is[Action][Subject]: Record<string, boolean>`. It is set before the operation and cleared in `finally`.
- Cross-store calls use `.getState()`. Never call another store's hook inside a store.
- Components destructure only what they need from a store.

**Avoid:**

- A store without `resetStore`.
- Loading state reset inside `catch` instead of `finally`.
- A store action that catches an error silently.
- Using `useOtherStore()` inside a store. Use `.getState()` instead.

## A store outside a component

A store lives at module level, so its state outlives the component that filled it. It is read with `useStore.getState().field`, driven with `useStore.getState().action()` and put into a state with `useStore.setState({...})`, all without a render.

- **A test drives the store directly and renders nothing.** Reach a state through the actions of the store, or through `setState` when that is noisy.
- **Each test starts from `resetStore()`.** A store that persists also has its storage cleared, such as with `window.localStorage.clear()`. State that leaks from one test into the next makes a failure depend on the order of the tests.
