# React and Next.js

These rules hold for the React and Next.js code in `apps/` and `packages/ui`. They add to [typescript-best-practices.md](typescript-best-practices.md) and to [workspace.md](workspace.md), and do not repeat them. Both apps use the App Router of Next.js.

Both apps are sites that are read. Neither has a signed-in user, a database or an API of its own. A rule for one of those is written when the first one arrives.

## Routes

- **A route is a folder in `src/app/` with a `page.tsx`.** A route that answers without a page, such as one that serves a file, is a `route.ts`.
- **A route file stays thin.** It reads the route parameters, sets the metadata and hands off to the code of its concern, which lives outside `src/app/`. A section, a figure or a helper written into `page.tsx` sits where no plan path points at it.
- **Default exports exist only where Next.js needs them:** in `page.tsx`, `layout.tsx`, `not-found.tsx`, `robots.ts`, `sitemap.ts` and the config files. Everything else is a named export.
- **A page is built ahead of time unless it cannot be.** Neither site holds anything that differs per request. A page whose paths come from content lists them in `generateStaticParams` and sets `dynamicParams` to `false`, so an unknown path is a 404 and never a page rendered on demand.
- **An import is never used only after a loop whose body ends in a `return` or a `throw`.** The Turbopack dev server reads the statements after such a loop as unreachable. An import used only there gets no binding, so the dev build throws `<name> is not defined` when that code runs. A production build does not show it. A search that returns from inside a loop lives in its own function, and the caller acts on what it returns.

## Server and client components

A component is a server component unless it needs the browser. A client component ships its code to every reader, and a server component ships none.

- **A component is a client component only when it holds state, handles an event or reads something only the browser has,** such as the scroll position, the clipboard or the current path.
- **`'use client'` is the very first line of a client component,** with nothing above it.
- **The client part is the smallest piece that needs it.** A page with one button that copies text is a server component that renders a small client button. "The whole page is a client component because one part clicks" sends the whole page to the browser.
- **A file that reads the file system or another server-only source is imported only by server components.** Imported by a client component, it fails the build or leaks into the bundle.

## Components

- A component is a named arrow function constant in PascalCase, such as `export const SiteHeader = (...) => ...`. The default export of a route file is a function declaration.
- The props of a component are an `interface` named `[ComponentName]Props`, and are destructured in the signature.
- Early returns for an empty or missing state come before any handler is defined.

```tsx
export const TableOfContents = ({ headings }: TableOfContentsProps) => {
  const { activeId } = useActiveHeading(headings.map(heading => heading.id));

  if (headings.length === 0) return null;

  return ( ... );
};
```

- A class name that depends on a condition is built with `cn()` from `@rusu/ui/class-names`, never by joining strings.
- A value worked out from props, such as a filtered or sorted list, gets a named variable or a function above the JSX. It is not worked out inline in the JSX.
- No `useMemo` and no `React.memo`.
- A prop that only one caller passes, to get one special case, is a second component and not an optional prop.

## Handlers

- A handler defined in a component is prefixed with `handle`, such as `handleCopy`. A callback a parent passes in is named `on[Action]`, such as `onOpenChange`.
- A guard clause comes first, such as `if (isCopied) return;`.
- An async handler catches its error. It shows the reader what happened and logs the error with `console.error`. A handler that fails in silence leaves a button that seems to do nothing.

## Hooks

- A custom hook is a named arrow function constant, in a file named after it, such as `use-active-heading.ts`.
- A hook returns a named object, never a tuple of more than two elements.
- `useState` carries its type where it cannot be inferred, such as `useState<string | null>(null)`.
- An effect that listens to something stops listening in its cleanup.

## Links, images and fonts

- A link inside the site is the `Link` of `next/link`.
- A link to another site, the other app included, is the `ExternalLink` of `@rusu/ui/external-link`. It opens a new tab, shows the arrow and says so to a screen reader.
- An image file is rendered with `next/image`. The mark of Rusu is always a file of the kit in `packages/brand`, imported through `@rusu/brand/logo/`. It is never redrawn as markup in a component.
- A font is loaded only in `packages/ui/src/fonts.ts`.

## Testing

No tool that renders a component is installed, so no test renders one. Logic that needs a test lives in a plain module beside the component, with no import of React or Next.js, and is tested there with the method of [typescript-unit-tests.md](typescript-unit-tests.md). `build-tree.ts` in the docs is such a module: the routes and components only call it.

What a page renders is checked in a browser. Read [playwright.md](playwright.md) before you drive one.

Adding a tool that renders components in tests is a change to the stack, and a decision for the user.
