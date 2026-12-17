# Page not found

## What & why

A person who follows a broken link or mistypes an address lands on an address the site does not have. Left bare, that is a dead end with no way back. The user asked for a page that is "completely over the top", so the dead end is worth the visit, and for the same page on both sites. An agent that lands there gains nothing from a moving scene, so the user asked that it gets "just simple text". This plan holds that page and that text.

## Approach

Both sites show the same page for an address they do not have, with status 404 and the title "Page not found". A site gives the page only the words of its way back. The page is `LostPage` in `packages/ui/src/not-found/`.

### What a person sees

The page fills the window below the header. A scene covers it, and the words stand at its foot. They are the label "Page not found", a headline that counts the agents that looked, one line with the last remark of an agent, the button that searches harder and the link to the first page of the site.

The scene shows coral agents that rush in from all sides and form a large 404, with the turning mark as its zero. Behind it, outlines of the mark grow toward the reader as an endless tunnel, and lost pages tumble out of it. Three agents with a name and a tail wander over the scene. The headline tells the truth. The agents in the number and the three that wander add up to the count it names.

After 11.5 seconds the agents leave the number and wander through the window, and after 15 seconds they form it again. They shy away from the pointer. A press on the scene blows the agents around it apart.

### Searching harder

The first search has 404 agents. The button, coral with its text in night, doubles them, to 808, 1,616 and 3,232. Each press sends a wave through the page, shakes the scene, hurries the tunnel and takes the mark apart. The mark comes back with another number of lobes. At 3,232 agents the search gives up. The agents form a shrug with the mark as its face, and stay. The button then calls them off, and the search starts over at 404.

The first remark after each press names the address the person asked for. The remarks after it change every 3.2 seconds. A screen reader hears the headline when it changes, and not the remarks.

For a reader who asked for reduced motion, the agents stand in place, nothing shakes or turns, and the button still changes the picture.

### What an agent reads

An agent gets a few lines of Markdown with status 404. They say that the address does not exist and name where to go on. The website names its own address and the pages for agents. The docs name their first page and the pages for agents, each at its Markdown address. Which requests count as those of an agent is the same for both sites. It is stated by [markdown.md](../docs/for-agents/markdown.md), and the list lives in `packages/utils`, as [utils.md](utils.md) holds. The answer asks search engines not to index it and asks caches to check again before each use, so a page added later is found at once.

The website answers this way after it has looked up its own pages, so its pages answer an agent as they answer a person. The docs answer it from the route that serves the Markdown of every page.

## Steps

- [x] Build the page and show it on the docs and the website.
- [x] Answer an agent with simple text.

## Open threads

No open threads yet.
