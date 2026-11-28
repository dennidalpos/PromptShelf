# REV04 — Audit dependencies: outdated, vulnerable and unused

Basis: GitHub Docs, "About Dependabot version updates" (https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/about-dependabot-version-updates) and OpenSSF Scorecard checks (https://github.com/ossf/scorecard/blob/main/docs/checks.md).

Dependabot raises two kinds of pull requests: security updates (dependencies with known vulnerabilities) and version updates (keeping dependencies current even without vulnerabilities), driven by a `dependabot.yml` file that lists manifests and ecosystems. Scorecard looks at Vulnerabilities, Dependency-Update-Tool and Pinned-Dependencies.
1. List the manifests and lockfiles and every direct dependency with its version.
2. Run the ecosystem's audit tool and note known vulnerabilities with severity and fixed version.
3. List outdated dependencies and the size of each version gap, and flag unused ones.
4. Check whether an update tool is configured and whether dependencies are pinned.
5. Rank by risk, and propose updates in small batches.

Mode: read-only. Change nothing; report. Update nothing; BLD10 applies updates.

Request: [replace this line; e.g. "dependency audit before the upgrade"]
