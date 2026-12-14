# The library

No project has to write its conventions from nothing. The library holds conventions that a project can take and make its own.

## Outside every project

The library is part of Rusu, and stands outside every project. It holds templates, a flat list with one template for each language, framework or tool. A template is a quick way to start one convention, and nothing more. Its index, `index.toml`, says when a project takes each template, and which other templates it adds to.

The library also keeps prompts. A prompt is a request kept in a file, which a user sends by naming the file. An install places them in `_rusu/prompts/`.

## Taking a template

An agent that is about to write code in a language, a framework or a tool that no convention names goes to the library. `rusu library list` prints the index, and reads no template. When a template fits, the agent asks the user whether to take it, together with the templates it adds to. On a no, nothing is written.

On a yes, `rusu library show <name>` prints each template, at the version of Rusu the project holds. The agent writes each one into `_rusu/conventions/`, with a line in `PROJECT.md` that says when to read it.

## Owned by the project

A template that is written into a project is the project's own text. An agent changes it as it changes any convention. The project keeps no record of the template or of its version, so a later change to the template never reaches a project that took it.
