# Lint

## What & why

Some faults of a slice cannot be seen by reading the slice. A link to a missing file and a name the code no longer holds both take a search across the repository. An agent that hunts them by hand misses some, and spends its attention on what a command finds with certainty.

## Approach

`rusu cleanup lint <folder>` reports these things for one slice. It returns them as findings, so it exits with one when it reports any.

- **Broken links** in the slice's plan docs. Links inside a code span or a fenced block are skipped, and so are external links and anchors.
- **Names with no match in the code.** A name is taken from a code span when it looks like code, such as a path, a dotted name or a name with an underscore or mixed case. A name that ends in the extension of a tracked file is checked as a file name only. Other names are searched in the code inside the boundary. With an empty boundary the search covers everything outside the plan tree and the installed manuals.

The lint is a floor. It cannot see a false claim about a name that still exists.

A comment in a code file is no finding of the lint. The agent that cleans a slice reads its code, and removes a comment by the rule every agent holds.

## Steps

- [x] Broken links and names with no match
