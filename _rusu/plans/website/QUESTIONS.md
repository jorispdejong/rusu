# Q1

The website and the docs run only on a developer's machine. `rusu.app` shows no page of the project, and `docs.rusu.app` does not exist. The main action of the website is a prompt that tells an agent to read `docs.rusu.app`, so the prompt leads nowhere until the docs are online.

Where are the two sites hosted, and in which order do they go online?

- **Option 1:** one host serves both sites, and they go online together
- **Option 2:** one host serves both sites, and the docs go online first
- **Option 3:** one host serves both sites, and the website goes online before the docs

Please name the host in the answer.

**Answer:**

# Q2

A person who shares the address of the install page in a chat gets a preview of the home page. Its title, its text and its address are those of the home page. To see it, open `/install` and read `og:title`, `og:description` and `og:url` in the source of the page. The preview also asks for a large picture, and the site offers none.

What does a shared link show?

- **Option 1:** every page shows the preview of the home page, with no picture
- **Option 2:** every page shows its own title, text and address, with no picture
- **Option 3:** every page shows its own title, text and address, with a picture that is designed for it

**Answer:**

# Q3

The icon that leads to GitHub is drawn once in the code of the website and once in the code of the docs. The two drawings differ by a hair, and so do their size and the area a person can click. The files are `apps/website/src/shell/github-link.tsx` and `apps/docs/src/shell/github-link.tsx`.

Should the two sites share one GitHub icon, in the package that holds what both sites show?

- **Option 1:** one shared icon, held by the plan of the shared package
- **Option 2:** each site keeps its own

**Answer:**
