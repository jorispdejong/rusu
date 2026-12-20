# Raising a question while the user is away

A user who is away cannot answer in the chat, and a question asked there is gone when the session ends. So the question is stored, and it waits for the user. The rules that hold for every question are in [AGENTS.md](../../../AGENTS.md) at the root of the project, under Asking the user. This manual adds what holds while the user is away.

Work about a plan has rules of its own for a question, such as the path it carries, what the plan shows while it waits and how the work resumes from its answer. They are in the agent manual of recursive planning, [INSTRUCTIONS.md](../recursive-planning/INSTRUCTIONS.md), under Questions about a plan.

## Raising

Raise the question with `rusu questions raise`. It reads one JSON object on standard input. Pass the object through a quoted heredoc, so its prose arrives untouched. Called without input, the command waits for it and never returns.

```
rusu questions raise <<'EOF'
{
  "path": "_rusu/plans/files/readonly/ingest.md",
  "header": "Split taking in a file",
  "problem": "Taking in a file and making it searchable are two separate jobs, and the plan for both has grown long.",
  "question": "Should the plan for taking in a file split into a plan for each job?",
  "options": [
    { "label": "Split", "description": "Two plans in a new folder, one for taking in a file and one for search." },
    { "label": "Keep one plan", "description": "The two jobs stay in one plan." }
  ]
}
EOF
```

The command prints the id of the question, such as `q-7f3a`. These are the keys of the object.

- **`path`** is set only for a question about a plan, and the agent manual of recursive planning says what it holds. Every other question has none.
- **`header`** is a short label that names the question in a list. It is required.
- **`problem`** and **`question`** are required. The question ends in a question mark.
- **`options`** is the list of options. The label "Other" is refused, because whatever shows the question adds it.
- **`multiSelect`** is true when the user can choose several options.
- **`user`** is true for a question about one user. The question then goes to a store that git ignores, because the other questions are committed for every user.

A refusal names what is wrong and states the fix.

The command never commits. Commit `_rusu/questions.json` by its path, with the work the question belongs to. The store of the questions about one user is ignored by git.

## How a question is written

- **A question stays neutral.** It states the crossroad and its plausible directions, and stops. It picks none of them and recommends none, because a recommendation is solutioning nobody asked for.
- **A question has one shape.** The problem states the situation in plain words, for a reader who lacks the context of the work. One sentence asks the question. The options are the plausible directions, each with a label and a description. A question has no option, or two or more.
- **A question about no single piece of work stands alone.** It is about a request that has no place yet, about how to work in the project, or about one user. Nothing else gives its reader the context, so its problem also says what each answer leads to.
- **The header names the question in a list.** The user reads the list before any question in full, so the header says in a few words what the question decides.

## Going on

Continue on any work the question does not block. The user answers when it suits them, and a later agent resumes the work from the answer.

Your final report names each question you raised, with its id and its header.
