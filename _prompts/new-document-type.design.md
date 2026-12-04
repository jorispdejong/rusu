Read @context/plans/v2/document-types/patient-narrative/ . I want you to start designing how we will handle the patient narrative in the workspace of the project.

This is a huge task, so I want you to think about it from the high level process steps and hone in slowly.

At the core of the design process is the following:

- 5 years ago, the workflow of medical writers comprised both automateable operations, but most of them required the medical writer to make all decisions and run the operations themselves, which resulted in solutions with wrappers around the medical writers.
- Nowadays, AI agents can be substituted for a large part of the medical writers's decisions and operations. Therefore, our application should be thought of as "AI will run the whole workflow end to end and the medical writer will oversee and correct".
- Therefore, when designing you need to ask yourself, how would I (Claude Code) do this myself and what tools would I need to achieve this? For example, when defining a search strategy, like in @context/plans/v2/core/search-strategy , you need a place to store the search strategy, run it, modify it, etc. Hence, the search strategy is a good example of a foundation that is built to serve the AI agents helping the medical writers with their search strategy.
- We have an amazing foundation of a workspace at our disposal, see @context/plans/v2/interface/ for the currently exposed tools. The are the culmination of the backend core operations that form the foundation of 7Scholar and everything we built needs to be an extension or re-use what is there. For example, a patient narrative will definitely be written in a workdoc and the editing of that file is already easily possible with the current set of operations.

# How to design

Start from the end of the flow and work your way back. This is the best way to design because we know what we need to end up with in the end, but we don't know what we need to start with to get the end result. Therefore, start at the end. The way I think about it is by snapshotting a stage and then thinking through what is necessary in order to achieve that. Starting from the end, this is where you need to start:

- What is does the end result look like -> A final report of all the per-subject narratives. This could be a single workdoc for all the subjects OR a workdoc per subject. Managing a single document with all the subjects feels harder to manage than one workdoc per subject, but what are the real implications? In a single document, all the patient narratives are there already and navigation can be mitigated by a ToC. Multiple workdocs on the other hand require some kind of folder structure or file-naming convention or tagging to split them from other files in the project and also to link a patient to a workdoc somehow. Another alternative is that we define a loosely defined db table where we store each patient as a row. If we do that, we need to think about how to link the workdoc to the patient row, which forces a workdoc per patient.
- If I don't know how to go past a design fork, I let it be there and follow both paths until one of them collapses. For example, if we go with the db table with patient rows, the design fork of one-vs-many workdocs get decided for us already.
- Now, for the sake of the argument, let's say that we pick the db table with patient rows option, then the next thing I would do is to think about what are the implications of the db table with patient rows. What is necessary to manage that? The data comes from an excel of Word file and we need a link to the original data, or do we? What are the alternatives? How do we get those patients in those rows? The agent ALWAYS needs to be able to do it for the user, but the user might want to fill it in themselves as well. For the agent, we need to build an suite of operations managing the patient rows table, which is no problem whatsoever actually. The only decisions are then how to store the links between the data files.
- As I go down the paths one by one, making decisions and seeing where they lead, I always try to make decisions that are true so that any block down the line immediately invalidates the whole path.

The above outlines how I start from the end and work my way back through all the decisions and hope that they slowly collapse into elegant solutions. If you look at it closely, I basically use the method of proof by contradiction and hope that design forks collapse and elegant solutions present themselves naturally through following different paths.

# Good to know

The folder @context/plans/sr is halfway through implementing all the necessary features for the systematic review and the systematic review protocol and I especially like the @context/plans/v2/core/search-strategy part of it, because it shows exactly a modular system that fits perfectly fine into the project's workspace and the wizard.

Spawn subagents to gather context for you and orchestrate them to design for you. Your job is to build the plan folder @context/plans/v2/document-types/patient-narrative further so that the full design emerges over time. the research and process steps remain, but basically everything else is fully free to be designed. Eventually, I expect the plan folder to define all the high level steps and their plan .md files for the patient narrative.

# When to stop?

Don't stop until the design it finished for a full patient narrative to be written in 7Scholar. The requirement here is the whole process to be designed end-to-end. The only thing that is up to you and depends on how the design process goes is the level of details that are described in each step.
