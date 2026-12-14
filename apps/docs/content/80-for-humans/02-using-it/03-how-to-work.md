# How to work

An agent that has found its part of the project still has to learn how this project wants the work done. It reads only the rules its work needs, and takes from its own user what the project leaves to each user.

## The rules this work needs

Agent `a7f2` has found refunds, and its work is to write a test for it. It reads `PROJECT.md`, as every session does. Each line of `PROJECT.md` names the moment to read one convention. The agent finds the one line its work fits, writing a test, and reads `testing.md`. It leaves `issues.md` and `release.md` unread.

## What holds for this user

`testing.md` holds for every user of the project. It states that a test needs a test user. The test user differs for each user, so each user holds their own in their `USER.md`. Agent `a7f2` works for user A. It follows the need to the `USER.md` of user A, and takes the test user of user A from it.
