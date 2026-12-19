# Questions

## What & why

Some decisions are the user's, and the user is not always there. A question written as prose in a plan folder is read and written by hand. Nothing can list the open questions of a project, tell an answered one from an open one, or hand them to something the user builds. A question about one user has no place at all, because the plan folders are committed for every user.

How an agent decides between asking in the chat and raising a question belongs to [manuals.md](manuals.md). The page that shows the design to a person belongs to [communication-with-the-user.md](../../docs/for-humans/maintaining-it/communication-with-the-user.md). How a command resolves its arguments and writes its files belongs to [shared-code.md](shared-code.md).

## Approach

A question is data with one fixed shape. The `rusu questions` commands are the only way to it, so no agent and no user reads or writes the store directly. The user said "Ideally, the agent would use the rusu cli for managing questions, in which case we don't really care how we store it".

### A question

A question has these parts.

- **`id`** is generated when the question is raised. It is `q-` and four characters of hexadecimal, such as `q-7f3a`, so an agent and the user can name it in the chat. No two questions of a project share one, across both stores.
- **`path`** is the plan folder or the plan file the question blocks, from the repository root with forward slashes. It is optional. A plan folder is stored without a trailing slash. The `README.md` of a plan folder stands for the folder.
- **`header`** is a short label.
- **`problem`** is the situation in plain words.
- **`question`** is one sentence that ends in a question mark.
- **`options`** is a list, each option a `label` and a `description`. It holds no option, or two or more. The labels of one question differ. The label "Other" is refused, because whatever shows a question adds it.
- **`multiSelect`** says whether several options can be chosen. It is false unless given.
- **`answer`** is absent while the question is open. It holds `selected`, the labels the user chose, and `text`, the words the user wrote. One of the two can be empty.

A question has no status and no date. It is open while it has no answer, and it is gone once it is resolved.

### The stores

The questions of a project are in `_rusu/questions.json`, which git tracks. The questions about one user are in `_rusu/user/questions.json`, which git ignores with the rest of `_rusu/user/`, as [user-md.md](../../user-instructions/user-md.md) holds. A question is in the second store when it was raised with `user` set to true.

A store holds its questions under their `id`, in the order of the ids, so two questions raised on two branches rarely meet on one line. A store exists only while it holds a question. The command that removes the last one deletes the file.

Both stores are the project's own. An install and an upgrade leave them as they are.

A command never commits. The agent that raises or resolves a question commits `_rusu/questions.json` by its path, with the plan it marked.

### The commands

Every command works from any folder of the repository. Every command takes `--json`, and then prints its result as JSON and nothing else. A refusal names what is wrong and states the fix.

**`rusu questions raise`** reads one JSON object on standard input. Its keys are `header`, `problem`, `question`, `path`, `options`, `multiSelect` and `user`. It checks the object, generates the `id`, stores the question and prints the `id`. It refuses these:

- input that is no JSON object, and a key it does not know
- a missing or empty `header`, `problem` or `question`
- a `question` that does not end in a question mark
- a `path` that is no plan folder and no plan file under `_rusu/plans/`
- options that break the rules of [A question](#a-question)
- arguments other than `--json`

The form is standard input because the parts of a question are prose. Through a quoted heredoc the prose arrives untouched, in one call. As flags every apostrophe needs shell quoting, and as a named file two agents that choose one file name overwrite each other.

**`rusu questions list`** prints one line per question of both stores, in the order of the ids. A line holds the `id`, whether the question is open or answered, its `path` or a dash, and its `header`. A question of the user's own store is marked as such. `--under <path>` keeps the questions whose `path` is that path or lies beneath it. `--open` keeps the open ones and `--answered` the answered ones. With no question to print, it says so.

**`rusu questions show <id>`** prints one question in full, with its answer when it has one.

**`rusu questions answer <id>`** stores the answer of the user. `--select <label>` names a chosen option and can repeat. `--text <words>` holds the user's own words. It refuses a call with neither, a label the question lacks, several labels on a question that is not `multiSelect`, and a label on a question without options. An answer to an answered question replaces the earlier one.

**`rusu questions resolve <id>...`** removes each named question, answered or open. It refuses an `id` no store holds, and then removes nothing.

### A path that is gone

A plan moves or is retired while a question points at it. The question stays as it is. `list` and `show` add a note to a question whose `path` no longer exists, and the JSON of both carries it as `pathMissing`. The user said "Note, this question's path doesn't exist anymore", and that it "can be done mechanically and it will only be relevant when the questions is looked at anyway".

### The marker

The commands never touch a plan. The agent that raises a question with a path sets the `[!]` marker itself and propagates it. The user said the plan files "are still prose in the end and prose is prone to inconsistencies, so it cannot automatically block the plan". The note of the marker names the question, as `awaiting answer to q-7f3a`.

## Steps

- [ ] Build the two stores and the five commands, with the usage text of the binary and tests for every refusal.

## Open threads

- A project that upgrades can hold `QUESTIONS.md` files with open questions. What becomes of them is undecided.
