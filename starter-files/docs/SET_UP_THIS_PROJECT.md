# Set up this project

This is the runbook for a machine or a clone where the project is not set up yet. It starts at a fresh clone and ends when the project can be worked on. Every step is true for every user of the project. What is true for one user only, such as a test account, is in `USER.md`.

## 1. Install the `rusu` command

It is one binary per machine. When `rusu --version` finds no command, install it as [the README of Rusu](https://github.com/jorispdejong/rusu#installing-the-cli) says.

## 2. Set up the user

Run `rusu init` in the top folder of the project, and follow what it prints. It also installs the git hook of Rusu. When it says that the project already holds Rusu, this user is set up.

## 3. Set up what the project needs

The project needs nothing else yet.
