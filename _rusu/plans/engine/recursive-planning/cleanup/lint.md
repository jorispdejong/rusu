# Lint

## What & why

Some faults of a slice cannot be seen by reading the slice. A link to a missing file and a name the code no longer holds both take a search across the repository. An agent that hunts them by hand misses some, and spends its attention on what a command finds with certainty.

## Approach

`rusu cleanup lint <folder>` reports these findings for one slice. It exits with status one when it reports any.

- **Broken links** in the slice's plan docs. Links inside a code span or a fenced block are skipped, and so are external links and anchors.
- **Names with no match in the code.** A name is taken from a code span when it looks like code. Such a name is a path, a dotted name, or a name with an underscore, mixed case or all capitals. A path is checked against the tracked files only, and so is a name that ends in the extension of a tracked file. A name that is the stem of a tracked file matches. Other names are searched in the code inside the [boundary](../coverage.md). With an empty boundary the search covers everything outside the plan tree and the installed manuals. A dotted name also matches when each of its parts is found.

The lint is a floor. It cannot see a false claim about a name that still exists.

## Steps

- [x] Broken links and names with no match

## Open threads

- The lint cuts a name at each hyphen. So `set-up-project.md` in a code span is reported as a missing `project.md`, although the file is tracked.
