# LangGraph Agent Best Practices

This manual covers agent code built on LangGraph and LangChain tools. It adds to the general Python manual at [python-best-practices.md](python-best-practices.md) and to the manual on services at [python-service.md](python-service.md), which holds retries and cancellation. Read all of them before writing agent code.

## Graph Patterns

- Graph state is defined with `TypedDict`.
- State access is explicit: `state["key"]`.
- State is never read with `state.get("key", default)`.
- Node function names end with `_node`.
- Graph constructor names follow `create_*_graph()`.
- Router names follow `route_*()`.
- A trace shows a run of a graph under the name `LangGraph`, unless the graph was given a name of its own.

**Avoid:**

- A node function without the `_node` suffix.
- `.get()` on state.
- Implicit or defensive state access.
- Tool logic or database logic inside a graph node.

## Tool Requirements

The code rules forbid docstrings. A `@tool` function is the exception. The model reads the tool's docstring to decide when and how to call it, so the docstring is runtime behavior and the tool does not work properly without it.

- Every `@tool` function has a docstring.
- The docstring contains these sections:
    - **When to Use**
    - **When NOT to Use**
    - **CRITICAL**, when it applies
    - **Args**
- Wording that must stay identical across sibling tools lives in one shared description module. Its functions take the subject's name, read from the constant that the subject's own module defines. Wording that belongs to one tool stays inline in that tool's definition. The model then reads one contract in one set of words across every tool that shares it.

**Avoid:**

- A tool without a docstring.
- Incomplete or vague tool descriptions.
- A rule shared by sibling tools written out again in each tool.
- A subject's name typed as a literal in a tool description.

## LLM Interaction

- An LLM call is wrapped in retry logic, following the retry rules in [python-service.md](python-service.md#retry-and-resilience).
- An LLM call supports cancellation, following [python-service.md](python-service.md#cancellation-and-long-running-flows).
- An LLM call is isolated from orchestration logic.
- Prompt construction is explicit and readable.

**Avoid:**

- Inline prompt construction mixed with business logic.
- An LLM call without retry or cancellation support.
- A direct LLM call inside an unrelated layer.

## Streaming

- A streaming function returns `AsyncGenerator[str, None]`.
- It yields incrementally.
- It respects cancellation during the stream.

**Avoid:**

- Missing generator typing.
- Ignoring cancellation during streaming.
