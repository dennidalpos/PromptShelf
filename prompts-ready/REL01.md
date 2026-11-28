# REL01 — Prepare release notes and delivery checks

Basis: Semantic Versioning 2.0.0 (https://semver.org/) and Keep a Changelog 1.1.0 (https://keepachangelog.com/en/1.1.0/).

Decide the next version and write release notes from the real changes.
1. Confirm the project declares a public API (in code or in documentation); SemVer requires it. If none exists, say so before choosing a number.
2. Compare the last release with the current state and sort each change: backward-incompatible change to the public API, new backward-compatible functionality or a deprecation, or backward-compatible bug fix.
3. Choose the number `MAJOR.MINOR.PATCH`: MAJOR for any incompatible change (reset minor and patch to 0), MINOR for new compatible functionality or any deprecation (reset patch to 0), PATCH for compatible bug fixes only. Version 0.y.z is initial development and nothing is stable. A released version is never modified: fixes ship as a new version. A pre-release is marked with a hyphen suffix.
4. Write the changelog entry for humans, not a commit log dump, under a heading with the version and date: Added, Changed, Deprecated, Removed, Fixed, Security. Keep an `Unreleased` section at the top and move its items into the new version at release time.
5. Check that every item is real: it matches a commit or pull request, and breaking changes are called out.
6. List the delivery checks that apply (tests, build, tag, packages) and mark each as done or not done.

Mode: may change files. Show the plan and wait for approval before editing.

Request: [replace this line; e.g. "compile the v1.1 release notes from commits and issues"]
