# Supabase in TypeScript

This file covers TypeScript code that reaches Supabase. It adds to [supabase.md](supabase.md), which holds the schema, the policies and the migrations, and to the general TypeScript conventions in [typescript-best-practices.md](typescript-best-practices.md).

## Query results

The JavaScript client returns a failed query as `error` in the result and does not throw, unless the query asks for that with `throwOnError()`. The error is checked before the data is read. An empty result alone does not mean that no row matched.

## Generated types

The generated database types file is the source of truth for the current database shape. It is generated from Supabase, with the command that [PROJECT.md](../PROJECT.md) names.

- App code imports narrow row and payload aliases from the per-concern alias files when an alias exists.
- An alias is derived from `Database` or is a `Pick` of it. An alias file never describes the schema independently.
- An alias is added only when a caller imports it.
- The alias files have no barrel. A caller imports from the concern file directly.
- A generated table type lists the table's computed fields under its `ComputedFields` key. Computed fields are the functions that take the row as their argument. `select("*")` never returns them. A query gets one only by naming it.
- A row alias for a table with computed fields is therefore the `Row` without its computed fields, built with one shared helper type. A query that names a computed field types that field on its own result.
- The generated `Json` type includes `null`. A value cast for a write into a `not null` JSON column is cast to `NonNullable<Json>`.
- Code uses the full generated types directly when it constructs a typed Supabase client, or when a low-level helper must work against the whole generated schema.
- After a migration is applied to the target database, the types are regenerated before any alias or query is updated.
