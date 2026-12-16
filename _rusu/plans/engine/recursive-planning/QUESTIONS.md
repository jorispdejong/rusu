# Q1

Rusu keeps a list of the files each plan describes, and warns when one of them changes. Files that git is told to ignore are meant to stay out of this, also when someone added one to git by hand. The command that adds a file to the list does not check for that. In a test, a file that git ignores but still tracks was added without a warning. From then on it was watched like any other file. Such a file that no plan describes is never reported.

What should `rusu coverage add` do with a file that git both ignores and tracks?

- **Option 1:** refuse it, as it refuses any other file outside the boundary
- **Option 2:** accept it, and the plans and manuals say that an ignored file can be covered when it is named
- **Option 3:** leave it out without stopping, and say so in what the command prints

**Answer:**

# Q2

A file is taken off that list with a command that can name several files at once. The manual says that a name that matches nothing is refused. In a test, one right name and one wrong name were given together. The right one was taken off, and nothing was said about the wrong one. A typing mistake then goes unnoticed, and the file stays on the list.

What should `rusu coverage remove` do when only some of the named files match?

- **Option 1:** refuse the whole call and name the ones that match nothing, as `rusu coverage add` does
- **Option 2:** take off the ones that match, and name the others in what the command prints
- **Option 3:** keep it as it is, and the manual says that only a call where nothing matches is refused

**Answer:**
