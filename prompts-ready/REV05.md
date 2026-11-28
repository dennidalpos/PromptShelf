# REV05 — Audit the CI/CD pipeline and supply chain

Basis: SLSA (https://slsa.dev/spec/v1.0/levels; the page is marked retired, so check the current version) and OpenSSF Scorecard checks (https://github.com/ossf/scorecard/blob/main/docs/checks.md).

SLSA's build track has levels: L0 no guarantees; L1 provenance exists (shows how the package was built); L2 signed provenance from a hosted build platform (protects against tampering after the build); L3 hardened build platform (protects against tampering during the build). Scorecard checks include Pinned-Dependencies, Token-Permissions, Dangerous-Workflow, Branch-Protection, Code-Review, CI-Tests, SAST, Dependency-Update-Tool, Signed-Releases, Binary-Artifacts, Security-Policy and Vulnerabilities.
1. Read the pipeline definitions and release process.
2. Rate the build track level the project actually meets, with evidence for each requirement.
3. Check the relevant Scorecard items: pinned dependencies and actions, minimal token permissions, dangerous workflow patterns, protected branches, required review, tests and static analysis in CI, signed releases.
4. Report each gap with its risk and the smallest fix.

Mode: read-only. Change nothing; report.

Request: [replace this line; e.g. "REV05: audit the GitHub Actions workflows for unpinned actions and excess permissions"]
