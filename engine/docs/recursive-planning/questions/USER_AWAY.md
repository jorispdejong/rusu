# Raising a question while the user is away

[INSTRUCTIONS.md](../INSTRUCTIONS.md) states the rules of asking the user. This manual holds how a question is raised while the user is away, so it waits for the user.

## Raising

Raise the question with `rusu questions raise`. It reads one JSON object on standard input. Pass the object through a quoted heredoc, so its prose arrives untouched.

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

- **`path`** is the plan folder or the plan file the question blocks, from the repository root. A question that no plan can hold has none.
- **`header`**, **`problem`** and **`question`** are required. The question ends in a question mark.
- **`options`** holds no option, or two or more. Their labels differ. The label "Other" is refused, because whatever shows the question adds it.
- **`multiSelect`** is true when the user can choose several options.
- **`user`** is true for a question about one user. The question then goes to a store that git ignores.

A refusal names what is wrong and states the fix.

## The marker

The command never touches a plan. When the question has a path and blocks a step, mark the plan yourself.

1. Set the blocked step to `[!]` with the note `awaiting answer to q-7f3a`, naming your question.
2. Propagate the marker to the parent, and keep walking up while the change is visible.
3. Point the cursor of the plan folder at the question.

## Going on

Continue on any work the question does not block. The user answers when it suits them, and a later agent resumes from the answer as the agent manual says.

Your final report names each question you raised, with its id and its header.
