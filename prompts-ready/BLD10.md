# BLD10 — Update dependencies checking compatibility and regressions

Basis: GitHub Docs, "About Dependabot version updates" (https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/about-dependabot-version-updates) and Semantic Versioning 2.0.0 (https://semver.org/).

Dependabot distinguishes security updates (known vulnerabilities) from version updates (staying current). SemVer tells what a bump may contain: a PATCH is backward-compatible bug fixes, a MINOR is backward-compatible functionality or a deprecation, a MAJOR may be incompatible.
1. List the dependencies to update and their current and target versions.
2. Order them: security fixes first, then PATCH, MINOR, and MAJOR last.
3. For each MAJOR bump read the release notes for breaking changes before changing code.
4. Update in small batches, run build and tests after each, and keep a change that fails out of the batch.
5. Record what changed and any behavior to watch.

Mode: may change files. Show the plan and wait for approval before editing. Do not publish or deploy.

Request: [replace this line; e.g. "update the JSON serialization package"]
