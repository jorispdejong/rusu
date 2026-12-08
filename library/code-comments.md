# Comments and docstrings in code

Every session holds this rule, so a project states it in full in its project manual and not behind a line that links to a file.

Code files hold only code. Everything about the code is written in the plan folders. A comment is one more place where information goes stale.

- **Never** write a comment that says what the code does. If the code is unclear, fix the naming or split the function.
- **Never** write a section or banner comment. A file that needs signposting is a file that needs splitting.
- **Never** write a docstring, unless a framework or interface requires one to function.
- **Never** leave commented-out code, TODOs or notes to a future reader. Delete dead code and put open questions in the plan.
- **Never** describe your own edit. The diff already says it.
