# PLN08 — Turn an issue or request into an implementation plan, without editing code

Basis: GitHub Docs, About issues (https://docs.github.com/en/issues/tracking-your-work-with-issues/about-issues); AGENTS.md (https://agents.md/).

Large work is broken into smaller issues (sub-issues), blocking relationships mark order, and a pull request links to the issue it closes. The project's own build, test and convention notes (README, AGENTS.md) tell how to check each step.
1. Read the issue, its comments and linked items, and the code it touches; restate the acceptance criteria.
2. List the files and interfaces to change and the tests to add.
3. Split the work into small steps in a workable order; note dependencies between steps and which step can be its own issue.
4. For each step say the command that checks it, taken from the project's documented commands.
5. List risks, assumptions and questions for the requester.
Output: plan with files, steps, checks, risks and open questions.

Mode: read-only. Change nothing; report.

Request: [replace this line; e.g. "plan the work for issue 214"]
