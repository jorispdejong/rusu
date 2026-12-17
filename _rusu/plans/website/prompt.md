# Prompt

## What & why

The main action of the site is a person taking the prompt to their agent. A person who copies a text has no sign that it worked and no hint of where it goes. This plan holds the prompt and the button that copies. The links Install and Docs below the prompt are held by [links.md](links.md). The texts themselves are held by [utils.md](../workspace/utils.md).

## Approach

The prompt is the prompt of `@rusu/utils`. It stands in a box of the surface colour, with a button that copies it at its right. The label "Tell your agent" sits on a tab above the left end of the box. From the width `md` up the prompt stands on one line, and below it the prompt wraps inside its box. The hero and the closing section show it with Install and Docs below it, and the install page shows it alone. In the dark theme the box takes a faint ring of ink at 10%, because its shadow does not show on the dark ground.

The button that copies is coral, with its text in night. It writes the prompt to the clipboard. A copy holds for two seconds, and a second press starts the two seconds over. While it holds, the word "Copy" slides up out of the button, and a check slides in and draws itself. The button turns from coral to mint with ink. A bubble in ink, with its text in the ground colour, rises above the button with what to do next. It reads "Copied. Paste it to your agent." On a failure the button keeps "Copy". The bubble then reads "Could not copy. Select the text instead." The failure is written to the console. The bubble is the status region, so a screen reader announces it. The name of the button for a screen reader is "Copy" followed by what it copies, such as "Copy the prompt".

The box of the prompt answers a copy too. It glows cyan and its text turns blue. A click on the prompt selects all of it, so it can be copied by hand.

## Steps

- [x] Build the prompt with its button.
- [x] Answer a copy with what to do next.

## Open threads

No open threads yet.
