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
- **`options`** is a list, each option a `label` and a `description`, and neither of the two is empty. It holds no option, or two or more. The labels of one question differ, whatever their case. The label "Other" is refused in any case, because whatever shows a question adds it.
- **`multiSelect`** says whether several options can be chosen. It is false unless given, and it is true only on a question with options.
- **`answer`** is absent while the question is open. It holds `selected`, the labels the user chose, and `text`, the words the user wrote. One of the two can be empty.

A question has no status and no date. It is open while it has no answer, and it is gone once it is resolved.

### The stores

The questions of a project are in `_rusu/questions.json`, which git tracks. The questions about one user are in `_rusu/user/questions.json`, which git ignores with the rest of `_rusu/user/`, as [user-md.md](../../user-instructions/user-md.md) holds. A question is in the second store when it was raised with `user` set to true.

A store holds its questions under their `id`, in the order of the ids, so two questions raised on two branches rarely meet on one line. Under its id a question holds `path` when it has one, then `header`, `problem`, `question`, `options`, `multiSelect`, and `answer` when it has one. `options` and `multiSelect` are always written, so every question of a store has one shape. A store exists only while it holds a question. The command that removes the last one deletes the file. A store is written the way [shared-code.md](shared-code.md) writes a file of the plan tree, through a temporary file that is moved into place.

A store that is no JSON object, or that holds an entry that is no question, is refused with its path by every command. The refusal names the entry, since a merge by hand is the one way such an entry arises.

Both stores are the project's own. An install and an upgrade leave them as they are.

A command never commits. The agent that raises or resolves a question commits `_rusu/questions.json` by its path, with the plan it marked.

### The commands

Every command works from any folder of the repository. Every command takes `--json`, and then prints its result as JSON and nothing else. The notice of a user who is not set up stays out of it, as [command.md](../../cli/command.md) holds. A refusal names what is wrong and states the fix. It goes to standard error as text, also with `--json`.

A question in JSON is the question of its store with `id` first, then `user`, which is true for a question of the user's own store, and then `pathMissing` when it has a path.

**`rusu questions raise`** reads one JSON object on standard input. Its keys are `header`, `problem`, `question`, `path`, `options`, `multiSelect` and `user`. It checks the object, generates the `id`, stores the question and prints the `id`. With `--json` it prints `{"id": "q-7f3a"}`. The prose of a question and each label and description are stored without the spaces around them. It refuses these:

- input that is empty, no JSON object, or holds a key it does not know
- a missing or empty `header`, `problem` or `question`, and one that is no string
- a `question` that does not end in a question mark
- a `path` that is no plan folder and no plan file under `_rusu/plans/`
- options that break the rules of [A question](#a-question), and `multiSelect` true on a question without options
- a `multiSelect` or a `user` that is not true or false
- arguments other than `--json`
- a repository without a `_rusu/` folder
- standard input that is a terminal, since the command would wait for an object nobody sends

A `path` is read against the repository root, wherever the command runs. A plan folder is a folder of the plan tree that holds a `README.md`. A plan file is a `.md` file in a plan folder, other than `README.md`, `MEMORY.md`, `QUESTIONS.md` and `DRIFT.md`. A folder whose name starts with an underscore, such as `_docs/`, holds no plan, and neither does anything beneath it.

The form is standard input because the parts of a question are prose. Through a quoted heredoc the prose arrives untouched, in one call. As flags every apostrophe needs shell quoting, and as a named file two agents that choose one file name overwrite each other.

**`rusu questions list`** prints one line per question of both stores, in the order of the ids. A line holds the `id`, whether the question is open or answered, its `path` or a dash, and its `header`. A question of the user's own store is marked as such. `--under <path>` keeps the questions whose `path` is that path or lies beneath it. The path of `--under` is read the way [shared-code.md](shared-code.md) reads a path argument, and a `README.md` stands for its folder. A question without a path never lies under one. `--open` keeps the open ones and `--answered` the answered ones, and the two together are refused. With no question to print, it says so. With `--json` it prints a list of the questions in JSON, an empty list included.

**`rusu questions show <id>`** prints one question in full, with its answer when it has one. With `--json` it prints the question in JSON.

**`rusu questions answer <id>`** stores the answer of the user. `--select <label>` names a chosen option and can repeat. `--text <words>` holds the user's own words. It refuses a call with neither, a label the question lacks, several labels on a question that is not `multiSelect`, and a label on a question without options. A label matches only in its exact case. A label named twice counts once, and `selected` holds the labels in the order of the options. An answer to an answered question replaces the earlier one. With `--json` it prints the question with its answer in JSON.

**`rusu questions resolve <id>...`** removes each named question, answered or open. It refuses an `id` no store holds, and then removes nothing. With `--json` it prints `{"resolved": [...]}` with the ids it removed.

A refused command leaves both stores as they were.

### A path that is gone

A plan moves or is retired while a question points at it. The question stays as it is. `list` and `show` add a note to a question whose `path` no longer exists, and the JSON of both carries it as `pathMissing`. The user said "Note, this question's path doesn't exist anymore", and that it "can be done mechanically and it will only be relevant when the questions is looked at anyway".

### The marker

The commands never touch a plan. The agent that raises a question with a path sets the `[!]` marker itself and propagates it. The user said the plan files "are still prose in the end and prose is prone to inconsistencies, so it cannot automatically block the plan". The note of the marker names the question, as `awaiting answer to q-7f3a`.

## Steps

- [x] Build the two stores and the five commands, with the usage text of the binary and tests for every refusal.
- [ ] A store is checked when it is read, by every rule a question is checked by when it is raised. An entry that breaks a rule, an entry with a key a store does not hold, and an answer that fits its question in no way are refused, with the shape of a store entry as the fix.
- [ ] An `id` that stands twice is refused when a store is read, both twice in one store and once in each store. The refusal names both places and states the fix.
- [ ] A command that writes a store holds a lock on it from its read to its write, so two commands that write at the same moment both land. A lock that a dead command left behind is named in the refusal, with the fix.
- [ ] The labels of a question differ whatever their case in any script. A `header` is one line. No part holds a control character. A `question` is more than its question mark.
- [ ] A `path` that is a link leading nowhere counts as gone.
- [ ] Every refusal states its fix, also for a store that is no JSON and for `--under` with a path outside the repository.

## Open threads

- A command reads a store, changes it and writes it whole. Two commands that write one store at the same moment can lose the change of one of them. Whether a store takes a lock is undecided.
- Two branches can each generate the same `id`. A merge that keeps both then holds one key twice, and a store keeps one question per key.
