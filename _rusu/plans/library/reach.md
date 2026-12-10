# Reach

Part of [the library](README.md).

## Scope

The index of the library and the command through which a project reads the library. What a template holds belongs to [templates.md](templates.md). What an agent does with a template it took belongs to [engine/conventions.md](../engine/conventions.md).

An agent in a project cannot see the library, because the library sits in the Rusu repository. An agent that could see it would have to open every template to learn which ones fit the project.

## What exists

### The index

`library/index.toml` is the catalog of the library. It has one table per template, named by the folder and the file name without its extension, such as `[conventions.python-fastapi]`.

- **`when`** is one sentence that states the condition under which a project takes the template. It is written for the agent that chooses, so it states a fact about a project and gives no summary of the template.
- **`needs`** is the list of the templates this one adds to. A project that takes the template takes those too. A template that stands alone has no such key.

A template file holds only the convention. What the file says is read by the agent that follows the convention in a project. What the index says is read by the agent that chooses. So a sentence on when a project takes a template lives in the index and never in the template.

Every template in `library/conventions/` has one table, and every table has one file.

## What is missing

The command, and the test that holds every file to one table.

## Approach

The binary serves the library, and no part of the library is copied into a project by an install. A template that sat in a project would be found by a search and read as a rule of that project.

- **`rusu library list`** prints each template with its `when` and its `needs`. It reads the index and no template.
- **`rusu library show <name>`** prints one template as the file holds it.

Both read the source the project records, at the version it records. So the library a project sees matches the engine it holds.

A test of the binary reads the index of this repository and the files beside it, and fails on a file without a table or a table without a file.

## Steps

- [x] The index and the folder of the templates
- [ ] The two commands
- [ ] The test that holds every file to one table

## Open threads

- Each call clones the source, as `rusu init` does. Whether the binary keeps a clone per version on the machine is open.
- The prompt snippets have no tables. They enter the index when [prompts.md](prompts.md) is worked.
- The template for the rule against comments tells the agent that takes it to state the rule in full in the project manual. That sentence is for the agent that chooses, and the index has no key for it.
