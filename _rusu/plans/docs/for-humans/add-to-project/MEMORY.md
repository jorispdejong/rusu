# Memory

## The pages cover the setup as well as the install

They run from a project without Rusu to a project an agent can work in. **Why:** the user said an install is "a much larger undertaking than just `rusu init`, because this touches on project-setup as well". **Mistake it prevents:** ending the pages where `rusu init` ends, because the engine has separate plans for the install and the setup.

## Every file names each file outside `_rusu/`

The figure shows the exact files, after a figure that already shows the components. **Why:** the user said "only then can we have a clear overview of what files need special care". **Mistake it prevents:** folding the files back into their components because the two figures look alike.

## Existing project is a statement and not a guide

The page says that adding Rusu to an existing project is skipped for now, and has no figure. **Why:** it is one of the hardest parts of the whole Rusu ecosystem, so the user skips it and asked only for this statement. **Mistake it prevents:** writing steps or drawing a figure for the page because it looks unfinished beside New project.

## The agent runs everything, and the user only types and answers

New project starts from a message of the user, and every command after it shows in the chat as the agent's work. **Why:** the user said the page must "start from a user typing something in their agent's chat", and that "it must be clear that an agent is handling it all". The user also asked to "make the `rusu init` look more like it's a command the agent runs rather than the user", because that "makes it clear that the user needs to do almost nothing". **Mistake it prevents:** opening the page on `rusu init`, or drawing a command as something the user types.

## Each figure of New project goes on from the chat before it

In every figure after the first, the earlier messages stand above the new ones. **Why:** the user asked for the earlier messages "as like it's scrolled down", for a setup that "again starts from the previous chat", and for a last figure "that starts from the end of the previous figure". **Mistake it prevents:** removing the earlier messages from a figure to make it calmer.

## Everything is placed shows no version

The figure leaves out the source, the version and the history, which the first two figures of Upgrade both draw. **Why:** the user said to "Keep the version out of the figure "Everything is placed", because it just clutters the whole visualization." **Mistake it prevents:** drawing the shared picture of the source in this figure because the engine comes into a project here too.

## Set up project takes the place of the project and starts empty

The files of the project fade out during The setup, and the panel holds only what the chat has brought out. **Why:** the user asked that the agent "takes the small box set-up-project.md and moves it to the top, replaces it with a label called "Set up project" and then it fades out the rest of my-project", and to "keep the whole block of "Set up project" empty". **Mistake it prevents:** keeping the files in view, or listing the parts of the setup in the panel before they are answered.

## In the workspace leaves the project out

The figure shows the workspace alone, while the figure before it shows the workspace inside the project. **Why:** with the project around it, the figure grows past the usual height on a phone. **Mistake it prevents:** drawing the project around the workspace to match the figure before it.

## The figures of Upgrade leave out the rarer parts of an upgrade

They leave out the split of the project's commits at the point of the last upgrade, and the scripts folder of older versions. They leave out the root files that are part of an upgrade only when the source changed them. They also leave out `rusu upgrade --abort`, and `rusu hooks install` after the finish. **Why:** a figure draws only what its point needs, as the [README](../README.md) of the section holds. **Mistake it prevents:** adding these parts because the manual of the upgrade names them and the figures look incomplete.
