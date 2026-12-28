# Templates

## What & why

A project that takes up a language, a framework or a tool writes its convention from nothing. A template that grew out of one project states that project's choices as rules, such as a user id on every log call, one result type for every query and a named component library.

How a convention lives in a project belongs to [engine/project-instructions/conventions.md](../engine/project-instructions/conventions.md).

## Approach

The templates are the files of `library/conventions/`. They cover Python and TypeScript with their unit tests and test scripts, and a handful of frameworks and tools.

Once a template is written into a project, the library plays no further part. So a template carries no version and depends on little else. A link from a template to the project manual, to the user instructions or to another template is written for the conventions folder of a project, with the first two one folder up. A template links to another template only when its `needs` in the index names that one, so a project that takes it never holds a link to a missing file. The `needs` names every template it builds on, also those that a needed template needs in turn. Nothing checks this by itself, so whoever changes a template or its `needs` checks it by hand.

The list is grouped only when a clear grouping shows itself.

A template holds only what is true of any project that uses its language, framework or tool.

- A template holds only the convention, as the agent that follows it in a project reads it. When a project takes a template is stated in the index, which belongs to [reach.md](reach.md).
- A language has a template for its best practices, one for its unit tests and one for its test scripts. A framework template adds to its language template and does not repeat it. It names the templates it adds to at its top.
- Python code that runs as a service has a template of its own, `python-service`, for logging, async code, cancellation, retries and queries. A Python project without a service needs none of these, and `python-fastapi` and `python-langgraph` both build on them.
- A rule that holds only where two parts of the stack meet has a template that needs both, such as `typescript-supabase`.
- A rule that holds only for a product with a certain feature, such as a sign-in or saved data, stands in a section that opens on that feature. `playwright` has such sections. A feature is no part of the stack, so no template exists for it to move to.
- The general testing templates name no test runner. `typescript-jest` holds what is particular to jest.
- A template names no command of a project. Where it needs one, it links to the project manual.
- A template names no value of a user, such as a test account or a key. Where it needs one, it links to the user instructions, as [engine/user-instructions/user-md.md](../engine/user-instructions/user-md.md) holds.
- A framework template prescribes no folder layout, because the code tree follows the plan tree. It states its separation rules without folder names.
- A template is for a choice a project makes, such as a language, a framework or a tool. A rule every project starts with is a section of the project manual a new project receives, which belongs to [engine/project-instructions/starter-files.md](../engine/project-instructions/starter-files.md).
- The best practices template and the test scripts template of each language hold the rule against comments. The one docstring a template requires is that of a tool a model reads in order to call it.
- A review is a reading of the best practices template, so the library holds no separate review template.
- A kind of tool that many products offer has one template for what holds whatever the product is, and one template per product that adds to it. The issue tracker is such a kind. `issues` holds the line between a tracker and the plan folders, and `linear` holds how that is done in Linear.

### The kinds of rule

A template holds rules of these kinds, and the kind decides what happens to a rule.

- **A fact of the part** is true wherever the part is used, such as a limit of an API. It stays. A fact that holds for some versions only is checked against the documentation or by trying it, and leaves once it no longer holds.
- **A rule of Rusu** follows from Rusu itself, such as code without comments. It stays.
- **A rule of one project** names something only that project has, such as a user id on every log call or a component library. It leaves. When a general rule stands behind it, that rule stays without the name.
- **A rule of another part of the stack** holds only for a project that also uses that part, such as a rule of Next.js in a template on React. It moves to the template of that part, which is made when the library has none. So React, Next.js and Zustand each have a template, and the `needs` of a template in the index names only what every project that takes it uses.
- **A matter of choice** fits any project on the part, and a good project may do otherwise. The ban on `useMemo` is one. What a template does with it waits for q-2adf.

The test runs in order. Picture a project that uses the part, and nothing else but what the `needs` names. A rule that is false there or points at nothing belongs to one project or to another part. Of a rule that makes sense there, ask whether a good project on the part could do the opposite. When it could, the rule is a matter of choice.

The answer to q-2adf decides the following.

- **Left out.** The rewrite removes the choices. Where a developer keeps the choices they always make then has no home, so it is raised as a question.
- **Marked as a choice.** Each choice stands apart from the rest of its template, with its reason and when it does not fit.
- **Kept as a rule.** The choices stay as they are. The sentence above on what a template holds is rewritten to say that the library carries one way of working.

Under the last two answers, the choices a developer always makes live in the templates.

### Tools outside the repository

Such a tool has rules an agent cannot read from the code, such as where a design is drawn. The library covers the issue tracker in general, Linear, LangSmith and Supabase. Which further tools get a template waits for q-b681. The general rule that a screen is designed before it is built belongs to [design-step.md](design-step.md), and a template for a design tool adds to whatever form that rule gets.

How an idea is weighed is true of a request from any source, so it belongs to the intake manual of the engine, which [entering-and-leaving.md](../engine/recursive-planning/entering-and-leaving.md) holds. `issues` links to it and holds only what happens to the issue.

An issue names its plan, and a plan names no issue, because an issue changes without a commit and nothing flags a plan that names it.

## Steps

- [x] The templates, free of the rules of one project and of another part of the stack, with the index and the docs figures that draw them
- [x] The line between `issues` and the intake manual
- [!] The matters of choice in the templates, awaiting answer to q-2adf
- [!] Templates for further tools outside the repository, awaiting answer to q-b681
- [!] Whether the status Ready of `issues` and `linear` splits in two, awaiting answer to q-de75

## Open threads

No open threads yet.

## Supporting docs

- Before rewriting a template, read [rules-in-the-templates.md](_docs/rules-in-the-templates.md), which names the matters of choice and what each kind of rule looks like.
