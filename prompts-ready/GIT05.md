# GIT05 — Address pull request review comments and verify each one

Basis: GitHub Docs, "Incorporating feedback in your pull request" (https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/incorporating-feedback-in-your-pull-request) and Google Engineering Practices, code review (https://google.github.io/eng-practices/review/).

Reviewers look at design, functionality, complexity, tests, naming, comments, style and documentation. Use these as the classes for the comments you received.
1. List every unresolved review thread with its author and the file and line.
2. Classify each comment by those eight areas, and mark it as a required change, a suggestion, a question or out of scope.
3. Apply suggested changes directly. Several suggestions can be batched into a single commit; GitHub then credits each suggester as co-author.
4. For feedback that is valid but out of scope, open an issue to track it and link it in the reply instead of widening the pull request.
5. For each remaining comment make the smallest change, adjust tests where behavior changes, and run the checks.
6. Reply to every thread: what changed and where, or the reason for not changing it. Re-request review only after the changes are pushed.

Output: table of thread, class, action, commit or reply.

Mode: may change files. Show the plan and wait for approval before editing. Do not force-push, resolve threads for the reviewer or push without confirmation.

Request: [replace this line; e.g. "GIT05: address the review comments on my export pull request"]
