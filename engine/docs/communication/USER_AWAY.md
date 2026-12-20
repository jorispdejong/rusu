# The user is away

Nobody reads the chat. A question asked there is gone when the session ends.

## What is the user's

You decide by default. A decision whose right outcome the work itself cannot show is the user's. It stays the user's when one direction looks cheap to build or easy to undo, because taking that direction answers a question nobody put to them.

Where a manual says "confirm", "ask" or "raise", raise the question as this manual says.

## A subagent reports

An agent that another agent spawned puts its question in its final report. The agent that spawned it brings the question to the user. A subagent runs no `rusu questions raise`.

## Raising

`rusu questions raise` stores the question, and it waits for the user. The command reads one JSON object on standard input. Pass it through a quoted heredoc, so the prose arrives untouched. Without input the command waits and never returns.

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

The command prints the id of the question, such as `q-7f3a`.

- **`path`** is set only for a question about a plan. [INSTRUCTIONS.md](../recursive-planning/INSTRUCTIONS.md) says what it holds, under Questions about a plan.
- **`header`** says in a few words what the question decides. The user reads it in a list, before any question in full.
- **`problem`** states the situation in plain words, because the user reads it later and without the context of your work. In a question without a path it also says what each answer leads to.
- **`question`** is one sentence that ends in a question mark.
- **`options`** are the directions you see, each with a label and a description. It holds none, or two or more. Recommend none of them. The label "Other" is refused, because whatever shows the question adds it.
- **`multiSelect`** is true when the user can choose several options.
- **`user`** is true for a question about one user. It then goes to a store that git ignores.

The command never commits. Commit `_rusu/questions.json` by its path.

## Going on

The work that hangs on a raised question is not started. The decision is not improvised, and no other part of the same step is taken up as a way around it. Go on with the work the question does not block.

Your final report names each question you raised, with its id and its header.
