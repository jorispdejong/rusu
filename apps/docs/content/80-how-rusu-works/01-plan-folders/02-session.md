# A session

An agent arrives with one request and knows nothing yet. What it does first and last is the same in every session, so the plans stay true from one agent to the next.

## One session

Drift is reconciled before the request. The plans of the request are found before the work starts, by reading down the tree, and a request that no plan holds gets a new plan in the tree first. The agent works on the code and its plan together. Before it stops, it sets the markers and the cursor, commits by named path, and stamps coverage last.
