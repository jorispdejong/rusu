# Querying LangSmith

This is how to query the traces of agent runs with the LangSmith Python SDK. It covers the general mechanics, independent of what you are investigating. Agent-specific caveats, such as which tools never appear in a trace, live with the agent's own plan.

A trace is the record of what the model was sent and what it sent back: the system prompt, the bound tool list, the tool calls with their arguments, the reasoning and the results. Anything you would otherwise infer about a run by re-deriving it from config or reading it off a downstream artifact, read here instead.

## Connecting

The SDK reads its credentials and the tracing project name from `LANGSMITH_*` environment variables. The key and the tracing project are the user's own, and the [user instructions](../USER.md) name the env file that holds them. A script never handles the key itself. Credentials are never written into an instruction, a plan or a script.

```python
import os

from langsmith import Client

client = Client()
TRACE_PROJECT = os.environ["LANGSMITH_PROJECT"]
```

Run a query script where that env file is loaded.

## Finding a run

An agent run is a root run. Its name is the one the code or its framework gave it. Filter by that name. Subagent runs and some tools also land at the root, so the newest root run is often not the one you want:

```python
runs = list(client.list_runs(project_name=TRACE_PROJECT, is_root=True, filter='eq(name, "<run name>")', limit=5))
for run in runs:
    print(run.id, run.start_time.isoformat(), "ERR" if run.error else "ok")
```

`error` is set when the run raised or was cancelled. A `CancelledError` is usually just Ctrl-C on the driving script.

Other useful filters are `eq(status, "error")` and `gte(start_time, "<YYYY-MM-DD>")`. To narrow by content, `list_runs` also accepts `filter='search("<text>")'`.

`list_runs` caps `limit` at 100. Passing more returns a `400` error, not a clamped result. Keep every `limit` at 100 or below, and page or narrow the filter instead.

Everything below calls the chosen id `ROOT`.

## Walking a trace

`trace_id` returns every run in the tree. They come back unordered, so sort them:

```python
runs = sorted(client.list_runs(project_name=TRACE_PROJECT, trace_id=ROOT), key=lambda r: r.start_time)
for run in runs:
    print(run.start_time.strftime("%H:%M:%S"), run.run_type, run.name, "ERR" if run.error else "")
```

The `run_type` is `llm` for each model turn, `tool` for a tool, and `chain` for the steps around them. Select the layer your question is about, for example `[r for r in runs if r.run_type == "llm"]`.

## What the model was sent

The inputs and outputs of an `llm` run have the shape of the library that recorded it. The shapes in this section and the next are those of LangChain, which LangGraph records too. For a run of another library, print one run first.

Per `llm` run, `extra.invocation_params` holds the call configuration, including the tools bound for that turn:

```python
tools = (llm.extra or {}).get("invocation_params", {}).get("tools") or []
names = [(t.get("function") or t).get("name") for t in tools]
```

`inputs["messages"]` is the exact message list sent, in order: system messages, the conversation and prior tool results. There may be more than one system message. The list is sometimes nested one level:

```python
messages = llm.inputs["messages"]
messages = messages[0] if messages and isinstance(messages[0], list) else messages
for message in messages:
    data = message.get("kwargs", message)
    print(data.get("type"), len(data.get("content") or ""))
```

A `tool` message here is a prior call's result. It carries `name` and `content`.

## What the model sent back

Per `llm` run, the output is under `outputs.generations`, nested one list deep:

```python
generations = (llm.outputs or {}).get("generations") or []
generations = generations[0] if generations and isinstance(generations[0], list) else generations

for generation in generations:
    message = (generation.get("message") or {}).get("kwargs", {})
    for call in message.get("tool_calls") or []:
        print(call["name"], call["args"])
    print((message.get("additional_kwargs") or {}).get("reasoning_content"))
    print(message.get("response_metadata", {}).get("model_name"))
```

`tool_calls[].args` is the request the model actually made, as opposed to what came of it. `response_metadata` also carries `model_provider` and `cost`.

Not every tool call produces its own `tool` run. Those that do carry `inputs` (the arguments) and `outputs` directly. That is the quickest way to read one call in isolation. Otherwise, pair a call with its result by finding the matching `tool` message in the next `llm` run's `inputs`.

## Notes

- Query scripts are throwaway. Give them a name that git ignores and delete them when done.
- Runs load whole into memory, and agent runs are large. Slice and truncate rather than printing everything.
- A subagent runs as its own trace. Follow it by its own `trace_id`, not the parent's. When the project tags every trace of one turn with a shared metadata key, `filter='and(eq(metadata_key, "<key>"), eq(metadata_value, "<value>"))'` with `is_root=True` lists the turn's own trace and every subagent's. The [project manual](../PROJECT.md) names that key.
