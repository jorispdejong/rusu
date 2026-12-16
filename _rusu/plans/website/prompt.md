# Prompt

## What & why

The site has one main action: a person takes the prompt to their agent. A person who copies a text has no sign that it worked and no hint of where it goes. This plan holds the prompt, the button that copies, and the links Install and Docs that stand below the prompt. The texts themselves are held by [utils.md](../workspace/utils.md).

## Approach

The prompt is the prompt of `@rusu/utils`, in a box of the surface colour with the label "Tell your agent" on a tab above its left end and a button that copies it at its right. The hero and the closing section show it with Install and Docs below it. Install carries an arrow pointing right, which moves to the right on hover, and Docs is an external link of `@rusu/ui`. In the dark theme the box takes a faint ring of ink at 10%, because its shadow does not show on the dark ground.

The button that copies writes its text to the clipboard. A copy holds for two seconds, and a second press starts the two seconds over. While it holds, the word "Copy" slides up out of the button, a check slides in and draws itself, and the button turns from coral to mint with ink. A bubble in ink, with its text in the ground colour, rises above the button with what to do next: "Copied. Paste it to your agent." for the prompt, "Copied. Paste it in your terminal." for a command of an install. On a failure the button keeps "Copy", the bubble reads "Could not copy. Select the text instead.", and the failure is written to the console. The bubble is the status region, so a screen reader announces it. The name of the button for a screen reader is "Copy" followed by what it copies, such as "Copy the prompt".

The box around a copied text answers too. The box of the prompt glows cyan and its text turns blue, the dark box of the install page glows cyan, and a card of a command takes a cyan ring. A click on a prompt or a command selects all of it, so it can be copied by hand.

## Steps

- [x] Build the prompt with its button and its links.
- [x] Answer a copy with what to do next.

## Open threads

No open threads yet.
