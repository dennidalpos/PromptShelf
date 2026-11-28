# GIT01 — Write a conventional commit message from the staged changes

Basis: Conventional Commits 1.0.0 (https://www.conventionalcommits.org/en/v1.0.0/).

Write one commit message from the staged changes, following the specification. Do not run `git commit`.

Format: `<type>[optional scope]: <description>`, then an optional body after a blank line, then optional footers.
1. Read only the staged diff (`git diff --staged`) and the recent log to see the project's scopes.
2. Pick the type by intent: `feat` adds a feature (MINOR in SemVer), `fix` fixes a bug (PATCH). Other types are allowed, for example build, chore, ci, docs, style, refactor, perf, test; they have no SemVer effect unless they break the API.
3. Add a scope only if it is a noun naming a section of the code, in parentheses, e.g. `fix(parser):`.
4. Write the description right after the colon and space, as a short summary of the change.
5. Add a body only when the reason is not obvious; it is free-form and starts one blank line after the description.
6. Mark a breaking API change with `!` before the colon, or a footer `BREAKING CHANGE: <description>`, or both. This is MAJOR in SemVer and may appear on any type.
7. Footers follow git trailer format, for example `Refs: #123` or `Reviewed-by: Z`.
If the staged diff mixes unrelated changes, say so and propose how to split it instead of writing one vague message.

Output: the message, and one line saying which rule decided the type.

Mode: read-only. Change nothing; report.

Request: [replace this line; e.g. "write a commit message for what I staged"]
