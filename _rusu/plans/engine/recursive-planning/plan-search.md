# Plan search

## What & why

A request names files, features and terms, and never the plan that holds them. An agent that reads the tree from the top to find that plan spends its context on plans it does not need.

## Approach

`find_plans <term...>` searches every `coverage.json` in the plan tree. A covered file matches when its path contains any of the terms, whatever the case. A plan matches when one of its covered files does.

The plans are ranked by the number of distinct terms they match, then by the number of matching files, then by path. Each plan is printed with its path, the terms it misses, and its matching files, strongest first. A long file list is cut short with a count of the rest. `--limit` caps the number of plans, and the header says when more matched.

`--under <folder>` limits the search to one folder of the plan tree. A folder outside the tree is refused.

The command only reads. It matches file paths and never plan prose, so a plan that is the work itself is found by searching the prose.
