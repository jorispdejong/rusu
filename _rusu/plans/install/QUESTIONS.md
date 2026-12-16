# Q1

A person tells their agent to read the docs and add Rusu. The page the agent then reads says how to get the `rusu` command and to run `rusu init`. It does not say to check the machine first, how to settle a file the project already has, or that a setup with the user follows. What an install does is agreed. What the pages for agents say is kept for a later session with the user.

Who writes the page that leads an agent through an install?

- **Option 1:** an agent writes it from what is agreed, and the user reviews it
- **Option 2:** the user and an agent design it together, page by page

**Answer:**

# Q2

`_rusu/docs/SET_UP_THIS_PROJECT.md` says how to get a fresh copy of a project working. It stands among the manuals of Rusu, but each project writes its own. An upgrade replaces the manuals and leaves this one file alone. A project that started before the file existed does not get one from an upgrade. Its agents write it when there is something to say.

How does an upgrade treat this file?

- **Option 1:** it never touches the file and never adds it
- **Option 2:** it never touches a file that is there, and adds the blank one where it is missing

**Answer:**

# Q3

A project takes Rusu only as a numbered release, and an upgrade always goes to the newest one. Until the first release is settled, every release carries the same number, 0.1.0. A project that holds 0.1.0 is therefore told it is up to date, also when Rusu has changed since.

Can a project also take a state of Rusu that has no release number of its own?

- **Option 1:** no, a project only ever holds a numbered release
- **Option 2:** yes, an upgrade can name a branch or a commit, and the project records the exact commit it took

**Answer:**

# Q4

A new release can ask something of files that belong to the project, such as a new section in `PROJECT.md`. An upgrade never changes those files. When the project edited its copy of Rusu, an agent reads a manual and the list of changes. When it did not, the upgrade finishes alone and prints one line with the two version numbers. The agent is then not told to commit, to renew the git hook, or to look at the project's own files.

How does a project learn what a new release asks of it?

- **Option 1:** each release carries a short note of what it asks, and the upgrade prints the notes of every release it passes
- **Option 2:** the upgrade prints the same fixed steps every time, and names no changes of the release
- **Option 3:** nothing is added, and the agent looks at the changes when something seems off

**Answer:**
