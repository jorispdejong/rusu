# Where to start

An agent arrives knowing nothing, and has to learn where to begin. Every agent begins at the same place, and everything it reads in the project, it reaches from there.

## Everything goes through the instructions

The project holds its own code and one folder of Rusu, `_rusu/`. The front door, `AGENTS.md`, stands in the project outside `_rusu/`. The instructions stand inside it, beside the plan folders.

An agent arrives knowing nothing and reads the front door. The door sends it into `_rusu/`, to these things.

- **Recursive planning**, in the Rusu engine. From it the agent goes to the plan folders, and from the plan folders to the code of the project.
- **`PROJECT.md`**, the project's own. From it the agent learns what the project is. It goes on to a convention only when one applies to its work.
- **`USER.md`**, the user's own. From it the agent learns what holds for the one user it works for.
- **Communication**, in the Rusu engine. From it the agent learns how to reach its user, who might not be there.

The Rusu engine also holds self-maintenance. The agent reaches the code through the plan folders, and by no other way.
