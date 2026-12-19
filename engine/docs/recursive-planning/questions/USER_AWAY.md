# Raising a question while the user is away

A user who is away cannot answer in the chat, and a question asked there is gone when the session ends. So the question is stored, and it waits for the user. The rules of asking the user are in [INSTRUCTIONS.md](../INSTRUCTIONS.md), under Asking the user, which every session reads. This manual adds what holds while the user is away.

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

- **`path`** is the plan folder or the plan file the question blocks, from the repository root. A question that stands alone has none.
- **`header`** is a short label that names the question in a list. It is required.
- **`problem`** and **`question`** are required. The question ends in a question mark.
- **`options`** is the list of options. The label "Other" is refused, because whatever shows the question adds it.
- **`multiSelect`** is true when the user can choose several options.
- **`user`** is true for a question about one user. The question then goes to a store that git ignores.

A refusal names what is wrong and states the fix.

## The marker

The command never touches a plan, so a question with a path is marked in the plan by the agent that raises it.

- **The `[!]` goes on what the question blocks.** That is the step in the plan file, or the line of the plan in the Plans list of its parent.
- **The note of the marker names the question,** as `awaiting answer to q-7f3a`. A later agent finds the question by it.
- **The marker travels up,** as Ending a session in [INSTRUCTIONS.md](../INSTRUCTIONS.md) states.
- **The cursor of the folder that holds the marked line points at the question.**

## Going on

Continue on any work the question does not block. The user answers when it suits them, and a later agent resumes the plan from the answer.

Your final report names each question you raised, with its id and its header.
