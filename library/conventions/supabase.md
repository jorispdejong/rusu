# Supabase Best Practices

This manual covers projects whose database, auth, and row-level security run on Supabase. It is the working guide for schema, RLS, migrations, and the boundaries through which code reaches the database. The project's actual commands live in [PROJECT.md](../PROJECT.md).

## Access Layers

Two kinds of client reach the database, and they are kept apart.

- **A client that acts for a user** relies on the session of that user and on RLS for tenant isolation. Every query from a browser or another app on the user's device goes through one.
- **A service-role client** bypasses RLS. It exists only on a server, and is created in one module. The code that calls it has already authenticated and scoped the request. A script that runs outside any request has no session, so it uses this client too.

Queries go through one access layer, and database errors are mapped there into errors the caller understands. The behavioral contract of a query belongs to the plan for the operation it serves.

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

Service-role clients bypass RLS. They therefore sit behind a server boundary that authenticates and scopes the request. Do not add broad service-role policies to make code work. Fix the caller boundary or the user-facing RLS policy instead.

A database function that runs with elevated privileges sets `search_path = ''` and schema-qualifies every object it references. An RPC that accepts `p_user_id` or a similar auth argument validates ownership inside the function before it reads or changes scoped data.

## Migration Workflow

Migration files get their prefixes from the project's migration generator. [PROJECT.md](../PROJECT.md) names the command.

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
- A standard updated-at trigger is named `trig_<table>_b_iu_handle_updated_at` and calls one shared updated-at function.

Live Supabase CLI actions are never run automatically. `supabase db push`, `supabase db reset`, `supabase link`, `supabase unlink`, function deploys, and auth template deploys are human-run steps, unless the user explicitly asks to run them. When a task needs one of these actions, prepare the exact commands and their order.

After a migration is applied to the target database, everything generated from the schema is generated again before any query is updated.

## Change Checklist

- For a schema change: update the migration, apply it through the human-run workflow, generate again what comes from the schema, then update the queries and the owning behavior plan.
- For a query change: keep the query in the access layer, map its errors there, and document the table or RPC behavior in the plan that owns the operation.
- When renaming a table, column, view, RPC or enum: search every code root that reaches the database immediately.
