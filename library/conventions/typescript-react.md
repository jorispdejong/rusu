# React

This file adds the rules for React to the general TypeScript conventions in [typescript-best-practices.md](typescript-best-practices.md). It does not repeat them.

## Core philosophy

State belongs in the right layer. Local UI state lives in `useState`, shared domain state in a store, and server data in query utilities.

No `useMemo`. No optional props for one-off contexts.

## Components

- Exported components use PascalCase: `ProjectWorkspace`, `FileRow`.
- Component props interfaces are named `[ComponentName]Props` and use `interface`, not `type`.
- Props are destructured in the component signature.
- Early returns for empty, null or loading states happen **before** any event handler definition:

```typescript
export const ItemActionButtons = ({ items, isLoading, onAdd }: ItemActionButtonsProps) => {
    if (isLoading) return <ItemActionsSkeleton />;
    if (items.length === 0) return null;

    const handleAddAll = async () => { ... };

    return ( ... );
};
```

- A class name that depends on a condition is built with one class-name helper, never by string concatenation.
- `Suspense` with a skeleton fallback wraps async feature areas.
- Complex derivations (filtering, sorting, deduplication) are extracted to named variables or utility functions, not inline in JSX.
- No `useMemo`. No `React.memo`.

**Avoid:**

- Early returns defined after event handler declarations.
- Inline className string concatenation.
- `useMemo` or `React.memo`.
- A props interface defined with `type`.

## Event handlers

- Local handlers are prefixed with `handle`: `handleClose`, `handleDrop`.
- Callback props from a parent are named `on[Action]`: `onOpenChange`, `onDone`.
- Guard clauses at the top: `if (isLoading) return;`.
- Call `e.stopPropagation()` on child elements inside a clickable parent, or wherever event bubbling would trigger an unintended parent handler.
- Call `e.preventDefault()` in form submit handlers.
- Async handlers use try/catch/finally and show the user the error.

```typescript
const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    setIsSubmitting(true);
    setSubmitError(null);
    try {
        await submitForm(formData);
        onOpenChange(false);
    } catch (error) {
        setSubmitError(error instanceof Error ? error.message : "Failed");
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

## Hooks

- Custom hooks are arrow function constants: `export const useItemNotes = (itemId: string | null) => { ... }`.
- Hook files are named like `use-file-uploads.ts`.
- A hook returns a named object, never a tuple with more than two elements.
- Loading states are granular per operation: `isLoadingNotes`, `isCreatingNote`, `isUpdatingNote: Record<string, boolean>`.
- Error state is typed as `string | null`.
- A failed async operation is logged with `console.error` and shown to the user.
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

- Spinners, skeleton placeholders and messages to the user each have one shared component or utility.
- A loading button is disabled, shows the shared spinner, and changes its action text ("Adding...", "Creating...").
- A list uses per-item loading via `Record<string, boolean>`, not a single `isLoading`.
- Error messages use `err instanceof Error ? err.message : "fallback"`. Never expose raw unknown values.
- Empty states are dedicated components, not inline JSX.
- State check priority: loading, then error, then empty, then normal render.

**Avoid:**

- A second spinner component beside the shared one.
- A single `isLoading` boolean for a list that needs per-item loading.
- `String(error)` as the message a user reads. Use the `instanceof Error` check instead.
- Inline JSX for empty states. Use a dedicated component.

## Data fetching

- Browser calls to one backend go through one shared request helper. It holds what every call needs, such as the address, the headers and the reading of an error response.

**Avoid:**

- A hand-built `fetch` in a component or a hook that repeats what the helper does.
