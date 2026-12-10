# Lint

## What & why

Some faults of a slice are certain and need no judgement, such as a link to a missing file, a name the code no longer holds and a comment in a code file. An agent that hunts them by reading misses some, and spends its attention on what a command finds with certainty.

## Approach

`doc_lint <folder>` reports these things for one slice, and exits non-zero when it reports any.

- **Broken links** in the slice's plan docs. Links inside a code span or a fenced block are skipped, and so are external links and anchors.
- **Names with no match in the code.** A name is taken from a code span when it looks like code, such as a path, a dotted name or a name with an underscore or mixed case. A name that ends in the extension of a tracked file is checked as a file name only. Other names are searched in the code inside the boundary. With an empty boundary the search covers everything outside the plan tree and the installed manuals.
- **Comments and docstrings** in the covered Python files. A pragma or directive a tool needs is not a comment. Every docstring is reported, including one a framework requires.

The lint is a floor. It cannot see a false claim about a name that still exists.

## Steps

- [x] Broken links, names with no match, and comments in Python
- [ ] A comment check for languages other than Python

## Open threads

- Whether the comment check for other languages stays in the lint or becomes a staged-file rule of the project.
