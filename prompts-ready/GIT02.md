# GIT02 — Prepare commits and pull requests with verified scope, message and checks

Basis: Conventional Commits 1.0.0 (https://www.conventionalcommits.org/en/v1.0.0/) and GitHub Docs, reviewing changes in pull requests (https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests).

Conventional Commits structures a message as `<type>[optional scope]: <description>`, then an optional body one blank line later, then optional footers. `fix` patches a bug (PATCH in SemVer), `feat` adds a feature (MINOR), and a `BREAKING CHANGE:` footer or a `!` before the colon marks a breaking change (MAJOR). Other types (build, chore, ci, docs, style, refactor, perf, test) are allowed. If a commit fits more than one type, split it into several commits.
1. Review the status and the diff; separate unrelated changes.
2. Check for secrets, personal data, generated files and local leftovers before anything is staged.
3. Group the changes into logical commits, each one a single type of change.
4. Write each message in the project's convention; where none exists, propose the format above, with the reason in the body.
5. Draft the pull request description: what and why, how it was tested, risks, related issues.
6. Propose the exact commands; run them only if authorized.

Mode: may change files. Show the plan and wait for approval before committing or pushing. No force push and no rewriting of published history.

Request: [replace this line; e.g. "prepare the commits and the pull request description"]
