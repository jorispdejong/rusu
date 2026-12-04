# Supabase Best Practices

This manual covers projects whose database, auth, and row-level security run on Supabase. It adds to the general Python manual at [../python/BEST_PRACTICES.md](../python/BEST_PRACTICES.md). A project takes this manual only when it uses Supabase.

It is the working guide for schema, RLS, migrations, generated types, and the boundaries through which app and API code reach the database. The project's actual commands live in [PROJECT.md](../../../_docs/PROJECT.md).

## Scope

The Supabase plan owns the shared access surfaces, the schema workflow, and the generated-type workflow. Domain behavior does not move here because it is implemented with Supabase. Each domain contract stays in the plan that owns it.

- Schema, RLS, migrations, generated types, the app and API base helpers, and generic database functions belong to the Supabase plan and this manual.
- App-side query wrapper contracts are documented in the app-side Supabase plan.
- API-side shared base contracts are documented in the API-side Supabase plan.
- API-side table and RPC query modules are documented by the behavior plans that own them.
- The generated `Database` type is shared across the whole repository. Narrow aliases over it live in one file per concern.

## Access Layers

App code imports its Supabase helpers from one app-side Supabase folder. The browser and server bases share one `QueryResult<T>` contract. A successful result has `data` and `error: null`. A failed result has `data: null` and a normalized error.

Browser query wrappers rely on the current Supabase session and RLS for tenant isolation. A wrapper uses the authenticated executor when the query needs the current user's id. It uses the unauthenticated executor only when the client session and RLS are enough.

Server query wrappers may use the service-role admin client only inside server-only route or action code that has already authenticated and scoped the request. Service-role access stays out of browser code. Admin wrappers are not responsible for request authentication.

The API backend creates its service-role client in one client module. Shared helpers, such as async client creation, chunked batch insertion, generated-id RPC calls, and database error mapping, live in the API-side Supabase base. Domain query modules may depend on those helpers. The behavioral contract of a query module belongs to the plan for the domain operation it exposes.

## Type Model

The generated database types file is the source of truth for the current database shape. It is generated from Supabase.

- App code imports narrow row and payload aliases from the per-concern alias files when an alias exists.
- An alias is derived from `Database` or is a `Pick` of it. An alias file never describes the schema independently.
- The alias files have no barrel. A caller imports from the concern file directly.
- A generated table `Row` lists the table's computed fields under its `ComputedFields` key. Computed fields are the functions that take the row as their argument. `select("*")` never returns them. A query gets one only by naming it.
- A row alias for a table with computed fields is therefore the `Row` without its computed fields, built with one shared helper type. A query that names a computed field types that field on its own result.
- A generated JSON column is typed `NonNullable<Json>` when the column is `not null`, and `Json | null` otherwise. A value cast for a write into a `not null` JSON column is cast to `NonNullable<Json>`.
- Code uses the full generated types directly when it constructs a typed Supabase client, or when a low-level helper must work against the whole generated schema.
- After a schema change is applied to the database, the database types are regenerated before any alias or query wrapper is updated.

## Schema Model

- Table and column names are lowercase snake_case.
- Foreign keys are explicit.
- Ownership and lookup columns are indexed.
- Mutable rows carry `created_at` and `updated_at` timestamps.
- Flexible metadata is stored as JSONB.
- RLS is enabled on every user-visible table.

Soft deletion is table-specific. A table gets soft-delete columns or views only when its owning behavior plan calls for recoverable or auditable deletion.

## RLS and Auth

Every table visible to authenticated users has RLS enabled in the migration that creates or exposes it. A policy either compares the row's `user_id` to `auth.uid()`, or traces ownership through the parent table with an `exists` subquery. Child data usually authorizes through the `user_id` of the parent row that owns it.

Service-role clients bypass RLS. They therefore sit behind server or API boundaries that authenticate and scope the request before calling admin or backend helpers. Do not add broad service-role policies to make code work. Fix the caller boundary or the user-facing RLS policy instead.

A database function that runs with elevated privileges sets `search_path = ''` and schema-qualifies every object it references. An RPC that accepts `p_user_id` or a similar auth argument validates ownership inside the function before it reads or changes scoped data.

## Migration Workflow

Migration files get their prefixes from the project's migration generator. [PROJECT.md](../../../_docs/PROJECT.md) names the command.

Larger changes are split by responsibility:

- Table, constraint, and index changes go in `*_table.sql`.
- Policies go in `*_rls.sql`.
- Triggers go in `*_triggers.sql`.
- RPCs and helper functions go in `*_functions.sql`.

A small change stays in one file when the concern is genuinely one unit.

SQL style:

- Keywords are lowercase.
- Object names are lowercase snake_case.
- Indexes are named `idx_<table>_<column>`.
- A standard updated-at trigger is named `trig_<table>_b_iu_handle_updated_at` and calls the project's shared updated-at function.

Live Supabase CLI actions are never run automatically. `supabase db push`, `supabase db reset`, `supabase link`, `supabase unlink`, function deploys, and auth template deploys are human-run steps, unless the user explicitly asks to run them. When a task needs one of these actions, prepare the exact commands and their order.

After a migration is applied to the target database, refresh the generated types with the project's type-generation command. [PROJECT.md](../../../_docs/PROJECT.md) names it. Then update a per-concern alias file only for aliases that belong to the app-side public type surface. Add an alias only when a caller imports it.

## Query Chains in Python

The formatter owns the layout of a fluent call chain, at the line length set in the project's formatter configuration. A chain that fits stays on one line. A chain that does not fit is broken across lines with one operation each:

```python
result = await client.table("items").select("id,owner_id").eq("owner_id", owner_id).execute()

result = (
    await client.table("item_events")
    .select("*")
    .eq("item_id", item_id)
    .order("created_at")
    .execute()
)
```

Both forms are what the formatter produces, so neither is a style choice. Run the formatter rather than hand-wrapping. The formatter collapses a hand-wrapped chain that fits.

**Avoid:**

- Hand-wrapping a chain the formatter would collapse.

## Change Checklist

- For a schema change: update the migration, apply it through the human-run workflow, regenerate the database types, update the per-concern aliases when needed, then update the app and API wrappers and the owning behavior plan.
- For an app wrapper change: keep the wrapper in the app-side Supabase folder, return `QueryResult<T>`, normalize errors through the shared mapper, and document the wrapper contract in the app-side Supabase plan or the owning plan.
- For an API query change: use the shared base helpers, map database errors into the API's typed error vocabulary when the caller needs domain errors, and document the table or RPC behavior in the plan that owns the operation.
- When renaming a table, column, view, RPC, enum, or generated alias: search every code root that reaches the database, and the shared type exports, immediately.
