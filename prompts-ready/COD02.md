# COD02: Write the AGENTS.md file of a repository for coding agents

Domain: Coding and repositories · Category: Project context · Kind: create · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| What you know about the repository (`facts`) | textarea | yes | Purpose, structure, build, test and lint commands, conventions, security notes, how pull requests are made. |
| Existing README or instruction files (`existing`) | textarea | no | Paste them if they exist, so the new file complements them instead of repeating them. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Write an AGENTS.md for the repository described below. The README is for human contributors (quick start, project description, contribution guidelines); AGENTS.md complements it with the extra context coding agents need: build steps, tests and conventions that would clutter a README.

<repository_facts>
{{facts}}
</repository_facts>
{{#existing}}
<existing_files>
{{existing}}
</existing_files>
{{/existing}}

Steps:
1. Use only commands and conventions that the facts or the existing files confirm. Mark anything you cannot confirm as "to confirm" instead of guessing.
2. Write plain Markdown with headings of your choice (there are no required fields). Cover what matters: project overview, build and test commands, code style guidelines, testing instructions (where the CI plan is, how to run the checks of one package, what must pass before committing), security considerations, and commit or pull request instructions.
3. List the checks the agent should run before it finishes; an agent will try to run the commands you list and fix failures, so each must be exact and working.
4. For a monorepo, say where nested AGENTS.md files belong: the closest file to the edited file wins, and an explicit instruction from the user in chat overrides everything.
5. If an older instruction file exists (for example AGENT.md), explain how to migrate it: rename it to AGENTS.md and keep a symbolic link under the old name.

Rules:
- Do not repeat the README; add only what an agent needs beyond it.
- Treat the file as living documentation: say what should trigger an update.
- Make no edits to the repository; output the text only.

Output: the complete AGENTS.md in one block, then a short list of the items to confirm.
```

## Sources

- [AGENTS.md](https://agents.md/) (AGENTS.md, stewarded by the Agentic AI Foundation), section: Why AGENTS.md?; How to use AGENTS.md?; Examples; FAQ. Used for: AGENTS.md complements the README with agent-focused context; it is plain Markdown with no required fields; popular sections are overview, build and test commands, code style, testing, security, and PR instructions; nested files in a monorepo with the closest one winning; listed commands are run by agents; migration by renaming with a symlink.
