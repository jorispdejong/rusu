# Next.js

This file covers Next.js with the App Router. It adds to the React conventions in [typescript-react.md](typescript-react.md) and the general TypeScript conventions in [typescript-best-practices.md](typescript-best-practices.md). It does not repeat them.

## Routes and files

- Route entry points live in the App Router's `app/` tree as `page.tsx`. Route handlers live under `app/api/` as `route.ts`.
- Route files stay thin. They authenticate, redirect, read route params, and hand off to concern-owned code.
- Default exports only for the files Next.js requires one in, such as a page or a layout.
- **A dev-only route's entry point is named `page.dev.tsx`.** Workbenches and state galleries exist to be looked at while building. Configure `dev.tsx` as a page extension only outside a production build. Such a route is then absent from the production route table, and its code never reaches a production bundle. The rest of the folder is named normally, since only the entry point decides whether the route exists.

## Client components

- `"use client"` is the very first line of any client component, with no blank lines or imports above it.

## Route handlers

- Route handlers are typed: `async function POST(request: NextRequest): Promise<NextResponse<SuccessType | ErrorResponse>>`.
- A route handler that is not public checks who is calling before anything else.
- Parse and validate the request body after that check. Return `{ status: 400 }` for missing required fields.
- Catch all errors at the route level. Never let the route throw unhandled.
- Use `console.error` for error logging in route handlers.

```typescript
export async function POST(request: NextRequest): Promise<NextResponse<ItemResponse | ErrorResponse>> {
    try {
        const caller = await readCaller(request);
        if (!caller) {
            return NextResponse.json({ error: "Not signed in" }, { status: 401 });
        }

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

- A route handler that is not public and does not check its caller.
- A route handler missing a return type.
- A route handler that does not catch errors at the top level.

## Request-scoped code

Code that calls `cookies()` or `headers()` from `next/headers` runs only while Next.js handles a request. Called from a script or a plain test, it throws `` `cookies` was called outside a request scope ``. Logic that has to run outside a request takes the value it needs as an argument.
