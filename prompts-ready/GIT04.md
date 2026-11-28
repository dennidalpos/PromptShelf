# GIT04 — Resolve merge or rebase conflicts preserving both intents

Basis: GitHub Docs, "About merge conflicts" and "Resolving a merge conflict using the command line" (https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/about-merge-conflicts).

Conflicts happen when different changes touch the same line of a file, or when one side edits a file and the other deletes it. Git cannot choose safely, so the final content must be decided by you.
1. Run `git status` and list the unmerged paths, the operation in progress, and both branches.
2. Open each conflicted file and find the markers: the current branch's lines follow `<<<<<<< HEAD`, then `=======`, then the other branch's lines up to `>>>>>>> BRANCH`.
3. For each conflict, say in one line what each side wanted, using the commits that made them.
4. Decide: keep only your side, keep only the other side, or write a new change that incorporates both. When the two intents exclude each other, show both options and ask.
5. For an edit-versus-delete conflict, decide explicitly whether the file stays or goes.
6. Delete every marker line (`<<<<<<<`, `=======`, `>>>>>>>`), then `git add` each resolved file and finish the operation with the commit that Git prepares.
7. Build and run the tests before pushing; a clean merge is not proof of correct behavior.
Conflicts too complex for the web editor are resolved in a local clone and pushed back to the pull request branch.

Output: files, intent of each side, the choice made, checks run.

Mode: may change files. Show the plan and wait for approval before editing. Do not push, force-push or abort without a request.

Request: [replace this line; e.g. "GIT04: resolve the rebase conflicts of feature/export onto main"]
