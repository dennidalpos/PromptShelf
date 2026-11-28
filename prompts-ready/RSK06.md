# RSK06 — Review repository security settings against a baseline, read-only

Basis: OpenSSF Scorecard checks (https://github.com/ossf/scorecard/blob/main/docs/checks.md) and GitHub Docs, code security (https://docs.github.com/en/code-security).

Review the repository's settings read-only against the Scorecard check set: Branch-Protection, Code-Review, CI-Tests, Dangerous-Workflow, Token-Permissions, Pinned-Dependencies, Dependency-Update-Tool, SAST, Security-Policy, Signed-Releases, Binary-Artifacts, Webhooks, Vulnerabilities and Maintained.
1. Read the settings you can see (branch rules, required reviews, workflow permissions, secrets, webhooks, security files).
2. Score each check as met, partly met or not met, with the evidence.
3. List risks first, then quick wins.
4. Say which settings you cannot see without admin rights.

Mode: read-only. Change nothing; report.

Request: [replace this line; e.g. "review the security settings of this repository"]
