# How Rusu works

Every agent starts a session knowing nothing about the project. Rusu adds one folder, `_rusu/`, that tells each agent what the project is and how to work in it, and keeps that true while the project grows.

## A project that grows

A project starts empty. Rusu adds `_rusu/`, with `AGENTS.md` at the root of the project as its door. Agents come in one after another, read the folder, and add parts to the project. Each part gets a plan, the instructions gain blocks, and self-maintenance keeps the instructions true.

## The instructions stack up

The instructions say how work is done in the project. The manuals of Rusu are at the bottom and are the same in every project. The project's blocks stand on them: `PROJECT.md`, read in every session, and a convention for each kind of work. The user's blocks stand on top.

## The plans mirror the project

The plan folders say what each part of the project is, and why. Their tree nests the way the project does: sign-in and account sit inside the website, and refunds inside payments.

## Some instructions reach outside

An instruction can bring in a tool from outside the project. `design.md` requires paper.design, and an issues convention uses linear.app.

## Self-maintenance keeps the instructions true

Self-maintenance is the manual of the engine that keeps the instructions true. While an agent works, it hands their upkeep to a subagent that follows the manual. It reaches everything in `_rusu/` except the plan folders, which the manual of the plan folders covers.
