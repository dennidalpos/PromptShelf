# UND06 — Summarize recent repository activity: commits, issues and pull requests

Basis: GitHub Docs, About issues (https://docs.github.com/en/issues/tracking-your-work-with-issues/about-issues).

Issues track bugs, ideas and tasks; mentioning an issue in another issue or pull request creates references, and keywords such as `fixes` in a pull request close the linked issue automatically. Issues carry metadata (types, labels, milestones, assignees) and can be broken into sub-issues and blocked-by relationships.
1. Read the commit log, the merged and open pull requests and the issues for the period, with `git log` and `gh`.
2. Group them by theme (features, fixes, security, dependencies, internal), following labels and linked items.
3. Name what needs attention: stale pull requests, failing checks, unanswered issues, blocked items.
4. Link every statement to a commit, pull request or issue.
Output: short summary by theme, then the items needing a decision, each with its link.

Mode: read-only. Change nothing; report.

Request: [replace this line; e.g. "summarize what changed in the repository since the last release"]
