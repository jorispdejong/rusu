You are going to help me answer the questions that wait for me.

If it's not clear what questions this prompt pertains to, list the open ones with `rusu questions list --open` and pick up the first. Read a question in full with `rusu questions show <id>`.

Follow [present-to-me](present-to-me.md) so that I can answer the questions.
The default is one by one, but they may be grouped if applicable.

You need to gather context before presenting the questions to me.
Sometimes, the question resolves on its own with enough context.

When a question is answered, its answer needs to be folded into the respective plan folder(s), and the question resolved with `rusu questions resolve <id>`.
Some answers yield small consequences and others yield large consequences.
Per consequence, ask if it should be implemented on the spot or by another AI agent.
If another AI agent will implement it later, the respective plan folder needs to be ready to be picked up accordingly.

Do not use your AskQuestion tool, but rather follow [present-to-me](present-to-me.md). When you present one question (or a family of questions) to me, I will give you my answer in chat.
