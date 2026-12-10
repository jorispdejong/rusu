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

A way to read one file from a source that is neither a folder nor a GitHub repository.

## Approach

The binary serves the templates, and an install copies no template into a project. A template that sat in a project would be found by a search and read as a rule of that project.

- **`rusu library list`** prints each template with its `when` and its `needs`. It reads the index and no template.
- **`rusu library show <name>`** prints one template as the file holds it. A name the index does not hold is refused, and the refusal names `rusu library list`.

Both read the source the project records, at the version it records. So the library a project sees matches the engine it holds. Both find the record by walking up from the current folder.

### One file on demand

A command fetches only the file it prints, and the source is never cloned for it. So `list` fetches the index, and `show` fetches the index and one template.

- **A source that is a folder** is read through git, as the file stands at the tag of the version.
- **A source that is a GitHub repository** is read with `curl` from the raw address of the file at that tag.
- **Any other source** is refused, with a message that says it serves no single file.

A file the source lacks at that version is refused by its path and the version.

### The reader of the index

The binary reads the index itself. It reads a table header of a folder and a name, a `when` with a quoted value, and a `needs` with a list of quoted names on one line. A line that breaks this is refused with its line number, and so is a table without a `when`.

### The test

A test of the binary reads the index of this repository and the files beside it. It fails on a file without a table, on a table without a file, and on a `needs` that names no table.

## Steps

- [x] The index and the folder of the templates
- [x] The two commands
- [x] The test that holds every file to one table

## Open threads

- The prompts have no tables. They enter the index when [prompts.md](prompts.md) is worked.