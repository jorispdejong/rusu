# Writing a memory entry

[INSTRUCTIONS.md](../INSTRUCTIONS.md) states the bar an entry must clear. This manual holds the format and what stays out.

## The format

An entry is a short title and one short paragraph.

```md
## Short title

The constraint or fact as it stands today. **Why:** the non-obvious reason. **Mistake it prevents:** the wrong thing an agent would do without this.
```

An entry carries no date.

## An example

A provider's API locks a client out for a minute when it sends requests too quickly. The throttling in the code looks over-cautious, so an agent would speed it up and break production.

```md
## Provider calls are throttled below the documented limit

Calls to the provider are spaced further apart than its documentation requires. **Why:** the provider locks the client out for a minute when requests arrive faster than this, and its documentation does not say so. **Mistake it prevents:** raising the call rate because the throttle looks too careful.
```

## What never belongs in the file

- **Behavior.** The behavioral contract is the plan's Approach, which is the what. `MEMORY.md` holds only the why.
- **Completed steps, obvious failures and experiments that revealed no lasting constraint.** The same holds for anything a reader can derive from the current plan and code.
- **Where a plan sits in the tree, why it was split or merged, and how the plans are organized.** These are process history.

## A reversal

A reversal is recorded only for the live constraint it leaves behind, and only when that constraint would trip an agent up again. The entry states the constraint as it stands today.

## Which file

An entry goes into the `MEMORY.md` of the plan folder whose concern it belongs to. A fact that matters to several child folders lives in their shared parent.
