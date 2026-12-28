# Metadata

## What & why

A browser tab, a preview of a shared link and a search engine show a page without its surroundings. A crawler has to learn which addresses are pages. This plan holds what each page tells them about itself and what the site tells a crawler. The Markdown an agent reads is held by [markdown.md](../../for-agents/markdown.md).

## Approach

### What a page says about itself

The tab shows the mark of `@rusu/brand`. A reader that takes no vector file gets `/favicon.ico`, and the home screen of a phone gets the apple icon. The browser colours its bar in the ground colour of the theme the system prefers.

The title of a page is its own name, the label of its part and "Rusu Docs", joined by pipes, such as "New project | For agents | Rusu Docs". Pages of two parts can share a name, and the part tells their tabs apart. The top page of a part is titled with the label of the part and "Rusu Docs", and the first page with "Rusu Docs" alone.

The description of a page is the start of its first paragraph, in whole sentences up to 200 characters. A first sentence longer than that stands whole. A colon followed by a space ends a sentence too, and a colon at the end of the description becomes a full stop. A page without a paragraph takes the description of the site, and so does the first page.

A shared link presents the docs as a website named "Rusu Docs", with the title and the description of its page. Every page shares one picture, which a preview is asked to show large. The picture is the name "rusu" very large above the words "Docs for agents and humans", beside the mark of Rusu. The file is a JPEG in sRGB of 2400 by 1260 pixels, in the look of the [pictures of the website](../../../website/app.md). The first page also states the name of the site as structured data, which a search engine shows above a result.

Every page names its own address under `https://docs.rusu.app`, both as canonical and as the address of a shared link. Its head also names its Markdown address as its alternate form.

### What a crawler reads

- `/robots.txt` allows every crawler and names the sitemap. It keeps crawlers out of the internal path that serves the Markdown, including the first page at `/raw`.
- `/sitemap.xml` lists every page of the tree under `https://docs.rusu.app`, including the pages of Ideas.

## Steps

- [x] Give each page its title, its description, its address and the shared picture.
- [x] Serve the rules for crawlers and the sitemap.

## Open threads

No open threads yet.
