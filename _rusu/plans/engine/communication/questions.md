# Questions

## What & why

Some decisions are the user's, and the user is not always there. A question written as prose in a plan folder is read and written by hand. Nothing can list the open questions of a project, tell an answered one from an open one, or hand them to something the user builds. A question about one user has no place at all, because the plan folders are committed for every user.

How an agent decides between asking in the chat and raising a question belongs to [asking.md](asking.md). The page that shows the design to a person belongs to [communication-with-the-user.md](../../docs/for-humans/maintaining-it/communication-with-the-user.md). How a command resolves its arguments and writes its files belongs to [shared-code.md](../recursive-planning/shared-code.md).

## Approach

A question is data with one fixed shape. The `rusu questions` commands are the only way to it, so no agent and no user reads or writes the store directly. The user said "Ideally, the agent would use the rusu cli for managing questions, in which case we don't really care how we store it".

### A question

A question has these parts.

- **`id`** is generated when the question is raised. It is `q-` and four characters of hexadecimal, such as `q-7f3a`, so an agent and the user can name it in the chat. No two questions of a project share one, across both stores.
- **`path`** is the plan folder or the plan file the question blocks, from the repository root with forward slashes. It is optional. A plan folder is stored without a trailing slash. The `README.md` of a plan folder stands for the folder.
- **`header`** is a short label on one line.
- **`problem`** is the situation in plain words.
- **`question`** is one sentence that ends in a question mark. It holds more than question marks.
- **`options`** is a list, each option a `label` and a `description`, and neither of the two is empty. It holds no option, or two or more. The labels of one question differ, whatever their case in any script. Two labels are compared after each is put in upper case and then in lower case, so `Straße` and `STRASSE` are one label. The label "Other" is refused in any case, because whatever shows a question adds it.
- **`multiSelect`** says whether several options can be chosen. It is false unless given, and it is true only on a question with options.
- **`answer`** is absent while the question is open. It holds `selected`, the labels the user chose, and `text`, the words the user wrote. One of the two can be empty, and not both. `selected` holds only labels of the question, in their exact case, each label once, and one label at most on a question that is not `multiSelect`.
- **`createdAt`** is the moment the question was raised, in UTC to the second, as `2026-12-21T08:03:11Z`. No agent passes it. `raise` reads the clock, and the user said "this happens automatically in the cli." A question stored before the key existed has none, so a store without it is read as it is. An answer changes nothing about it.
- **`provider` and `session`** hold the coding tool and the chat session the question was raised in, so the user can open that session again. They stand together or not at all. No agent passes them. `raise` reads them from the environment the tool gives its commands, as [Where a question was raised](#where-a-question-was-raised) says. A provider is lowercase letters, digits and dashes. A session is one word of visible characters, of a bounded length.

No part of a question or its answer holds a control character other than a line feed. The `header` holds no line break at all. A line break is a line feed, a carriage return, a vertical tab, a form feed, a next line, a line separator or a paragraph separator. So a problem or a description can run over several lines, and a list shows each header on one line.

A question has no status and no date. It is open while it has no answer, and it is gone once it is resolved.

### The stores

The questions of a project are in `_rusu/questions.json`, which git tracks. The questions about one user are in `_rusu/user/questions.json`, which git ignores with the rest of `_rusu/user/`, as [user-md.md](../user-instructions/user-md.md) holds. A question is in the second store when it was raised with `user` set to true.

A store holds its questions under their `id`, in the order of the ids, so two questions raised on two branches rarely meet on one line. Under its id a question holds `path` when it has one, then `header`, `problem`, `question`, `options`, `multiSelect`, and `answer` when it has one. `options` and `multiSelect` are always written, so every question of a store has one shape. A store exists only while it holds a question. The command that removes the last one deletes the file. A store is written the way [shared-code.md](../recursive-planning/shared-code.md) writes a file of the plan tree, through a temporary file that is moved into place. `createdAt` follows the answer, and `provider` and `session` come last when the question has them.

Both stores are the project's own. An install and an upgrade leave them as they are.

A command never commits. The agent that raises or resolves a question commits `_rusu/questions.json` by its path, with the plan it marked.

### Reading a store

Every command reads both stores whole and checks them before it acts. A store that is no JSON object is refused with its path. Each entry is checked by every rule of [A question](#a-question), the rules of an answer included. An entry holds only the keys a store writes, each once, and always holds `options` and `multiSelect`. A `path` is checked by its form alone, because the plan it names can be gone. It has the form of a plan path that [shared-code.md](../recursive-planning/shared-code.md#what-a-plan-is) holds.

A broken entry is refused with its store, its id and what breaks. The fix is the shape of a store entry, written out in the refusal, since a merge by hand is the one way a broken entry arises. The refusal carries the shape itself, because `rusu questions show` refuses the same store.

The reader of a store keeps a key that stands twice, as [shared-code.md](../recursive-planning/shared-code.md) holds, so an id that stands twice is seen. Two branches that each raise a question can draw one id, and a merge that keeps both questions leaves it twice. An id that stands twice in one store, or once in each store, is refused. The refusal names the store or both stores, and the header of each of the two questions. Its fix is to delete one of the two when they are one question, and otherwise to rename one to an id that no store holds, which the refusal names.

### The lock

`raise`, `answer` and `resolve` hold the lock `_rusu/questions.lock` from the moment they read the stores to the moment they write. So two commands that write at the same moment both land. One lock covers both stores, because `raise` draws an id that is free in both and `resolve` can write both. `list` and `show` take no lock, since a store is moved into place whole.

The lock is a file that a command creates only while it is absent, with the id of its process inside. The command removes it when it is done, also when it refuses. On Windows a lock that another command is removing at that moment refuses to be created with a denial of access, and not as a file that exists. So a denial of access on Windows counts as a held lock and is tried again, and it is reported as an error only when the lock is still denied and absent after the wait. A command that finds the lock tries again for five seconds, and then refuses. The refusal names the lock and the process in it. Its fix is to delete the lock when no command of the questions runs, and to run the command again. A command that died leaves its lock behind, and this refusal is how it is found.

### The commands

Every command works from any folder of the repository. Every command takes `--json`, and then prints its result as JSON and nothing else. The notice of a user who is not set up stays out of it, as [command.md](../../cli/command.md) holds. A refusal names what is wrong and states the fix. It goes to standard error as text, also with `--json`.

A question in JSON is the question of its store with `id` first, then `user`, which is true for a question of the user's own store, and then `pathMissing` when it has a path.

**`rusu questions raise`** reads one JSON object on standard input. Its keys are `header`, `problem`, `question`, `path`, `options`, `multiSelect` and `user`. It adds `createdAt`, `provider` and `session` itself, and refuses them on standard input as any unknown key. It checks the object, generates the `id`, stores the question and prints the `id`. With `--json` it prints `{"id": "q-7f3a"}`. The prose of a question and each label and description are stored without the spaces around them. It refuses these:

- input that is empty, no JSON object, or holds a key it does not know
- a missing or empty `header`, `problem` or `question`, and one that is no string
- a `question` that does not end in a question mark, or holds nothing but question marks
- a part that breaks the rules of its characters
- a `path` that is no plan folder and no plan file under `_rusu/plans/`
- options that break the rules of [A question](#a-question), and `multiSelect` true on a question without options
- a `multiSelect` or a `user` that is not true or false
- arguments other than `--json`
- a repository without a `_rusu/` folder
- standard input that is a terminal, since the command would wait for an object nobody sends

A `path` is read against the repository root, wherever the command runs. What a plan folder and a plan file are is held by [shared-code.md](../recursive-planning/shared-code.md#what-a-plan-is).

The form is standard input because the parts of a question are prose. Through a quoted heredoc the prose arrives untouched, in one call. As flags every apostrophe needs shell quoting, and as a named file two agents that choose one file name overwrite each other.

**`rusu questions list`** prints one line per question of both stores, in the order of the ids. A line holds the `id`, whether the question is open or answered, its `path` or a dash, and its `header`. A question of the user's own store is marked as such. `--under <path>` keeps the questions whose `path` is that path or lies beneath it. The path of `--under` is read the way [shared-code.md](../recursive-planning/shared-code.md) reads a path argument, and a `README.md` stands for its folder. A question without a path never lies under one. `--no-path` keeps the questions without a path, which is how a session meets them at its start, and it is refused together with `--under`. A path of `--under` outside the repository is refused. `--open` keeps the open ones and `--answered` the answered ones, and the two together are refused. With no question to print, it says so. With `--json` it prints a list of the questions in JSON, an empty list included.

**`rusu questions show <id>`** prints one question in full, with its answer when it has one. With `--json` it prints the question in JSON.

**`rusu questions answer <id>`** stores the answer of the user. `--select <label>` names a chosen option and can repeat. `--text <words>` holds the user's own words. It refuses a call with neither, a label the question lacks, several labels on a question that is not `multiSelect`, a label on a question without options, and text with a control character other than a line feed. A label matches only in its exact case. A label named twice counts once, and `selected` holds the labels in the order of the options. An answer to an answered question replaces the earlier one. With `--json` it prints the question with its answer in JSON.

**`rusu questions resolve <id>...`** removes each named question, answered or open. It refuses an `id` no store holds, and then removes nothing. With `--json` it prints `{"resolved": [...]}` with the ids it removed.

A refused command leaves both stores as they were.

### Where a question was raised

The user asked whether a question can "optionally capture the provider and chat session id of the session where the question was raised", and "ideally this happens automatically without the agent having to pass it to the question."

A coding tool gives the commands it runs its session in a variable of the environment. `raise` looks for these variables in this order and takes the first that holds a session.

- `CODEX_THREAD_ID` is Codex, stored as `codex`.
- `OPENCODE_SESSION_ID` is OpenCode, stored as `opencode`.
- `CURSOR_CONVERSATION_ID` is Cursor, stored as `cursor`.
- `CLAUDE_CODE_SESSION_ID` is Claude Code, stored as `claude-code`.

With none of them, the question is stored without the two keys. A value that is no session is passed over. The object on standard input never holds the two keys, and `raise` refuses them there as it refuses any unknown key.

Claude Code is looked for last. A tool started from inside another tool inherits the variables of the outer one, and Claude Code is the tool whose variable was seen to leak that way. The environment alone cannot tell which tool is the innermost, so the order is a guess for that case.

A subagent of Claude Code carries the session of the agent that spawned it. After a session is continued, Claude Code can still give the id the session started with. Gemini CLI gives its commands no session, only its hooks, so it is left out. The variable of Cursor is read from its installed code and is documented nowhere.

`show` prints the two as one line, `raised in: claude-code session <id>`, and `show --json` holds both keys. The moment stands on a line of its own, `raised at: 2026-12-21T08:03:11Z`, and `show --json` holds `createdAt`.

### A path that is gone

A plan moves or is retired while a question points at it. The question stays as it is. `list` and `show` add a note to a question whose `path` no longer leads to a file or a folder, and the JSON of both carries it as `pathMissing`. A link that leads nowhere counts as gone. The user said "Note, this question's path doesn't exist anymore", and that it "can be done mechanically and it will only be relevant when the questions is looked at anyway".

### The marker

The commands never touch a plan. The agent that raises a question with a path sets the `[!]` marker itself and propagates it. The user said the plan files "are still prose in the end and prose is prone to inconsistencies, so it cannot automatically block the plan". The note of the marker names the question, as `awaiting answer to q-7f3a`.

### The help of a command

An agent learns how to call a command from the command. The manual of the questions names the five commands and sends the agent to `--help`, as [asking.md](asking.md) holds. So the help of `raise` shows a whole call with its heredoc and says what each key holds for its reader, such as that the user reads the header in a list and the problem without the context of the work. The help of the group says that each command has a help of its own.

The help of `raise` also says that a web page the user needs for the answer is written as its full address. The address stands in the prose, where the name of the page would stand, and a question has no part of its own for a link. So whatever shows a question can turn the address into a link, and a terminal shows an address that can be opened. A header and a label hold no address, because a header stands on one line of a list and an answer names an option by its label. The commands refuse no address there, since the help is a matter of how a question reads.

## Steps

- [x] Build the two stores and the five commands, with the usage text of the binary and tests for every refusal.
- [x] A store is checked when it is read, by every rule a question is checked by when it is raised. An entry that breaks a rule, an entry with a key a store does not hold, and an answer that fits its question in no way are refused, with the shape of a store entry as the fix.
- [x] An `id` that stands twice is refused when a store is read, both twice in one store and once in each store. The refusal names both places and states the fix.
- [x] A command that writes a store holds the one lock of both stores from its read to its write, so two commands that write at the same moment both land. A lock that a dead command left behind is named in the refusal, with the fix.
- [x] The labels of a question differ whatever their case in any script. A `header` is one line. No part holds a control character other than a line feed. A `question` is more than its question mark.
- [x] A `path` that is a link leading nowhere counts as gone.
- [x] Every refusal states its fix, also for a store that is no JSON and for `--under` with a path outside the repository.
- [x] The code of the commands is a module of its own in the binary, `cli/src/questions/`, with one file per command and one each for the store, the rules and the lock. Its tests are `cli/tests/questions.rs`. The usage text of the binary lists the commands in a group of their own.
- [x] The code of the questions knows a plan through one door. The plan tree offers what says whether a path has the form of a plan folder or plan file, whether that plan exists, how a `README.md` stands for its folder, and the words of the refusal. The questions import nothing else of the plan system, and the cleanup code uses the same door where it decides what a plan file is.
- [x] The modules that serve every part of the binary, which read and write JSON, call git, resolve a path and move a file into place whole, sit at the root of the crate beside `files.rs`. [shared-code.md](../recursive-planning/shared-code.md) says so.
- [x] The files that are no plan are the README, the memory and the drift report of a plan folder. The usage text of `rusu questions` names `--no-path`.
- [x] `raise` stores the coding tool and the session it runs in when the environment holds them, and `show` prints them.
- [x] `raise` stores the moment a question is raised, and `show` prints it.

## Open threads

No open threads yet.
