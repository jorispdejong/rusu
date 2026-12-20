# Memory

## The order at session start belongs to recursive planning

The entry file never tells a session to list the questions. **Why:** drift is reconciled before anything else, and only the agent manual of recursive planning knows about drift. A rule in the entry file is read first, so an agent would act on a question before it learns that drift comes first. **Mistake it prevents:** moving "list the questions without a path at the start of a session" into `AGENTS.md` or into a manual of this part.

## Communication names no marker

The manuals of this part never mention `[!]`, a cursor, an Approach or a plan folder. **Why:** the user wants "only a clear bridge" between the two parts, and a marker is how a plan shows a question, not how a user is asked. **Mistake it prevents:** writing the marker steps back into a case manual because that is where an agent raises the question.
