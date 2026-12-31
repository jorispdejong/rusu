# Memory

## A page leads deeper by a contents list, and its own figures go deeper into its own subject

A page of For humans points to the pages below it with a contents list. It holds as many figures as its own subject needs, each one step deeper into that subject. No figure goes into the subject of a page below it. **Why:** the user asked for "a list or bullet item list or something like that like a table of contents where we merely point to the in-depth pages". The user also said "progressive disclosure does not limit to one figure. It just means that the abstraction is progressively getting more detailed", and that a page with one figure goes "both too fast into detail, but also you don't provide enough details because there's only one figure to do it in". **Mistake it prevents:** holding a page to one figure and stuffing its detail into it, or adding a figure that takes a part out and explains what a page below holds.

## An agent reaches the project code through the plan folders only

In a figure, the way to the project code runs from recursive planning to the plan folders and from the plan folders to the code. `PROJECT.md`, the conventions and `USER.md` have no line to the code. **Why:** the user said "From recursive planning it goes to the plan folders and from the plan folders it goes to the project code. It does NOT go from the project instructions to the project code". **Mistake it prevents:** drawing a line from `PROJECT.md`, a convention or `USER.md` to the project's own work because they say how the work is done.

## The plan folders stand inside the project, beside its code

A figure that draws both sets them side by side in one project. **Why:** the user said "the plan folders live inside the project", and asked to "put the plan folders next to those parts of the project, all inside a project". **Mistake it prevents:** drawing the plan folders as a place of their own outside the project, because they describe it.

## A figure of For humans never goes through Paper

It is designed directly in its code in `apps/docs`, while every other change to a page is designed in Paper first. **Why:** the user said "the system design UI should NOT go through paper, ever! It should always be done directly in docs/ because it's mainly system design, not UI design." **Mistake it prevents:** drawing a board for a figure because the rule for the pages of the docs asks for one.

## A page may differ from the engine

A page is a design, and it can be ahead of the engine. **Why:** the user said "Whatever the result of my system design visualization is exactly how other developers will see it too", and that the two "will not be far apart anyway". **Mistake it prevents:** treating each difference as a fault, and changing a page back to what the engine does today.

## A point stands in a figure and never in the prose alone

The prose under a figure only adds to it. **Why:** the user said "humans don't read prose. Humans look at visualizations", and "Everything important needs to be conveyed in the visualization". **Mistake it prevents:** explaining in a paragraph what a figure leaves unclear, instead of changing the figure.

## A figure leaves out what its point does not need

A part is absent from a figure even when the real project has it. The cursor is absent from the figures of A session for this reason. **Why:** the user said "adding too many different things only confuses people", and said of the orange ring of the cursor that it "adds nothing and is just distracting". **Mistake it prevents:** completing a figure with the parts it seems to miss.

## The tree of pages is cut by the two roles of an agent

The pages first name the parts, then show an agent using them, then show an agent maintaining them. **Why:** the user chose this cut over a cut by parts, by the life of a project and by what Rusu guarantees. A flow such as the one "through the front door, the engine, and the project and user instructions" fits under no single part. **Mistake it prevents:** cutting the tree along one of those lines again, or moving a flow of Using it under one component.

## A session, The library, Installation and Add to project stand at the root on purpose

These pages stand at the root, and Installation covers the `rusu` command alone. **Why:** the user asked for each of them there. The user said that the library "lives outside of all the other pages", and that "installation remains to be installing Rusu". **Mistake it prevents:** moving The library under the project instructions beside Conventions, or joining Installation and Add to project.

## The library and Conventions overlap on purpose

Both pages show an agent that takes a template, and both have a figure named Owned by the project. **Why:** the user kept the figures on both pages. **Mistake it prevents:** removing or merging one of them because it looks like a duplicate.

## A page that only leads deeper has no figure

What a project holds, Using it, Maintaining it and Keeping the plans true hold prose and a contents list. **Why:** asked whether these pages get a figure of their own, the user said "No". **Mistake it prevents:** drawing one because the figures of the section carry its pages.

## The next page waits for the user to see this one

A page is built and shown before the next one is shaped. **Why:** the user steers in small steps, after seeing each result. **Mistake it prevents:** building several new pages in one go.

## The example stays nested

The website holds sign-in and account, and payments holds refunds. **Why:** the user called sign-in, payments and refunds alone "too simplistic for any real software project", and wants to show "that Rusu is not for small dummy projects, but for any kind of real world large highly nested projects". **Mistake it prevents:** flattening the example to make a figure smaller.

## A block is flat

A block is drawn without a shadow or a bottom edge, while other forms in the docs have depth. **Why:** the user asked for "everything to be flat". **Mistake it prevents:** giving the blocks depth to match the other forms.

## The first figure is finalized

The first page holds one figure, and its design is settled. **Why:** the user called it "refined and finalized". **Mistake it prevents:** redesigning it, or adding a second figure to the page, without the user asking for it.

## The box of the project's own work has no label

It stands without a name in the first figure, although every other drawn thing has one. **Why:** the user said to "remove the label "The project's own work" and simply keep that empty". **Mistake it prevents:** adding the label because a drawn thing without a name looks like a fault.

## design.md stands with the user instructions

In the first figure it belongs to the user, although a design guide reads like a convention of the project. **Why:** the user chose this home "because eventually it will live there". **Mistake it prevents:** moving the block to the project instructions.

## Self-maintenance is shown at work

In the first figure a subagent repairs one block after another, and no notes explain it. **Why:** the user said of self-maintenance told in notes that it "doesn't convey much and it is mostly text". **Mistake it prevents:** adding notes to its box to explain what it does.

## The plan in A session is named the ledger

The request asks for a history of refunds, and its plan is `ledger.md`. **Why:** in this section the word history already names the commits of a project. **Mistake it prevents:** renaming the plan to match the words of the request.

## The users in the figures are called user A and user B

The agents in the figures have names of their own, and the users have only a letter. **Why:** the user said "Just say user A and user B." **Mistake it prevents:** giving the users names of people, because the example is meant to look like a real project.
