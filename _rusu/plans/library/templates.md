# Templates

## What & why

A project that takes up a language, a framework or a tool writes its convention from nothing. A template that grew out of one project states that project's choices as rules, such as a user id on every log call, one result type for every query and a named component library.

How a convention lives in a project belongs to [engine/project-instructions/conventions.md](../engine/project-instructions/conventions.md).

## Approach

The templates are the files of `library/conventions/`. They cover Python and TypeScript with their unit tests and test scripts, and a handful of frameworks and tools.

Once a template is written into a project, the library plays no further part. So a template carries no version and depends on little else. A link from a template to the project manual, to the user instructions or to another template is written for the conventions folder of a project, with the first two one folder up.

The list is grouped only when a clear grouping shows itself.

A template holds only what is true of any project that uses its language, framework or tool.

- A template holds only the convention, as the agent that follows it in a project reads it. When a project takes a template is stated in the index, which belongs to [reach.md](reach.md).
- A language has a template for its best practices, one for its unit tests and one for its test scripts. A framework template adds to its language template and does not repeat it. It names the templates it adds to at its top.
- A template names no command of a project. Where it needs one, it links to the project manual.
- A template names no value of a user, such as a test account or a key. Where it needs one, it links to the user instructions, as [engine/user-instructions/user-md.md](../engine/user-instructions/user-md.md) holds.
- A framework template prescribes no folder layout, because the code tree follows the plan tree. It states its separation rules without folder names.
- A template is for a choice a project makes, such as a language, a framework or a tool. A rule every project starts with is a section of the project manual a new project receives, which belongs to [engine/project-instructions/starter-files.md](../engine/project-instructions/starter-files.md).
- The best practices template and the test scripts template of each language hold the rule against comments. The one docstring a template requires is that of a tool a model reads in order to call it.
- A review is a reading of the best practices template, so the library holds no separate review template.
- A kind of tool that many products offer has one template for what holds whatever the product is, and one template per product that adds to it. The issue tracker is such a kind. `issues` holds the line between a tracker and the plan folders, and `linear` holds how that is done in Linear.

## Steps

- [~] Templates for the conventions that reach outside a repository, such as a design tool and an issue tracker
- [ ] Refine and rewrite the templates, so each holds only what is true of any project that uses its part of the stack

## Open threads

- Whether a developer keeps a set of templates they always take.
- Whether an issue names its plan or a plan names its issue. `issues` holds the first.
- Whether Ready is one status, or a status an agent sets and a second one the user sets as the word to build.
- How an idea is taken in is stated in `issues`. It holds for a request from any source, so its home may be the intake manual of the engine.
