# Orchestration

Orchestration is one personal assistant for everything in your life, from a visit to the dentist to a whole software project. It is the one place through which you talk to all your agents. This page is a design in progress. Nothing of it is built.

## One assistant for everything in your life

Your life holds small tasks, bigger plans and big projects. You renew a passport, plan a holiday, look for a place to live, move abroad or set up a shop. One assistant stands on top of all of it, and its agents take care of the small and the big.

You tell it what you want. It tells you what you need to know, such as that you see the dentist tomorrow at 9:00.

## One folder holds it all

Orchestration is a folder on your computer, beside your projects. It runs on Rusu itself, so `_rusu/` holds how it works.

- `projects/` holds one small file for each project, with where it is and how it stands. Orchestration only reads a project and never writes in it.
- `one-offs/` holds small plans that have no project of their own.
- `surface/` is the app where you see and answer everything.

## Every thought finds its place

You say what comes to mind, and orchestration finds the place for it. A thought that belongs to a project goes to that project. Any other becomes a one-off.

Every one-off says whether you have decided on it. An idea is a one-off you have not decided on yet, so agents only research it and write down what they find.

## Agents do the work

Orchestration starts an agent in the project. The agent works there by the rules of that project. A question that only you can answer comes to you on the surface, with what orchestration recommends. You give the answer, and it goes into the plan.

## Only what needs you reaches you

Every to-do lives in the project or the one-off it belongs to. An agent does most of them, and those stay where they are. Some only you can do, such as signing a contract or booking an advisor. These rise to the surface, beside a short status of each project.

You book the advisor and say when the appointment is. Orchestration takes that into the project, and the item leaves the surface.

## A one-off becomes a project

Something is a project because you say so. One button on the surface gives a one-off a project of its own, beside the others. Its file goes along as the first plan, so nothing that was found out is lost.
